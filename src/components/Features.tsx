import React from 'react';
import {
  Layers,
  Sparkles,
  ShieldCheck,
  Maximize2,
  RotateCw,
  Zap,
  Eye,
  FileCheck,
} from 'lucide-react';

export const Features: React.FC = () => {
  const featureList = [
    {
      icon: Layers,
      title: 'Batch Convert Up to 500 Images',
      description:
        'Combine massive collections of photos, receipts, or document scans into one unified PDF in a single pass.',
      accent: 'from-blue-500 to-indigo-600',
    },
    {
      icon: Sparkles,
      title: 'Original Image Quality Preserved',
      description:
        'Direct JPEG DCT pass-through and lossless PNG FlateDecode ensure no blurred text or compression artifacts.',
      accent: 'from-purple-500 to-indigo-600',
    },
    {
      icon: ShieldCheck,
      title: 'Complete Client-Side Privacy',
      description:
        'Your sensitive documents and private photos never leave your device. Zero cloud uploads, zero tracking.',
      accent: 'from-emerald-500 to-teal-600',
    },
    {
      icon: Maximize2,
      title: 'Original Dimensions or Paper Sizes',
      description:
        'Keep the native pixel dimensions of each photo or fit into standard A4, A3, Letter, or custom millimeters.',
      accent: 'from-blue-600 to-cyan-600',
    },
    {
      icon: RotateCw,
      title: 'Full Sequence & Rotation Control',
      description:
        'Drag-and-drop to reorder pages, rotate 90° CW/CCW, sort alphabetically, or reverse sequence with one tap.',
      accent: 'from-amber-500 to-orange-600',
    },
    {
      icon: Eye,
      title: 'Interactive PDF Previewer',
      description:
        'Inspect your generated PDF pages, zoom in to verify text clarity, and navigate pages before downloading.',
      accent: 'from-indigo-500 to-pink-600',
    },
  ];

  return (
    <section id="features" className="py-12 sm:py-16 max-w-6xl mx-auto px-4">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-xs font-bold text-purple-600 uppercase tracking-widest bg-purple-50 border border-purple-200/60 px-3 py-1 rounded-full">
          Comprehensive Tooling
        </span>
        <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mt-3 tracking-tight">
          Designed for Speed, Scale & Precision
        </h2>
        <p className="text-sm sm:text-base text-slate-500 mt-2">
          Everything you need to turn high-volume image batches into publication-ready PDF files.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {featureList.map((f, i) => {
          const Icon = f.icon;
          return (
            <div
              key={i}
              className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-7 shadow-xs hover:shadow-md transition-all hover:-translate-y-0.5 group"
            >
              <div
                className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${f.accent} text-white flex items-center justify-center shadow-md mb-5 group-hover:scale-105 transition-transform`}
              >
                <Icon className="w-6 h-6" />
              </div>

              <h3 className="text-lg font-bold text-slate-900 mb-2">
                {f.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {f.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};
