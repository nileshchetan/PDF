import React, { useRef, useState, DragEvent, ChangeEvent } from 'react';
import { Upload, Plus, FileImage, AlertCircle, Sparkles, FolderArchive, Loader2 } from 'lucide-react';
import { isImageFile, formatBytes } from '../utils/fileUtils';

interface UploadZoneProps {
  currentCount: number;
  maxLimit: number;
  onFilesSelected: (files: File[]) => void;
  onLoadSamples: () => Promise<void>;
  isLoadingSamples?: boolean;
}

export const UploadZone: React.FC<UploadZoneProps> = ({
  currentCount,
  maxLimit = 500,
  onFilesSelected,
  onLoadSamples,
  isLoadingSamples = false,
}) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const remainingSlots = Math.max(0, maxLimit - currentCount);

  const handleFiles = (incomingFiles: FileList | File[]) => {
    setErrorMessage(null);
    const validFiles: File[] = [];
    const invalidNames: string[] = [];

    const fileArray = Array.from(incomingFiles);

    for (const file of fileArray) {
      if (isImageFile(file)) {
        validFiles.push(file);
      } else {
        invalidNames.push(file.name);
      }
    }

    if (invalidNames.length > 0) {
      const sampleNames = invalidNames.slice(0, 3).join(', ');
      const extra = invalidNames.length > 3 ? ` and ${invalidNames.length - 3} more` : '';
      setErrorMessage(`Skipped ${invalidNames.length} unsupported file(s): ${sampleNames}${extra}. Please upload JPG, PNG, WEBP, or BMP images.`);
    }

    if (validFiles.length === 0) {
      return;
    }

    if (validFiles.length > remainingSlots) {
      setErrorMessage(`Maximum limit is ${maxLimit} images. You currently have ${currentCount}. Only the first ${remainingSlots} images were added.`);
      onFilesSelected(validFiles.slice(0, remainingSlots));
    } else {
      onFilesSelected(validFiles);
    }
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleFileInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFiles(e.target.files);
      // Reset input value so re-selecting the same file triggers change
      e.target.value = '';
    }
  };

  const triggerPicker = () => {
    if (remainingSlots <= 0) {
      setErrorMessage(`You have reached the maximum upload limit of ${maxLimit} images.`);
      return;
    }
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 mb-8">
      {/* Hidden native input */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="image/jpeg,image/png,image/webp,image/bmp,image/gif,image/svg+xml,image/*"
        onChange={handleFileInputChange}
        className="hidden"
        aria-label="Upload image files"
      />

      {/* Main Drag & Drop Card */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={triggerPicker}
        className={`relative border-2 border-dashed rounded-3xl p-8 sm:p-12 text-center cursor-pointer transition-all duration-300 shadow-sm ${
          isDragOver
            ? 'border-blue-600 bg-blue-50/70 scale-[1.01] shadow-lg shadow-blue-500/10'
            : 'border-slate-300 hover:border-blue-500 bg-white hover:bg-slate-50/50'
        }`}
      >
        {/* Upload Icon Badge */}
        <div className="w-20 h-20 mx-auto mb-5 rounded-2xl bg-gradient-to-tr from-blue-500 via-indigo-600 to-purple-600 p-0.5 shadow-md shadow-indigo-500/20 flex items-center justify-center group-hover:scale-105 transition-transform">
          <div className="w-full h-full bg-white rounded-[14px] flex items-center justify-center">
            <Upload className="w-9 h-9 text-blue-600 animate-pulse" />
          </div>
        </div>

        {/* Primary Call to Action */}
        <h2 className="text-xl sm:text-2xl font-bold text-slate-800 mb-2">
          Drag & Drop your images here
        </h2>
        <p className="text-sm sm:text-base text-slate-500 mb-6 max-w-md mx-auto">
          Select or drop up to <strong className="text-slate-800 font-semibold">{maxLimit} images</strong> to convert into a single PDF with lossless quality.
        </p>

        {/* Buttons Row */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-6" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            onClick={triggerPicker}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold text-sm sm:text-base shadow-md shadow-blue-500/25 hover:shadow-lg hover:shadow-blue-500/35 transition-all cursor-pointer"
          >
            <Plus className="w-5 h-5" />
            <span>Select Images</span>
          </button>

          <button
            type="button"
            onClick={onLoadSamples}
            disabled={isLoadingSamples || remainingSlots <= 0}
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-700 font-medium text-sm sm:text-base border border-slate-200/90 transition-all cursor-pointer disabled:opacity-50"
            title="Load sample test images (JPG, PNG, portrait, landscape)"
          >
            {isLoadingSamples ? (
              <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
            ) : (
              <Sparkles className="w-4 h-4 text-purple-600" />
            )}
            <span>Load Sample Images</span>
          </button>
        </div>

        {/* Format Badges & Limit info */}
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-slate-500">
          <span className="flex items-center gap-1 font-medium bg-slate-100 text-slate-600 px-2.5 py-1 rounded-md">
            <FileImage className="w-3.5 h-3.5 text-blue-500" />
            JPG, JPEG, PNG, WEBP, BMP
          </span>
          <span className="flex items-center gap-1 font-medium bg-slate-100 text-slate-600 px-2.5 py-1 rounded-md">
            <FolderArchive className="w-3.5 h-3.5 text-indigo-500" />
            Limit: {maxLimit} Images ({currentCount} added)
          </span>
        </div>

        {/* Capacity Bar if images loaded */}
        {currentCount > 0 && (
          <div className="mt-5 max-w-xs mx-auto">
            <div className="flex justify-between text-xs text-slate-500 mb-1">
              <span>Batch capacity</span>
              <span className="font-semibold text-slate-700">{currentCount} / {maxLimit}</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden border border-slate-200">
              <div
                className={`h-full transition-all duration-300 ${
                  currentCount >= maxLimit ? 'bg-amber-500' : 'bg-gradient-to-r from-blue-600 to-purple-600'
                }`}
                style={{ width: `${Math.min(100, (currentCount / maxLimit) * 100)}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Error Message Alert */}
      {errorMessage && (
        <div className="mt-3 p-3.5 rounded-xl bg-amber-50 border border-amber-200/90 text-amber-900 text-xs sm:text-sm flex items-start gap-2.5 shadow-xs">
          <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <div className="flex-1">
            <span className="font-semibold">Notice:</span> {errorMessage}
          </div>
          <button
            onClick={() => setErrorMessage(null)}
            className="text-amber-700 hover:text-amber-900 font-bold text-xs cursor-pointer ml-1"
          >
            Dismiss
          </button>
        </div>
      )}
    </div>
  );
};
