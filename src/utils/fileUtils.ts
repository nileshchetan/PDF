/**
 * Format bytes into human-readable string (e.g. "14.2 MB")
 */
export function formatBytes(bytes: number, decimals: number = 2): string {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  const idx = Math.min(i, sizes.length - 1);
  return `${parseFloat((bytes / Math.pow(k, idx)).toFixed(dm))} ${sizes[idx]}`;
}

/**
 * Check if a file is an accepted image format
 */
export function isImageFile(file: { type: string; name: string }): boolean {
  if (!file) return false;
  if (file.type && file.type.startsWith('image/')) return true;

  const validExtensions = [
    '.jpg', '.jpeg', '.png', '.webp', '.bmp', '.gif', '.svg', '.tiff', '.tif', '.avif', '.ico'
  ];
  const lowerName = file.name ? file.name.toLowerCase() : '';
  return validExtensions.some(ext => lowerName.endsWith(ext));
}

/**
 * Clean up a filename for safe download
 */
export function sanitizeFilename(filename: string): string {
  if (!filename || filename.trim().length === 0) {
    return 'Images_to_PDF.pdf';
  }
  let clean = filename.trim().replace(/[/\\?%*:|"<>]/g, '-');
  if (!clean.toLowerCase().endsWith('.pdf')) {
    clean += '.pdf';
  }
  return clean;
}

/**
 * Calculate aggregate stats for an array of items
 */
export function calculateBatchStats(items: Array<{ size: number }>): {
  count: number;
  totalSize: number;
  formattedTotalSize: string;
} {
  const count = items.length;
  const totalSize = items.reduce((sum, item) => sum + (item.size || 0), 0);
  return {
    count,
    totalSize,
    formattedTotalSize: formatBytes(totalSize),
  };
}

/**
 * Determine if an image is pure JPEG (suitable for zero-recompression DCT embedding)
 */
export function isJpegFormat(mimeType: string, filename: string): boolean {
  const mime = mimeType ? mimeType.toLowerCase() : '';
  const name = filename ? filename.toLowerCase() : '';
  return (
    mime === 'image/jpeg' ||
    mime === 'image/jpg' ||
    name.endsWith('.jpg') ||
    name.endsWith('.jpeg')
  );
}

/**
 * Determine if an image is pure PNG (suitable for direct FlateDecode embedding)
 */
export function isPngFormat(mimeType: string, filename: string): boolean {
  const mime = mimeType ? mimeType.toLowerCase() : '';
  const name = filename ? filename.toLowerCase() : '';
  return mime === 'image/png' || name.endsWith('.png');
}

/**
 * Get natural dimensions of an image File
 */
export function getImageDimensions(file: File): Promise<{ width: number; height: number }> {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const width = img.naturalWidth || img.width || 800;
      const height = img.naturalHeight || img.height || 600;
      URL.revokeObjectURL(url);
      resolve({ width, height });
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve({ width: 800, height: 600 });
    };
    img.src = url;
  });
}

/**
 * Generate a fast, memory-friendly downscaled thumbnail for UI display (preserves original for PDF)
 */
export function generateThumbnail(file: File, maxDim: number = 320): Promise<string> {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      try {
        const originalWidth = img.naturalWidth || img.width || 800;
        const originalHeight = img.naturalHeight || img.height || 600;
        let width = originalWidth;
        let height = originalHeight;

        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = Math.max(width, 1);
        canvas.height = Math.max(height, 1);
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          const thumbUrl = canvas.toDataURL('image/jpeg', 0.82);
          URL.revokeObjectURL(url);
          resolve(thumbUrl);
          return;
        }
      } catch {
        // Fallback to object URL if canvas fails
      }
      resolve(url);
    };
    img.onerror = () => {
      resolve(url);
    };
    img.src = url;
  });
}
