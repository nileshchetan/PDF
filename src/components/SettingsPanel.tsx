import React from 'react';
import {
  Settings,
  Sparkles,
  FileText,
  Sliders,
  Maximize2,
  FileCheck,
  ArrowRight,
  ShieldCheck,
  Check,
  Info,
} from 'lucide-react';
import { PDFSettings, PageSizeOption, PageOrientation, ImageFitMode, MarginOption, QualityMode } from '../types';

interface SettingsPanelProps {
  settings: PDFSettings;
  onChange: (newSettings: PDFSettings) => void;
  onConvert: () => void;
  isConverting: boolean;
  imageCount: number;
}

export const SettingsPanel: React.FC<SettingsPanelProps> = ({
  settings,
  onChange,
  onConvert,
  isConverting,
  imageCount,
}) => {
  const updateField = <K extends keyof PDFSettings>(field: K, value: PDFSettings[K]) => {
    onChange({
      ...settings,
      [field]: value,
    });
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 mb-10">
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
        {/* Header */}
        <div className="flex items-center justify-between pb-6 border-b border-slate-100 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-50 border border-purple-100 flex items-center justify-center text-purple-600">
              <Settings className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-lg sm:text-xl">
                PDF Layout & Quality Settings
              </h3>
              <p className="text-xs sm:text-sm text-slate-500">
                Configure page sizing, margins, and original image preservation
              </p>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-200">
            <ShieldCheck className="w-4 h-4" />
            <span>Lossless Engine Active</span>
          </div>
        </div>

        {/* Settings Grid */}
        <div className="space-y-6">
          {/* Quality Mode Section (CRITICAL) */}
          <div className="bg-gradient-to-br from-blue-50/70 via-indigo-50/40 to-purple-50/50 rounded-2xl p-4 sm:p-5 border border-blue-200/80">
            <div className="flex items-start justify-between gap-4 mb-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-900 text-sm sm:text-base">
                    Image Quality Preservation
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-blue-600 text-white text-[11px] font-bold">
                    CRITICAL
                  </span>
                </div>
                <p className="text-xs text-slate-600 mt-1">
                  Controls how image binary bytes are transferred into the PDF document stream.
                </p>
              </div>
            </div>

            {/* Quality Options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
              <button
                type="button"
                onClick={() => updateField('qualityMode', 'original')}
                className={`flex items-start gap-3 p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                  settings.qualityMode === 'original'
                    ? 'bg-white border-blue-600 ring-2 ring-blue-500/20 shadow-sm'
                    : 'bg-white/60 border-slate-200 hover:bg-white'
                }`}
              >
                <div className={`w-5 h-5 rounded-full border flex items-center justify-center mt-0.5 shrink-0 ${
                  settings.qualityMode === 'original'
                    ? 'border-blue-600 bg-blue-600 text-white'
                    : 'border-slate-300'
                }`}>
                  {settings.qualityMode === 'original' && <Check className="w-3 h-3 stroke-[3]" />}
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-xs sm:text-sm text-slate-900">
                      Original Quality (Recommended)
                    </span>
                    <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                  </div>
                  <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed">
                    Embeds original JPEG data directly via DCTDecode and PNG losslessly via FlateDecode. Zero recompression, exact 100% pixel fidelity.
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => updateField('qualityMode', 'compressed')}
                className={`flex items-start gap-3 p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                  settings.qualityMode === 'compressed'
                    ? 'bg-white border-blue-600 ring-2 ring-blue-500/20 shadow-sm'
                    : 'bg-white/60 border-slate-200 hover:bg-white'
                }`}
              >
                <div className={`w-5 h-5 rounded-full border flex items-center justify-center mt-0.5 shrink-0 ${
                  settings.qualityMode === 'compressed'
                    ? 'border-blue-600 bg-blue-600 text-white'
                    : 'border-slate-300'
                }`}>
                  {settings.qualityMode === 'compressed' && <Check className="w-3 h-3 stroke-[3]" />}
                </div>
                <div>
                  <span className="font-bold text-xs sm:text-sm text-slate-900">
                    Compressed (Smaller File Size)
                  </span>
                  <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed">
                    Slightly optimizes JPEG compression to reduce PDF file size for emailing or web upload.
                  </p>
                </div>
              </button>
            </div>

            {/* If compressed mode is selected, show quality slider */}
            {settings.qualityMode === 'compressed' && (
              <div className="mt-3 p-3 bg-white rounded-xl border border-slate-200 flex items-center gap-4">
                <div className="flex-1">
                  <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                    <span>Compression Quality</span>
                    <span>{Math.round(settings.compressionQuality * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min="0.4"
                    max="0.95"
                    step="0.05"
                    value={settings.compressionQuality}
                    onChange={(e) => updateField('compressionQuality', parseFloat(e.target.value))}
                    className="w-full accent-blue-600 cursor-pointer"
                  />
                </div>
              </div>
            )}

            {/* Note banner */}
            <div className="flex items-center gap-2 text-[11px] text-slate-600 mt-2">
              <Info className="w-3.5 h-3.5 text-blue-500 shrink-0" />
              <span>
                Note: PDF rendering and color profiles can differ by viewer. Formats without direct PDF native streams (WebP/BMP) are converted to lossless PNG.
              </span>
            </div>
          </div>

          {/* Page Sizing & Orientation */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Page Size */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Page Size
              </label>
              <select
                value={settings.pageSize}
                onChange={(e) => updateField('pageSize', e.target.value as PageSizeOption)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-white focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-sm font-medium text-slate-800 transition-colors cursor-pointer"
              >
                <option value="original">Original Image Dimensions (1 Page = 1 Image, 0 Margins)</option>
                <option value="a4">A4 (210 × 297 mm • Standard Document)</option>
                <option value="a3">A3 (297 × 420 mm • Poster / High Detail)</option>
                <option value="letter">US Letter (8.5 × 11 in • US Standard)</option>
                <option value="legal">US Legal (8.5 × 14 in)</option>
                <option value="custom">Custom Dimensions (Specify in mm)</option>
              </select>
            </div>

            {/* Orientation */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Page Orientation
              </label>
              <select
                disabled={settings.pageSize === 'original'}
                value={settings.orientation}
                onChange={(e) => updateField('orientation', e.target.value as PageOrientation)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-white focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-sm font-medium text-slate-800 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <option value="auto">Auto (Matches Each Image's Aspect Ratio)</option>
                <option value="portrait">Portrait (Vertical)</option>
                <option value="landscape">Landscape (Horizontal)</option>
              </select>
            </div>
          </div>

          {/* Custom Size Inputs if selected */}
          {settings.pageSize === 'custom' && (
            <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Custom Width (mm)
                </label>
                <input
                  type="number"
                  min="50"
                  max="1200"
                  value={settings.customWidthMm}
                  onChange={(e) => updateField('customWidthMm', Math.max(10, parseInt(e.target.value) || 210))}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Custom Height (mm)
                </label>
                <input
                  type="number"
                  min="50"
                  max="1200"
                  value={settings.customHeightMm}
                  onChange={(e) => updateField('customHeightMm', Math.max(10, parseInt(e.target.value) || 297))}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm"
                />
              </div>
            </div>
          )}

          {/* Fit Mode & Margins */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Image Fit Mode */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Image Placement & Fit
              </label>
              <select
                disabled={settings.pageSize === 'original'}
                value={settings.fitMode}
                onChange={(e) => updateField('fitMode', e.target.value as ImageFitMode)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-white focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-sm font-medium text-slate-800 transition-colors cursor-pointer disabled:opacity-50"
              >
                <option value="fit">Fit Image to Page (Preserve Aspect Ratio, No Crop)</option>
                <option value="original">Original Image Dimensions (1:1 Native Resolution)</option>
                <option value="fill">Fill Entire Page (Crop Bleed to Edge)</option>
              </select>
            </div>

            {/* Margins */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Page Margins
              </label>
              <select
                disabled={settings.pageSize === 'original'}
                value={settings.margin}
                onChange={(e) => updateField('margin', e.target.value as MarginOption)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-white focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-sm font-medium text-slate-800 transition-colors cursor-pointer disabled:opacity-50"
              >
                <option value="none">None (0 pt • Edge-to-Edge)</option>
                <option value="small">Small Margin (20 pt / ~7 mm)</option>
                <option value="medium">Medium Margin (36 pt / ~12.7 mm)</option>
                <option value="large">Large Margin (54 pt / ~19 mm)</option>
              </select>
            </div>
          </div>

          {/* Output Filename */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Output PDF Filename
            </label>
            <div className="relative">
              <input
                type="text"
                value={settings.filename}
                onChange={(e) => updateField('filename', e.target.value)}
                placeholder="Images_to_PDF.pdf"
                className="w-full px-3.5 py-2.5 pr-14 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-white focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-sm font-medium text-slate-800 transition-colors"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
                .pdf
              </span>
            </div>
          </div>
        </div>

        {/* Large Prominent Convert Button */}
        <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-slate-500 text-center sm:text-left">
            <span className="font-semibold text-slate-700">{imageCount} images</span> will be merged in current order into 1 PDF.
          </div>

          <button
            type="button"
            onClick={onConvert}
            disabled={isConverting || imageCount === 0}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-700 hover:via-indigo-700 hover:to-purple-700 text-white font-bold text-base sm:text-lg shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40 transform active:scale-[0.99] transition-all flex items-center justify-center gap-3 cursor-pointer disabled:opacity-50 disabled:pointer-events-none"
          >
            <span>Convert Images to PDF</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
