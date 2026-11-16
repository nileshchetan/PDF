import React from 'react';
import { X, RotateCw, RotateCcw, Trash2, Maximize, FileImage } from 'lucide-react';
import { ImageItem } from '../types';
import { formatBytes } from '../utils/fileUtils';

interface ImagePreviewModalProps {
  item: ImageItem | null;
  onClose: () => void;
  onRotate: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
}

export const ImagePreviewModal: React.FC<ImagePreviewModalProps> = ({
  item,
  onClose,
  onRotate,
  onRemove,
}) => {
  if (!item) return null;

  const isSwapped = item.rotation === 90 || item.rotation === 270;
  const effectiveWidth = isSwapped ? item.height : item.width;
  const effectiveHeight = isSwapped ? item.width : item.height;
  const aspectRatio = effectiveHeight ? (effectiveWidth / effectiveHeight).toFixed(2) : '1.0';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className="p-2 bg-blue-100 text-blue-700 rounded-lg">
              <FileImage className="w-4 h-4" />
            </div>
            <div className="truncate">
              <h3 className="font-bold text-slate-800 text-sm sm:text-base truncate">
                {item.name}
              </h3>
              <p className="text-xs text-slate-500">
                {formatBytes(item.size)} • {item.width} × {item.height} px (Ratio: {aspectRatio}:1)
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-200 transition-colors cursor-pointer"
            aria-label="Close Preview"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Image Display */}
        <div className="flex-1 p-6 bg-slate-900/95 flex items-center justify-center overflow-auto min-h-[300px]">
          <img
            src={item.previewUrl || item.thumbnailUrl}
            alt={item.name}
            className="max-h-[60vh] max-w-full object-contain rounded-lg shadow-2xl transition-transform duration-200"
            style={{
              transform: `rotate(${item.rotation}deg)`,
            }}
          />
        </div>

        {/* Footer controls */}
        <div className="px-6 py-4 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-500">Current Rotation:</span>
            <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-100 text-purple-700">
              {item.rotation}°
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onRotate(item.id, -90)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Rotate -90°</span>
            </button>

            <button
              onClick={() => onRotate(item.id, 90)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
            >
              <RotateCw className="w-4 h-4" />
              <span>Rotate +90°</span>
            </button>

            <button
              onClick={() => {
                onRemove(item.id);
                onClose();
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-200 hover:bg-red-50 text-xs font-semibold text-red-600 transition-colors cursor-pointer ml-2"
            >
              <Trash2 className="w-4 h-4" />
              <span>Remove</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
