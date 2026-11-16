import React from 'react';
import { Sparkles, Shield, Image as ImageIcon, Zap, CheckCircle2 } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative pt-8 pb-4 sm:pt-12 sm:pb-8 text-center px-4 max-w-5xl mx-auto">
      {/* Decorative gradient blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-tr from-blue-400/20 via-indigo-300/15 to-purple-400/20 blur-3xl pointer-events-none -z-10 rounded-full" />

      {/* Pill Badge */}
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50/80 border border-blue-200/60 text-blue-700 text-xs sm:text-sm font-semibold mb-5 shadow-xs">
        <Sparkles className="w-4 h-4 text-blue-600" />
        <span>Professional Grade • Lossless PDF Generator</span>
      </div>

      {/* Heading */}
      <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15] mb-5">
        Convert Images to PDF <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">Online</span>
      </h1>

      {/* Subheading */}
      <p className="text-base sm:text-lg lg:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-6">
        Convert up to <strong className="text-slate-900 font-semibold">500 images</strong> into one high-quality PDF without unnecessary image compression. Original JPEG and PNG data embedded losslessly right in your browser.
      </p>

      {/* Key Guarantees Row */}
      <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs sm:text-sm font-medium text-slate-700">
        <div className="flex items-center gap-1.5 bg-white/80 backdrop-blur-sm border border-slate-200 px-3 py-1.5 rounded-lg shadow-xs">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Zero JPEG Recompression</span>
        </div>
        <div className="flex items-center gap-1.5 bg-white/80 backdrop-blur-sm border border-slate-200 px-3 py-1.5 rounded-lg shadow-xs">
          <Shield className="w-4 h-4 text-blue-600 shrink-0" />
          <span>100% Client-Side Privacy</span>
        </div>
        <div className="flex items-center gap-1.5 bg-white/80 backdrop-blur-sm border border-slate-200 px-3 py-1.5 rounded-lg shadow-xs">
          <ImageIcon className="w-4 h-4 text-indigo-600 shrink-0" />
          <span>Up to 500 Images</span>
        </div>
        <div className="flex items-center gap-1.5 bg-white/80 backdrop-blur-sm border border-slate-200 px-3 py-1.5 rounded-lg shadow-xs">
          <Zap className="w-4 h-4 text-amber-500 shrink-0" />
          <span>Instant Preview & Download</span>
        </div>
      </div>
    </section>
  );
};
