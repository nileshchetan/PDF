import { PDFDocument } from 'pdf-lib';
import { ImageItem, PDFSettings, ConversionProgress, ConversionResult } from '../types';
import { calculatePageLayout } from './pdfDimensions';
import { isJpegFormat, isPngFormat, sanitizeFilename } from './fileUtils';

/**
 * Helper to render an image onto a full-resolution canvas (with rotation) and export as lossless PNG or JPEG
 */
async function processImageViaCanvas(
  file: File,
  rotation: number,
  outputFormat: 'image/png' | 'image/jpeg',
  quality?: number
): Promise<ArrayBuffer> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();

    img.onload = () => {
      try {
        const naturalWidth = img.naturalWidth || img.width;
        const naturalHeight = img.naturalHeight || img.height;

        const isRotated90or270 = rotation === 90 || rotation === 270;
        const canvas = document.createElement('canvas');
        canvas.width = isRotated90or270 ? naturalHeight : naturalWidth;
        canvas.height = isRotated90or270 ? naturalWidth : naturalHeight;

        const ctx = canvas.getContext('2d', { willReadFrequently: false });
        if (!ctx) {
          URL.revokeObjectURL(url);
          reject(new Error('Canvas 2D context not available'));
          return;
        }

        // Apply rotation around canvas center
        ctx.save();
        ctx.translate(canvas.width / 2, canvas.height / 2);
        ctx.rotate((rotation * Math.PI) / 180);
        ctx.drawImage(img, -naturalWidth / 2, -naturalHeight / 2);
        ctx.restore();

        canvas.toBlob(
          async (blob) => {
            URL.revokeObjectURL(url);
            if (!blob) {
              reject(new Error('Failed to generate image blob from canvas'));
              return;
            }
            try {
              const buf = await blob.arrayBuffer();
              resolve(buf);
            } catch (err) {
              reject(err);
            }
          },
          outputFormat,
          quality
        );
      } catch (err) {
        URL.revokeObjectURL(url);
        reject(err);
      }
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error(`Failed to load image: ${file.name}`));
    };

    img.src = url;
  });
}

/**
 * Main PDF conversion engine.
 * Embeds original JPEG and PNG directly without re-encoding to preserve 100% original quality.
 * Handles up to 500 images sequentially with micro-task yields to avoid freezing the UI thread.
 */
