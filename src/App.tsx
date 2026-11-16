/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { UploadZone } from './components/UploadZone';
import { ImageGrid } from './components/ImageGrid';
import { SettingsPanel } from './components/SettingsPanel';
import { ConversionModal } from './components/ConversionModal';
import { ResultView } from './components/ResultView';
import { ImagePreviewModal } from './components/ImagePreviewModal';
import { HowItWorks } from './components/HowItWorks';
import { QualityGuarantee } from './components/QualityGuarantee';
import { Features } from './components/Features';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { ImageItem, PDFSettings, ConversionProgress, ConversionResult } from './types';
import { getImageDimensions, generateThumbnail } from './utils/fileUtils';
import { createSampleImageFiles } from './utils/sampleImages';
import { convertImagesToPdf } from './utils/pdfGenerator';

const MAX_IMAGES_LIMIT = 500;

export default function App() {
  const [items, setItems] = useState<ImageItem[]>([]);
  const [settings, setSettings] = useState<PDFSettings>({
    pageSize: 'original',
    customWidthMm: 210,
    customHeightMm: 297,
    orientation: 'auto',
    fitMode: 'fit',
    margin: 'none',
    qualityMode: 'original',
    compressionQuality: 0.8,
    filename: 'Images_to_PDF.pdf',
  });

  const [isConverting, setIsConverting] = useState(false);
  const [conversionProgress, setConversionProgress] = useState<ConversionProgress | null>(null);
  const [conversionResult, setConversionResult] = useState<ConversionResult | null>(null);
  const [inspectingItem, setInspectingItem] = useState<ImageItem | null>(null);
  const [isLoadingSamples, setIsLoadingSamples] = useState(false);
  const [conversionError, setConversionError] = useState<string | null>(null);

  const shouldCancelRef = useRef(false);
  const settingsSectionRef = useRef<HTMLDivElement>(null);

  // Clean up object URLs on unmount
  useEffect(() => {
    return () => {
      items.forEach((item) => {
        if (item.previewUrl && item.previewUrl.startsWith('blob:')) {
          URL.revokeObjectURL(item.previewUrl);
        }
      });
      if (conversionResult?.url && conversionResult.url.startsWith('blob:')) {
        URL.revokeObjectURL(conversionResult.url);
      }
    };
  }, []);

  // Add files to current batch
  const handleFilesSelected = async (newFiles: File[]) => {
    setConversionError(null);
    const availableSlots = Math.max(0, MAX_IMAGES_LIMIT - items.length);
    const filesToProcess = newFiles.slice(0, availableSlots);

    if (filesToProcess.length === 0) return;

    // Process lightweight items
    const newItems: ImageItem[] = [];

    for (let i = 0; i < filesToProcess.length; i++) {
      const file = filesToProcess[i];
      const id = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      const previewUrl = URL.createObjectURL(file);

      // Async dimension & fast thumbnail reading
      let dims = { width: 800, height: 600 };
      let thumbUrl = previewUrl;
      try {
        dims = await getImageDimensions(file);
        thumbUrl = await generateThumbnail(file, 260);
      } catch {
        // use fallback
      }

      newItems.push({
        id,
        file,
        name: file.name,
        size: file.size,
        type: file.type || 'image/jpeg',
        previewUrl,
        thumbnailUrl: thumbUrl,
        width: dims.width,
        height: dims.height,
        rotation: 0,
        order: items.length + i,
        status: 'idle',
      });
    }

    setItems((prev) => [...prev, ...newItems]);
  };

  // Load realistic sample demo images
  const handleLoadSamples = async () => {
    try {
      setIsLoadingSamples(true);
      setConversionError(null);
      const sampleFiles = await createSampleImageFiles(4);
      await handleFilesSelected(sampleFiles);
    } catch (err) {
      console.error('Error loading samples:', err);
    } finally {
      setIsLoadingSamples(false);
    }
  };

  // Remove single image
  const handleRemove = (id: string) => {
    setItems((prev) => {
      const target = prev.find((item) => item.id === id);
      if (target?.previewUrl?.startsWith('blob:')) {
        URL.revokeObjectURL(target.previewUrl);
      }
      return prev.filter((item) => item.id !== id);
    });
  };

  // Clear all images
  const handleClearAll = () => {
    items.forEach((item) => {
      if (item.previewUrl?.startsWith('blob:')) {
        URL.revokeObjectURL(item.previewUrl);
      }
    });
    setItems([]);
    setConversionResult(null);
    setConversionError(null);
  };

  // Rotate single image (CW or CCW)
  const handleRotate = (id: string, delta: number) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const newRot = (item.rotation + delta + 360) % 360;
          return { ...item, rotation: newRot };
        }
        return item;
      })
    );

    // Keep active inspector in sync
    if (inspectingItem && inspectingItem.id === id) {
      setInspectingItem((prev) =>
        prev ? { ...prev, rotation: (prev.rotation + delta + 360) % 360 } : null
      );
    }
  };

  // Rotate all images
  const handleRotateAll = (delta: number) => {
    setItems((prev) =>
      prev.map((item) => ({
        ...item,
        rotation: (item.rotation + delta + 360) % 360,
      }))
    );
  };

  // Reorder images
  const handleMove = (fromIndex: number, toIndex: number) => {
    if (toIndex < 0 || toIndex >= items.length) return;
    setItems((prev) => {
      const next = [...prev];
      const [moved] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, moved);
      return next.map((it, idx) => ({ ...it, order: idx }));
    });
  };

  // Sort by Name
  const handleSortByName = (asc: boolean) => {
    setItems((prev) => {
      const sorted = [...prev].sort((a, b) =>
        asc ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)
      );
      return sorted.map((it, idx) => ({ ...it, order: idx }));
    });
  };

  // Sort by File Size
  const handleSortBySize = (asc: boolean) => {
    setItems((prev) => {
      const sorted = [...prev].sort((a, b) => (asc ? a.size - b.size : b.size - a.size));
      return sorted.map((it, idx) => ({ ...it, order: idx }));
    });
  };

  // Reverse Sequence
  const handleReverseOrder = () => {
    setItems((prev) => {
      const reversed = [...prev].reverse();
      return reversed.map((it, idx) => ({ ...it, order: idx }));
    });
  };

  // Main Conversion Action
  const handleConvert = async () => {
    if (items.length === 0) return;

    setIsConverting(true);
    setConversionError(null);
    shouldCancelRef.current = false;

    try {
      const res = await convertImagesToPdf(
        items,
        settings,
        (prog) => setConversionProgress(prog),
        () => shouldCancelRef.current
      );
      setConversionResult(res);
      // Smooth scroll to results
      setTimeout(() => {
        window.scrollTo({ top: 300, behavior: 'smooth' });
      }, 100);
    } catch (err: any) {
      if (err.message !== 'Conversion cancelled by user') {
        console.error('PDF conversion failed:', err);
        setConversionError(err?.message || 'Failed to generate PDF. Please try again.');
      }
    } finally {
      setIsConverting(false);
      setConversionProgress(null);
    }
  };

  // Cancel conversion
  const handleCancelConvert = () => {
    shouldCancelRef.current = true;
    setIsConverting(false);
    setConversionProgress(null);
  };

  // Convert again / Modify settings
  const handleConvertAgain = () => {
    setConversionResult(null);
    settingsSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Smooth navigation jump
  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/60 font-['Plus_Jakarta_Sans',sans-serif] text-slate-800 flex flex-col selection:bg-blue-600 selection:text-white">
      {/* Sticky Header */}
      <Header
        imageCount={items.length}
        onReset={items.length > 0 ? handleClearAll : undefined}
        onNavigate={handleNavigate}
      />

      <main className="flex-1">
        {/* Hero Section */}
        <Hero />

        {/* Results Screen if converted */}
        {conversionResult ? (
          <ResultView
            result={conversionResult}
            sourceImages={items}
            onConvertAgain={handleConvertAgain}
            onNewBatch={handleClearAll}
          />
        ) : (
          <>
            {/* Upload Zone */}
            <UploadZone
              currentCount={items.length}
              maxLimit={MAX_IMAGES_LIMIT}
              onFilesSelected={handleFilesSelected}
              onLoadSamples={handleLoadSamples}
              isLoadingSamples={isLoadingSamples}
            />

            {/* Error Message if conversion crashed */}
            {conversionError && (
              <div className="max-w-4xl mx-auto px-4 mb-6">
                <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-sm flex items-center justify-between">
                  <span><strong>Conversion Error:</strong> {conversionError}</span>
                  <button
                    onClick={() => setConversionError(null)}
                    className="font-bold text-xs uppercase px-2 py-1 hover:bg-red-100 rounded"
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            )}

            {/* Image Arrangement & Management Grid */}
            {items.length > 0 && (
              <>
                <ImageGrid
                  items={items}
                  onRemove={handleRemove}
                  onClearAll={handleClearAll}
                  onRotate={handleRotate}
                  onRotateAll={handleRotateAll}
                  onMove={handleMove}
                  onSortByName={handleSortByName}
                  onSortBySize={handleSortBySize}
                  onReverseOrder={handleReverseOrder}
                  onPreview={(item) => setInspectingItem(item)}
                  onAddMore={() => {
                    const el = document.querySelector('input[type="file"]') as HTMLInputElement;
                    el?.click();
                  }}
                  maxLimit={MAX_IMAGES_LIMIT}
                />

                {/* PDF Layout & Quality Settings */}
                <div ref={settingsSectionRef}>
                  <SettingsPanel
                    settings={settings}
                    onChange={setSettings}
                    onConvert={handleConvert}
                    isConverting={isConverting}
                    imageCount={items.length}
                  />
                </div>
              </>
            )}
          </>
        )}

        {/* How It Works Section */}
        <HowItWorks />

        {/* Quality Guarantee Technical Architecture */}
        <QualityGuarantee />

        {/* Key Features */}
        <Features />

        {/* FAQ Section */}
        <FaqSection />
      </main>

      {/* Conversion Progress Modal */}
      {isConverting && conversionProgress && (
        <ConversionModal
          progress={conversionProgress}
          onCancel={handleCancelConvert}
        />
      )}

      {/* Single Image Full-Res Inspector Modal */}
      {inspectingItem && (
        <ImagePreviewModal
          item={inspectingItem}
          onClose={() => setInspectingItem(null)}
          onRotate={handleRotate}
          onRemove={handleRemove}
        />
      )}

      {/* Footer */}
      <Footer />
    </div>
  );
}
