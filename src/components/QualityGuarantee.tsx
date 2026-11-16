import React from 'react';
import { ShieldCheck, Check, X, Sparkles, Layers, Cpu, Lock, HelpCircle } from 'lucide-react';

export const QualityGuarantee: React.FC = () => {
  return (
    <section id="quality-guarantee" className="py-12 sm:py-16 max-w-6xl mx-auto px-4">
      {/* Container Card */}
      <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-6 sm:p-10 lg:p-12 text-white shadow-xl relative overflow-hidden">
        {/* Glow decoration */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 blur-3xl rounded-full pointer-events-none" />

        <div className="max-w-3xl mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span>Our Quality Standard</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-4">
            Image Quality Preservation Architecture
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Most generic converters silently re-encode your photographs into compressed 72 DPI images with visible artifacts.
            Our engine embeds original byte streams directly into the PDF container whenever supported.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-sm">
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center mb-3">
              <Cpu className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-white text-base mb-1">
              Direct JPEG Pass-Through
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Original JPEG bytes are injected straight into the PDF stream as DCTDecode blocks without transcoding or generation loss.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-sm">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center mb-3">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-white text-base mb-1">
              Lossless PNG & Alpha Transparency
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              PNG diagrams, logos, and charts retain exact vector-crisp lines and alpha channel transparency using FlateDecode.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-sm">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-3">
              <Lock className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-white text-base mb-1">
              100% Client-Side Sandbox
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Your images never leave your computer or phone. PDF compilation is performed entirely in memory using WebAssembly & modern JS.
            </p>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden backdrop-blur-sm">
          <div className="p-4 bg-white/5 border-b border-white/10 font-bold text-sm text-slate-200">
            Technology Comparison: Why Our Converter Stands Out
          </div>
          <div className="divide-y divide-white/10 text-xs sm:text-sm">
            <div className="grid grid-cols-12 p-3.5 bg-white/[0.02]">
              <div className="col-span-5 font-semibold text-slate-400">Feature / Standard</div>
              <div className="col-span-4 font-bold text-blue-400">Image to PDF (This App)</div>
              <div className="col-span-3 text-slate-400">Standard Converters</div>
            </div>

            <div className="grid grid-cols-12 p-3.5 items-center">
              <div className="col-span-5 text-slate-300">JPEG Compression</div>
              <div className="col-span-4 flex items-center gap-1.5 text-emerald-400 font-semibold">
                <Check className="w-4 h-4" />
                <span>Zero Recompression</span>
              </div>
              <div className="col-span-3 flex items-center gap-1.5 text-rose-400">
                <X className="w-4 h-4" />
                <span>Lossy re-encode</span>
              </div>
            </div>

            <div className="grid grid-cols-12 p-3.5 items-center">
              <div className="col-span-5 text-slate-300">Image Batch Limit</div>
              <div className="col-span-4 flex items-center gap-1.5 text-emerald-400 font-semibold">
                <Check className="w-4 h-4" />
                <span>Up to 500 Images</span>
              </div>
              <div className="col-span-3 flex items-center gap-1.5 text-amber-400">
                <span>Usually 20 - 30</span>
              </div>
            </div>

            <div className="grid grid-cols-12 p-3.5 items-center">
              <div className="col-span-5 text-slate-300">Data Privacy & Security</div>
              <div className="col-span-4 flex items-center gap-1.5 text-emerald-400 font-semibold">
                <Check className="w-4 h-4" />
                <span>100% In-Browser</span>
              </div>
              <div className="col-span-3 flex items-center gap-1.5 text-rose-400">
                <X className="w-4 h-4" />
                <span>Sent to Remote Servers</span>
              </div>
            </div>

            <div className="grid grid-cols-12 p-3.5 items-center">
              <div className="col-span-5 text-slate-300">Page Sizing & Margins</div>
              <div className="col-span-4 flex items-center gap-1.5 text-emerald-400 font-semibold">
                <Check className="w-4 h-4" />
                <span>Original Dimensions / A4 / Custom</span>
              </div>
              <div className="col-span-3 flex items-center gap-1.5 text-slate-400">
                <span>Fixed sizes only</span>
              </div>
            </div>
          </div>
        </div>

        {/* Honest Transparency Footnote */}
        <div className="mt-6 flex items-start gap-2.5 text-xs text-slate-400 bg-white/[0.03] p-3.5 rounded-xl border border-white/5">
          <HelpCircle className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
          <p>
            <strong className="text-slate-300">Technical Transparency Note:</strong> While JPEG and PNG data are embedded directly without recompression, certain web formats (e.g. WebP, AVIF, BMP) do not have native standard PDF container decoders in the PDF 1.7 specification. For these formats, our engine converts pixels onto a full-resolution canvas and exports lossless PNG bytes so you retain 100% pixel clarity without lossy compression.
          </p>
        </div>
      </div>
    </section>
  );
};
