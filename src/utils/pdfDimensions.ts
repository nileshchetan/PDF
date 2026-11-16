import { PageSizeOption, PageOrientation, ImageFitMode, MarginOption } from '../types';

// Standard sizes in points (1 pt = 1/72 inch)
export const STANDARD_PAGE_SIZES: Record<Exclude<PageSizeOption, 'original' | 'custom'>, { width: number; height: number }> = {
  a4: { width: 595.28, height: 841.89 },
  a3: { width: 841.89, height: 1190.55 },
  letter: { width: 612.0, height: 792.0 },
  legal: { width: 612.0, height: 1008.0 },
};

export const MARGIN_VALUES: Record<MarginOption, number> = {
  none: 0,
  small: 20, // ~7mm
  medium: 36, // ~12.7mm (0.5 inch)
  large: 54, // ~19mm (0.75 inch)
};

export interface PageLayoutResult {
  pageWidth: number;
  pageHeight: number;
  imageX: number;
  imageY: number;
  imageWidth: number;
  imageHeight: number;
}

/**
 * Calculates page dimensions and image position for a given image and settings.
 * Note: PDF coordinate system starts at lower-left corner (0, 0).
 */
export function calculatePageLayout(options: {
  imgWidth: number;
  imgHeight: number;
  rotation?: number; // 0, 90, 180, 270
  pageSize: PageSizeOption;
  orientation: PageOrientation;
  fitMode: ImageFitMode;
  margin: MarginOption;
  customWidthMm?: number;
  customHeightMm?: number;
}): PageLayoutResult {
  const {
    imgWidth,
    imgHeight,
    rotation = 0,
    pageSize,
    orientation,
    fitMode,
    margin,
    customWidthMm = 210,
    customHeightMm = 297,
  } = options;

  // Check if effective image aspect ratio is swapped by 90/270 rotation
  const isSwapped = rotation === 90 || rotation === 270;
  const effectiveImgWidth = isSwapped ? imgHeight : imgWidth;
  const effectiveImgHeight = isSwapped ? imgWidth : imgHeight;
  const imgAspect = effectiveImgWidth / effectiveImgHeight;

  // 1. Determine Page Dimensions
  let pageWidth = 0;
  let pageHeight = 0;

  if (pageSize === 'original') {
    // Original image dimensions mode: page exactly matches effective image dimensions!
    pageWidth = effectiveImgWidth;
    pageHeight = effectiveImgHeight;
    return {
      pageWidth,
      pageHeight,
      imageX: 0,
      imageY: 0,
      imageWidth: effectiveImgWidth,
      imageHeight: effectiveImgHeight,
    };
  } else if (pageSize === 'custom') {
    // mm to pt: 1 mm = 2.83465 pt
    pageWidth = customWidthMm * 2.83465;
    pageHeight = customHeightMm * 2.83465;
  } else {
    const std = STANDARD_PAGE_SIZES[pageSize] || STANDARD_PAGE_SIZES.a4;
    pageWidth = std.width;
    pageHeight = std.height;
  }

  // 2. Adjust for Orientation
  if (orientation === 'landscape') {
    if (pageWidth < pageHeight) {
      const temp = pageWidth;
      pageWidth = pageHeight;
      pageHeight = temp;
    }
  } else if (orientation === 'portrait') {
    if (pageWidth > pageHeight) {
      const temp = pageWidth;
      pageWidth = pageHeight;
      pageHeight = temp;
    }
  } else if (orientation === 'auto') {
    // Auto detects based on image aspect ratio
    const shouldBeLandscape = imgAspect > 1.0;
    const isCurrentlyLandscape = pageWidth > pageHeight;
    if (shouldBeLandscape !== isCurrentlyLandscape) {
      const temp = pageWidth;
      pageWidth = pageHeight;
      pageHeight = temp;
    }
  }

  // 3. Apply Margin
  const marginPt = MARGIN_VALUES[margin] || 0;
  const availWidth = Math.max(pageWidth - marginPt * 2, 10);
  const availHeight = Math.max(pageHeight - marginPt * 2, 10);
  const availAspect = availWidth / availHeight;

  // 4. Calculate Image Placement based on Fit Mode
  let drawWidth = availWidth;
  let drawHeight = availHeight;

  if (fitMode === 'original') {
    // Draw at 1:1 if it fits within available area, or scale down if it exceeds
    if (effectiveImgWidth <= availWidth && effectiveImgHeight <= availHeight) {
      drawWidth = effectiveImgWidth;
      drawHeight = effectiveImgHeight;
    } else {
      // Scale down to fit preserving aspect
      if (imgAspect > availAspect) {
        drawWidth = availWidth;
        drawHeight = availWidth / imgAspect;
      } else {
        drawHeight = availHeight;
        drawWidth = availHeight * imgAspect;
      }
    }
  } else if (fitMode === 'fit') {
    // Contain within available area
    if (imgAspect > availAspect) {
      drawWidth = availWidth;
      drawHeight = availWidth / imgAspect;
    } else {
      drawHeight = availHeight;
      drawWidth = availHeight * imgAspect;
    }
  } else if (fitMode === 'fill') {
    // Fill printable area (may clip slightly if overflow, but here centered)
    if (imgAspect > availAspect) {
      drawHeight = availHeight;
      drawWidth = availHeight * imgAspect;
    } else {
      drawWidth = availWidth;
      drawHeight = availWidth / imgAspect;
    }
  }

  // Center within the page margin area
  const imageX = marginPt + (availWidth - drawWidth) / 2;
  const imageY = marginPt + (availHeight - drawHeight) / 2;

  return {
    pageWidth,
    pageHeight,
    imageX,
    imageY,
    imageWidth: drawWidth,
    imageHeight: drawHeight,
  };
}
