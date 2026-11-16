import React from 'react';
import { Upload, SlidersHorizontal, Download, Sparkles } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      step: '01',
      icon: Upload,
      title: 'Upload Up to 500 Images',
      description:
        'Select or drag-and-drop your JPG, PNG, WEBP, or BMP photos. We load memory-efficient thumbnails instantly.',
      badge: 'Batch upload',
    },
    {
      step: '02',
      icon: SlidersHorizontal,
      title: 'Arrange & Configure',
      description:
        'Reorder images with drag-and-drop or alphabetical sorting. Rotate orientation and pick custom page sizes or A4.',
      badge: 'Full control',
    },
    {
      step: '03',
      icon: Download,
      title: 'Convert & Download',
      description:
        'Original JPEG and PNG streams are embedded losslessly without compression artifacts. Download your PDF instantly.',
      badge: 'Lossless quality',
    },
  ];

  return (
    <section id="how-it-works" className="py-12 sm:py-16 max-w-6xl mx-auto px-4">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-xs font-bold text-blue-600 uppercase tracking-widest bg-blue-50 border border-blue-200/60 px-3 py-1 rounded-full">
          Simple 3-Step Process
        </span>
        <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mt-3 tracking-tight">
          How It Works
        </h2>
        <p className="text-sm sm:text-base text-slate-500 mt-2">
          Transform your digital photos, scanned paperwork, and graphics into a clean PDF document in seconds.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {steps.map((s, idx) => {
          const Icon = s.icon;
          return (
            <div
              key={s.step}
              className="relative bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xs hover:shadow-md transition-shadow group flex flex-col justify-between"
            >
              <div>
                {/* Step indicator */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-500 to-indigo-600 text-white flex items-center justify-center shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-3xl font-extrabold text-slate-200 group-hover:text-blue-100 transition-colors">
                    {s.step}
                  </span>
                </div>

                <div className="inline-block text-[11px] font-bold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-full mb-2">
                  {s.badge}
                </div>

                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {s.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {s.description}
                </p>
              </div>

              {idx < steps.length - 1 && (
                <div className="hidden md:block absolute -right-4 top-1/2 -translate-y-1/2 z-10 text-slate-300">
                  →
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
