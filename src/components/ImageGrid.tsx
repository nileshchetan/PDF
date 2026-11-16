import React, { useState } from 'react';
import {
  RotateCw,
  RotateCcw,
  ArrowUp,
  ArrowDown,
  Trash2,
  Eye,
  ArrowUpDown,
  SortAsc,
  Plus,
  Layers,
  FileCheck2,
} from 'lucide-react';
import { ImageItem } from '../types';
import { formatBytes } from '../utils/fileUtils';

interface ImageGridProps {
  items: ImageItem[];
  onRemove: (id: string) => void;
  onClearAll: () => void;
  onRotate: (id: string, delta: number) => void;
  onRotateAll: (delta: number) => void;
  onMove: (fromIndex: number, toIndex: number) => void;
  onSortByName: (asc: boolean) => void;
  onSortBySize: (asc: boolean) => void;
  onReverseOrder: () => void;
  onPreview: (item: ImageItem) => void;
  onAddMore: () => void;
  maxLimit: number;
}

export const ImageGrid: React.FC<ImageGridProps> = ({
  items,
  onRemove,
  onClearAll,
  onRotate,
  onRotateAll,
  onMove,
  onSortByName,
  onSortBySize,
  onReverseOrder,
  onPreview,
  onAddMore,
  maxLimit,
}) => {
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
  const [nameAsc, setNameAsc] = useState(true);
  const [sizeAsc, setSizeAsc] = useState(false);

  const totalSize = items.reduce((sum, item) => sum + item.size, 0);

  const handleDragStart = (index: number) => {
    setDraggedIndex(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex !== null && draggedIndex !== index) {
      setDragOverIndex(index);
    }
  };

  const handleDrop = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex !== null && draggedIndex !== index) {
      onMove(draggedIndex, index);
    }
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 mb-8">
      {/* Top Batch Summary & Action Bar */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-xs mb-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Stats on Left */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-slate-800 text-base sm:text-lg">
                  {items.length} {items.length === 1 ? 'Image' : 'Images'} Selected
                </h3>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                  Total: {formatBytes(totalSize)}
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Drag cards or use arrow buttons to reorder pages in the final PDF
              </p>
            </div>
          </div>

          {/* Quick Toolbar on Right */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Sort Name */}
            <button
              onClick={() => {
                onSortByName(nameAsc);
                setNameAsc(!nameAsc);
              }}
              className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border border-slate-200 hover:border-blue-400 hover:bg-blue-50 text-slate-700 transition-colors cursor-pointer"
              title="Sort alphabetically by filename"
            >
              <SortAsc className="w-3.5 h-3.5 text-blue-600" />
              <span>Name {nameAsc ? 'A-Z' : 'Z-A'}</span>
            </button>

            {/* Sort Size */}
            <button
              onClick={() => {
                onSortBySize(sizeAsc);
                setSizeAsc(!sizeAsc);
              }}
              className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border border-slate-200 hover:border-blue-400 hover:bg-blue-50 text-slate-700 transition-colors cursor-pointer"
              title="Sort by file size"
            >
              <ArrowUpDown className="w-3.5 h-3.5 text-indigo-600" />
              <span>Size {sizeAsc ? 'Small' : 'Large'}</span>
            </button>

            {/* Reverse */}
            <button
              onClick={onReverseOrder}
              className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 transition-colors cursor-pointer"
              title="Reverse current sequence"
            >
              <span>Reverse</span>
            </button>

            {/* Rotate All */}
            <button
              onClick={() => onRotateAll(90)}
              className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border border-slate-200 hover:border-blue-400 hover:bg-blue-50 text-slate-700 transition-colors cursor-pointer"
              title="Rotate all images 90° clockwise"
            >
              <RotateCw className="w-3.5 h-3.5 text-purple-600" />
              <span>Rotate All</span>
            </button>

            {/* Add More */}
            {items.length < maxLimit && (
              <button
                onClick={onAddMore}
                className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-blue-50 border border-blue-200 hover:bg-blue-100 text-blue-700 transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add More</span>
              </button>
            )}

            {/* Clear All */}
            <button
              onClick={onClearAll}
              className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border border-red-200 hover:bg-red-50 text-red-600 transition-colors cursor-pointer"
              title="Remove all uploaded images"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear All</span>
            </button>
          </div>
        </div>
      </div>

      {/* Grid of Images */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-4">
        {items.map((item, index) => {
          const isDragging = draggedIndex === index;
          const isOver = dragOverIndex === index;

          return (
            <div
              key={item.id}
              draggable
              onDragStart={() => handleDragStart(index)}
              onDragOver={(e) => handleDragOver(e, index)}
              onDrop={(e) => handleDrop(e, index)}
              onDragEnd={handleDragEnd}
              className={`group relative bg-white rounded-2xl border transition-all duration-200 overflow-hidden flex flex-col shadow-xs ${
                isDragging
                  ? 'opacity-40 border-dashed border-blue-500 scale-95'
                  : isOver
                  ? 'border-blue-600 ring-2 ring-blue-500/30 -translate-y-1'
                  : 'border-slate-200 hover:border-blue-300 hover:shadow-md'
              }`}
            >
              {/* Header Badges */}
              <div className="absolute top-2 left-2 z-10 flex items-center gap-1">
                <span className="w-6 h-6 rounded-lg bg-slate-900/80 backdrop-blur-md text-white text-[11px] font-bold flex items-center justify-center shadow-xs">
                  {index + 1}
                </span>
                {item.rotation !== 0 && (
                  <span className="px-1.5 py-0.5 rounded-md bg-purple-600/90 text-white text-[10px] font-semibold">
                    {item.rotation}°
                  </span>
                )}
              </div>

              {/* Delete Button Top Right */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onRemove(item.id);
                }}
                className="absolute top-2 right-2 z-10 w-7 h-7 rounded-lg bg-white/90 hover:bg-red-50 text-slate-400 hover:text-red-600 shadow-xs flex items-center justify-center transition-colors cursor-pointer"
                title={`Remove ${item.name}`}
                aria-label={`Remove image ${index + 1}`}
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>

              {/* Thumbnail Container */}
              <div
                onClick={() => onPreview(item)}
                className="relative w-full aspect-square bg-slate-100 flex items-center justify-center overflow-hidden cursor-pointer"
                title="Click to preview full size"
              >
                <img
                  src={item.thumbnailUrl || item.previewUrl}
                  alt={item.name}
                  loading="lazy"
                  className="w-full h-full object-contain p-2 transition-transform duration-200"
                  style={{
                    transform: `rotate(${item.rotation}deg)`,
                  }}
                />

                {/* Hover Overlay with Preview Icon */}
                <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <div className="p-2 rounded-full bg-white/90 text-slate-800 shadow-md">
                    <Eye className="w-4 h-4" />
                  </div>
                </div>
              </div>

              {/* Info & Action Controls */}
              <div className="p-2.5 flex-1 flex flex-col justify-between bg-white border-t border-slate-100">
                {/* Filename & Details */}
                <div className="mb-2">
                  <p className="text-xs font-semibold text-slate-800 truncate" title={item.name}>
                    {item.name}
                  </p>
                  <div className="flex items-center justify-between text-[11px] text-slate-500 mt-0.5">
                    <span>{formatBytes(item.size)}</span>
                    <span className="uppercase text-[10px] font-semibold text-slate-400">
                      {item.type.replace('image/', '')}
                    </span>
                  </div>
                </div>

                {/* Control Action Bar */}
                <div className="flex items-center justify-between pt-1 border-t border-slate-100/80">
                  {/* Rotate Buttons */}
                  <div className="flex items-center gap-0.5">
                    <button
                      type="button"
                      onClick={() => onRotate(item.id, -90)}
                      className="p-1 rounded-md text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-colors cursor-pointer"
                      title="Rotate 90° CCW"
                      aria-label="Rotate Counter-Clockwise"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onRotate(item.id, 90)}
                      className="p-1 rounded-md text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-colors cursor-pointer"
                      title="Rotate 90° CW"
                      aria-label="Rotate Clockwise"
                    >
                      <RotateCw className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Move Up/Down Order */}
                  <div className="flex items-center gap-0.5">
                    <button
                      type="button"
                      disabled={index === 0}
                      onClick={() => onMove(index, index - 1)}
                      className="p-1 rounded-md text-slate-500 hover:text-blue-600 hover:bg-blue-50 disabled:opacity-30 disabled:hover:bg-transparent transition-colors cursor-pointer"
                      title="Move backward (Earlier page)"
                      aria-label="Move backward"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={index === items.length - 1}
                      onClick={() => onMove(index, index + 1)}
                      className="p-1 rounded-md text-slate-500 hover:text-blue-600 hover:bg-blue-50 disabled:opacity-30 disabled:hover:bg-transparent transition-colors cursor-pointer"
                      title="Move forward (Later page)"
                      aria-label="Move forward"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
