export type PageSizeOption = 'original' | 'a4' | 'a3' | 'letter' | 'legal' | 'custom';
export type PageOrientation = 'auto' | 'portrait' | 'landscape';
export type ImageFitMode = 'fit' | 'fill' | 'original';
export type MarginOption = 'none' | 'small' | 'medium' | 'large';
export type QualityMode = 'original' | 'compressed';

export interface ImageItem {
  id: string;
  file: File;
  name: string;
  size: number;
  type: string;
  previewUrl: string;
  thumbnailUrl: string;
  width: number;
  height: number;
  rotation: number; // 0, 90, 180, 270
  order: number;
  status: 'idle' | 'processing' | 'done' | 'error';
  errorMessage?: string;
}

export interface PDFSettings {
  pageSize: PageSizeOption;
  customWidthMm: number;
  customHeightMm: number;
  orientation: PageOrientation;
  fitMode: ImageFitMode;
  margin: MarginOption;
  qualityMode: QualityMode;
  compressionQuality: number; // 0.1 to 1.0 (used only when compressed is selected)
  filename: string;
  author?: string;
  title?: string;
}

export interface ConversionProgress {
  total: number;
  current: number;
  currentFilename: string;
  percentage: number;
  statusText: string;
  stage: 'preparing' | 'embedding' | 'saving' | 'completed' | 'error';
}

export interface ConversionResult {
  pdfBytes: Uint8Array;
  blob: Blob;
  url: string;
  filename: string;
  fileSize: number;
  pageCount: number;
  durationMs: number;
}
