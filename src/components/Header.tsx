import React from 'react';
import { FileText, ShieldCheck, Layers, RefreshCw } from 'lucide-react';

interface HeaderProps {
  imageCount: number;
  onReset?: () => void;
  onNavigate: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ imageCount, onReset, onNavigate }) => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand */}
        <div 
          onClick={() => onNavigate('hero')}
          className="flex items-center gap-3 cursor-pointer group"
          role="button"
          tabIndex={0}
          aria-label="Image to PDF Converter Home"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
            <FileText className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="font-extrabold text-lg sm:text-xl text-slate-900 tracking-tight flex items-center gap-1.5">
              Image <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">to PDF</span>
            </span>
            <span className="hidden sm:block text-[11px] font-medium text-slate-500 leading-none">
              Lossless • Up to 500 Images
            </span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
          <button
            onClick={() => onNavigate('hero')}
            className="hover:text-blue-600 transition-colors py-1 cursor-pointer"
          >
            Home
          </button>
          <button
            onClick={() => onNavigate('how-it-works')}
            className="hover:text-blue-600 transition-colors py-1 cursor-pointer"
          >
            How It Works
          </button>
          <button
            onClick={() => onNavigate('quality-guarantee')}
            className="hover:text-blue-600 transition-colors py-1 cursor-pointer"
          >
            Quality Guarantee
          </button>
          <button
            onClick={() => onNavigate('features')}
            className="hover:text-blue-600 transition-colors py-1 cursor-pointer"
          >
            Features
          </button>
          <button
            onClick={() => onNavigate('faq')}
            className="hover:text-blue-600 transition-colors py-1 cursor-pointer"
          >
            FAQ
          </button>
        </nav>

        {/* Right Status Badges & Quick Action */}
        <div className="flex items-center gap-3">
          <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-700 text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>100% Client-Side Privacy</span>
          </div>

          <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold">
            <Layers className="w-3.5 h-3.5" />
            <span>{imageCount}/500</span>
          </div>

          {imageCount > 0 && onReset && (
            <button
              onClick={onReset}
              className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-red-600 bg-slate-100 hover:bg-red-50 border border-slate-200 hover:border-red-200 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
              title="Reset current workspace"
              aria-label="Start new conversion"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">New Batch</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
