import React from 'react';
import { Loader2, X, FileText, CheckCircle2 } from 'lucide-react';
import { ConversionProgress } from '../types';

interface ConversionModalProps {
  progress: ConversionProgress;
  onCancel: () => void;
}

export const ConversionModal: React.FC<ConversionModalProps> = ({ progress, onCancel }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-100 p-6 sm:p-8 text-center relative overflow-hidden">
        {/* Subtle accent header line */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600" />

        {/* Cancel Button */}
        <button
          onClick={onCancel}
          className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
          aria-label="Cancel Conversion"
          title="Cancel Conversion"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Animated Icon */}
        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-tr from-blue-500 to-purple-600 p-0.5 shadow-md shadow-blue-500/20 flex items-center justify-center">
          <div className="w-full h-full bg-white rounded-[14px] flex items-center justify-center">
            {progress.percentage >= 100 ? (
              <CheckCircle2 className="w-8 h-8 text-emerald-600 animate-bounce" />
            ) : (
              <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
            )}
          </div>
        </div>

        {/* Title */}
        <h3 className="text-xl font-extrabold text-slate-900 mb-1">
          Converting Images to PDF
        </h3>
        <p className="text-xs text-slate-500 mb-6">
          Original quality preservation • Lossless embedding in progress
        </p>

        {/* Progress percentage & bar */}
        <div className="mb-4">
          <div className="flex items-center justify-between text-sm font-bold text-slate-800 mb-2">
            <span>Progress</span>
            <span className="text-blue-600 font-mono text-base">{progress.percentage}%</span>
          </div>
          <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200">
            <div
              className="h-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-full transition-all duration-200 ease-out"
              style={{ width: `${progress.percentage}%` }}
            />
          </div>
        </div>

        {/* Status Text & File Counter */}
        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 mb-6 text-left">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-700 mb-1">
            <span className="flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-blue-600" />
              <span>Processed Images</span>
            </span>
            <span className="font-mono text-slate-900">
              {progress.current} / {progress.total}
            </span>
          </div>

          <p className="text-xs text-slate-600 truncate mt-1">
            {progress.statusText}
          </p>

          {progress.currentFilename && (
            <p className="text-[11px] font-mono text-slate-400 truncate mt-0.5">
              Current: {progress.currentFilename}
            </p>
          )}
        </div>

        {/* Stop / Cancel Action */}
        <button
          onClick={onCancel}
          className="text-xs font-semibold text-slate-500 hover:text-red-600 py-1 transition-colors cursor-pointer"
        >
          Cancel Conversion
        </button>
      </div>
    </div>
  );
};