export async function convertImagesToPdf(
  items: ImageItem[],
  settings: PDFSettings,
  onProgress?: (progress: ConversionProgress) => void,
  shouldCancel?: () => boolean
): Promise<ConversionResult> {
  const startTime = performance.now();
  const total = items.length;

  if (total === 0) {
    throw new Error('No images to convert');
  }

  // Create new PDF document
  const pdfDoc = await PDFDocument.create();

  // Set standard PDF document metadata
  pdfDoc.setTitle(settings.title || 'Images to PDF Document');
  pdfDoc.setAuthor(settings.author || 'Image to PDF Converter');
  pdfDoc.setCreator('Image to PDF Converter Web App');
  pdfDoc.setProducer('Image to PDF Converter (pdf-lib)');
  pdfDoc.setCreationDate(new Date());

  onProgress?.({
    total,
    current: 0,
    currentFilename: '',
    percentage: 0,
    statusText: 'Initializing PDF document...',
    stage: 'preparing',
  });

  // Yield to UI
  await new Promise((resolve) => setTimeout(resolve, 30));

  for (let i = 0; i < total; i++) {
    if (shouldCancel && shouldCancel()) {
      throw new Error('Conversion cancelled by user');
    }

    const item = items[i];
    const currentNum = i + 1;
    const pct = Math.round((i / total) * 90);

    onProgress?.({
      total,
      current: currentNum,
      currentFilename: item.name,
      percentage: pct,
      statusText: `Embedding image ${currentNum} of ${total}: ${item.name}`,
      stage: 'embedding',
    });

    try {
      let embeddedImage;
      const isJpeg = isJpegFormat(item.type, item.name);
      const isPng = isPngFormat(item.type, item.name);
      const hasRotation = item.rotation % 360 !== 0;

      if (settings.qualityMode === 'compressed') {
        // User explicitly chose compressed mode
        const compressedBuf = await processImageViaCanvas(
          item.file,
          item.rotation,
          'image/jpeg',
          settings.compressionQuality || 0.8
        );
        embeddedImage = await pdfDoc.embedJpg(compressedBuf);
      } else if (!hasRotation && isJpeg) {
        // CRITICAL REQUIREMENT: Direct original JPEG byte embedding (zero recompression, DCTDecode)
        const arrayBuf = await item.file.arrayBuffer();
        embeddedImage = await pdfDoc.embedJpg(arrayBuf);
      } else if (!hasRotation && isPng) {
        // Direct original PNG byte embedding (FlateDecode lossless)
        const arrayBuf = await item.file.arrayBuffer();
        try {
          embeddedImage = await pdfDoc.embedPng(arrayBuf);
        } catch {
          // If PNG has atypical palette/interlace unsupported by direct embedPng, fallback to lossless canvas PNG
          const fallbackBuf = await processImageViaCanvas(item.file, 0, 'image/png');
          embeddedImage = await pdfDoc.embedPng(fallbackBuf);
        }
      } else {
        // Image needs rotation or is WebP/BMP/GIF/SVG/etc.
        // Export to lossless PNG via full-resolution canvas to preserve 100% pixel fidelity
        const pngBuf = await processImageViaCanvas(item.file, item.rotation, 'image/png');
        embeddedImage = await pdfDoc.embedPng(pngBuf);
      }

      // Calculate page dimensions & image positioning
      const effectiveImgWidth = hasRotation && (item.rotation === 90 || item.rotation === 270)
        ? item.height
        : item.width;
      const effectiveImgHeight = hasRotation && (item.rotation === 90 || item.rotation === 270)
        ? item.width
        : item.height;

      const layout = calculatePageLayout({
        imgWidth: effectiveImgWidth || embeddedImage.width,
        imgHeight: effectiveImgHeight || embeddedImage.height,
        rotation: 0, // already baked into embeddedImage if rotated
        pageSize: settings.pageSize,
        orientation: settings.orientation,
        fitMode: settings.fitMode,
        margin: settings.margin,
        customWidthMm: settings.customWidthMm,
        customHeightMm: settings.customHeightMm,
      });

      // Add page to PDF
      const page = pdfDoc.addPage([layout.pageWidth, layout.pageHeight]);

      // Draw embedded image
      page.drawImage(embeddedImage, {
        x: layout.imageX,
        y: layout.imageY,
        width: layout.imageWidth,
        height: layout.imageHeight,
      });
    } catch (err) {
      console.error(`Error processing image ${item.name}:`, err);
      // We continue with other images rather than aborting the entire batch
    }

    // Micro-task yield every few items or on heavy batches to keep browser responsive
    if (i % 2 === 0 || total > 50) {
      await new Promise((resolve) => setTimeout(resolve, 0));
    }
  }

  onProgress?.({
    total,
    current: total,
    currentFilename: '',
    percentage: 95,
    statusText: 'Compiling PDF binary and building structure...',
    stage: 'saving',
  });

  await new Promise((resolve) => setTimeout(resolve, 20));

  // Serialize the PDF document to bytes
  const pdfBytes = await pdfDoc.save();

  // Create Blob and Object URL
  const blob = new Blob([pdfBytes as unknown as BlobPart], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const durationMs = Math.round(performance.now() - startTime);

  onProgress?.({
    total,
    current: total,
    currentFilename: '',
    percentage: 100,
    statusText: 'Conversion complete!',
    stage: 'completed',
  });

  return {
    pdfBytes,
    blob,
    url,
    filename: sanitizeFilename(settings.filename || 'Images_to_PDF.pdf'),
    fileSize: blob.size,
    pageCount: pdfDoc.getPageCount(),
    durationMs,
  };
}
