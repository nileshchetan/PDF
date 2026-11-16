import React, { useEffect, useState } from 'react';
import {
  Download,
  RotateCcw,
  CheckCircle2,
  FileText,
  Layers,
  HardDrive,
  Clock,
  ExternalLink,
  Sparkles,
  Maximize2,
  ZoomIn,
  ZoomOut,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { ConversionResult, ImageItem } from '../types';
import { formatBytes } from '../utils/fileUtils';

interface ResultViewProps {
  result: ConversionResult;
  sourceImages: ImageItem[];
  onConvertAgain: () => void;
  onNewBatch: () => void;
}

export const ResultView: React.FC<ResultViewProps> = ({
  result,
  sourceImages,
  onConvertAgain,
  onNewBatch,
}) => {
  const [activePageIndex, setActivePageIndex] = useState(0);
  const [zoomLevel, setZoomLevel] = useState(100);

  // Trigger celebration confetti on mount
  useEffect(() => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#2563eb', '#7c3aed', '#06b6d4', '#10b981'],
      });
    } catch {
      // ignore
    }
  }, []);

  const handleDownload = () => {
    const a = document.createElement('a');
    a.href = result.url;
    a.download = result.filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleOpenInNewTab = () => {
    window.open(result.url, '_blank');
  };

  const activeImage = sourceImages[activePageIndex] || sourceImages[0];

  return (
    <div className="w-full max-w-5xl mx-auto px-4 mb-12 animate-in fade-in slide-in-from-bottom-4 duration-300">
      {/* Top Congratulation Banner */}
      <div className="bg-gradient-to-r from-emerald-50 via-teal-50 to-blue-50 border border-emerald-200/80 rounded-3xl p-6 sm:p-8 text-center mb-6 shadow-sm">
        <div className="w-14 h-14 mx-auto mb-3 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-md shadow-emerald-500/25">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-2">
          Your PDF is Ready to Download!
        </h2>
        <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto">
          Successfully combined <strong className="text-slate-900 font-semibold">{result.pageCount} pages</strong> into a single high-quality PDF with original image data preserved.
        </p>

        {/* Primary Download CTA button */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mt-6">
          <button
            type="button"
            onClick={handleDownload}
            className="flex items-center gap-2.5 px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-700 hover:via-indigo-700 hover:to-purple-700 text-white font-bold text-base sm:text-lg shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40 transform active:scale-[0.99] transition-all cursor-pointer"
          >
            <Download className="w-5 h-5" />
            <span>Download PDF</span>
          </button>

          <button
            type="button"
            onClick={handleOpenInNewTab}
            className="flex items-center gap-2 px-5 py-4 rounded-2xl bg-white hover:bg-slate-50 text-slate-700 font-semibold text-sm sm:text-base border border-slate-300 shadow-xs transition-colors cursor-pointer"
            title="Open in new browser tab"
          >
            <ExternalLink className="w-4 h-4 text-blue-600" />
            <span>Open in Tab</span>
          </button>

          <button
            type="button"
            onClick={onConvertAgain}
            className="flex items-center gap-2 px-5 py-4 rounded-2xl bg-white hover:bg-slate-50 text-slate-700 font-semibold text-sm sm:text-base border border-slate-300 shadow-xs transition-colors cursor-pointer"
            title="Modify settings and re-convert"
          >
            <RotateCcw className="w-4 h-4 text-purple-600" />
            <span>Convert Again</span>
          </button>
        </div>
      </div>

      {/* PDF Summary Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
          <div className="flex items-center gap-2 text-slate-500 text-xs font-semibold mb-1">
            <FileText className="w-4 h-4 text-blue-600" />
            <span>Filename</span>
          </div>
          <p className="font-bold text-slate-800 text-sm truncate" title={result.filename}>
            {result.filename}
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
          <div className="flex items-center gap-2 text-slate-500 text-xs font-semibold mb-1">
            <Layers className="w-4 h-4 text-indigo-600" />
            <span>Total Pages</span>
          </div>
          <p className="font-bold text-slate-800 text-sm">
            {result.pageCount} {result.pageCount === 1 ? 'Page' : 'Pages'}
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
          <div className="flex items-center gap-2 text-slate-500 text-xs font-semibold mb-1">
            <HardDrive className="w-4 h-4 text-purple-600" />
            <span>File Size</span>
          </div>
          <p className="font-bold text-slate-800 text-sm">
            {formatBytes(result.fileSize)}
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
          <div className="flex items-center gap-2 text-slate-500 text-xs font-semibold mb-1">
            <Clock className="w-4 h-4 text-emerald-600" />
            <span>Processing Time</span>
          </div>
          <p className="font-bold text-slate-800 text-sm">
            {(result.durationMs / 1000).toFixed(2)}s
          </p>
        </div>
      </div>

      {/* PDF Interactive Previewer Card */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden mb-6">
        {/* Previewer Header Toolbar */}
        <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="font-bold text-xs sm:text-sm text-slate-800">
              PDF Preview: Page {activePageIndex + 1} of {result.pageCount}
            </span>
            <span className="text-xs text-slate-400">•</span>
            <span className="text-xs text-slate-500 truncate max-w-[200px]">
              {activeImage?.name}
            </span>
          </div>

          {/* Navigation & Zoom controls */}
          <div className="flex items-center gap-1.5">
            <button
              disabled={activePageIndex === 0}
              onClick={() => setActivePageIndex((prev) => Math.max(0, prev - 1))}
              className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-30 cursor-pointer"
              title="Previous Page"
              aria-label="Previous Page"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <span className="text-xs font-mono font-semibold px-2 text-slate-700">
              {activePageIndex + 1} / {result.pageCount}
            </span>

            <button
              disabled={activePageIndex >= result.pageCount - 1}
              onClick={() => setActivePageIndex((prev) => Math.min(result.pageCount - 1, prev + 1))}
              className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-30 cursor-pointer"
              title="Next Page"
              aria-label="Next Page"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <div className="h-4 w-px bg-slate-200 mx-1" />

            <button
              onClick={() => setZoomLevel((z) => Math.max(50, z - 20))}
              className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 cursor-pointer"
              title="Zoom out"
              aria-label="Zoom out"
            >
              <ZoomOut className="w-4 h-4" />
            </button>

            <span className="text-xs font-mono font-semibold px-1 text-slate-700">
              {zoomLevel}%
            </span>

            <button
              onClick={() => setZoomLevel((z) => Math.min(200, z + 20))}
              className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 cursor-pointer"
              title="Zoom in"
              aria-label="Zoom in"
            >
              <ZoomIn className="w-4 h-4" />
            </button>

            <button
              onClick={handleOpenInNewTab}
              className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 cursor-pointer ml-1"
              title="Full screen view"
              aria-label="Full screen view"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Preview Canvas Area */}
        <div className="p-6 bg-slate-100/70 min-h-[420px] max-h-[580px] overflow-auto flex items-center justify-center">
          {activeImage ? (
            <div
              className="bg-white shadow-xl rounded-md transition-transform duration-200 overflow-hidden border border-slate-300"
              style={{
                transform: `scale(${zoomLevel / 100})`,
                transformOrigin: 'center center',
                maxWidth: '90%',
              }}
            >
              <img
                src={activeImage.previewUrl || activeImage.thumbnailUrl}
                alt={`PDF Page ${activePageIndex + 1}`}
                className="max-h-[460px] w-auto object-contain block mx-auto"
                style={{
                  transform: `rotate(${activeImage.rotation}deg)`,
                }}
              />
            </div>
          ) : (
            <div className="text-center text-slate-500 py-12">
              <FileText className="w-12 h-12 text-slate-300 mx-auto mb-2" />
              <p>Preview ready in PDF stream</p>
            </div>
          )}
        </div>

        {/* Thumbnail Page Strip */}
        {result.pageCount > 1 && (
          <div className="p-3 bg-white border-t border-slate-200 overflow-x-auto flex items-center gap-2.5">
            {sourceImages.slice(0, 50).map((img, idx) => (
              <button
                key={img.id || idx}
                onClick={() => setActivePageIndex(idx)}
                className={`relative shrink-0 w-14 h-16 rounded-lg border overflow-hidden p-1 transition-all cursor-pointer ${
                  activePageIndex === idx
                    ? 'border-blue-600 ring-2 ring-blue-500/30 bg-blue-50/50'
                    : 'border-slate-200 hover:border-slate-400 bg-slate-50'
                }`}
                title={`Page ${idx + 1}`}
              >
                <img
                  src={img.thumbnailUrl || img.previewUrl}
                  alt={`Thumb ${idx + 1}`}
                  className="w-full h-full object-contain"
                  style={{ transform: `rotate(${img.rotation}deg)` }}
                />
                <span className="absolute bottom-0.5 right-1 text-[9px] font-bold bg-slate-900/80 text-white px-1 rounded">
                  {idx + 1}
                </span>
              </button>
            ))}
            {sourceImages.length > 50 && (
              <div className="text-xs font-semibold text-slate-500 px-3 py-2 bg-slate-100 rounded-lg shrink-0">
                +{sourceImages.length - 50} more pages
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom Action Footer */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs text-slate-600">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-purple-600" />
          <span>Need to convert a new batch of images?</span>
        </div>
        <button
          onClick={onNewBatch}
          className="font-bold text-blue-600 hover:text-blue-800 cursor-pointer"
        >
          Start New Conversion Batch →
        </button>
      </div>
    </div>
  );
};
