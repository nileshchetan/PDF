import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FaqItem[] = [
    {
      question: 'How does the "Original Quality" guarantee work?',
      answer:
        'Standard PDF converters decode your images and re-compress them into lossy JPEG files at low bitrates. Our converter bypasses re-encoding: for JPEG files, it writes the original DCT compressed byte stream directly into the PDF. For PNG files, it embeds the Flate-compressed byte stream losslessly. This ensures 100% byte fidelity without visual degradation.',
    },
    {
      question: 'Can I really upload up to 500 images at once?',
      answer:
        'Yes! The application is architected with client-side memory safety. High-resolution images are kept as native File handles, with lightweight downsampled previews rendered in the UI. During conversion, images are processed sequentially in micro-task chunks, preventing browser freezes even on large batches.',
    },
    {
      question: 'Are my photos or documents uploaded to any server?',
      answer:
        'No. Never. The entire conversion process occurs 100% locally in your browser using client-side JavaScript (pdf-lib) and Canvas APIs. Your files are not transmitted across the internet or stored on any server.',
    },
    {
      question: 'Which image formats are supported?',
      answer:
        'We support all modern web image formats including JPG, JPEG, PNG, WEBP, BMP, GIF, SVG, and AVIF. Formats with native PDF support (JPEG and PNG) are embedded directly; others are rendered onto full-resolution canvas and embedded losslessly.',
    },
    {
      question: 'How do I rearrange or rotate pages before converting?',
      answer:
        'You can drag and drop cards to reorder them, use the Move Up / Move Down arrow buttons, or sort the entire batch alphabetically by name or file size. Each image card also includes 90° clockwise and counter-clockwise rotation buttons.',
    },
    {
      question: 'Can I set custom page sizes or A4 paper format?',
      answer:
        'Yes. In the PDF Settings panel, choose between "Original Image Dimensions" (where each PDF page perfectly matches the exact pixel dimensions of the image), standard paper formats (A4, A3, US Letter, US Legal), or specify custom dimensions in millimeters.',
    },
  ];

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-12 sm:py-16 max-w-4xl mx-auto px-4">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-xs font-bold text-blue-600 uppercase tracking-widest bg-blue-50 border border-blue-200/60 px-3 py-1 rounded-full">
          Frequently Asked Questions
        </span>
        <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mt-3 tracking-tight">
          Got Questions? We’ve Got Answers
        </h2>
        <p className="text-sm sm:text-base text-slate-500 mt-2">
          Everything you need to know about image quality, limits, and browser privacy.
        </p>
      </div>

      <div className="space-y-3">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden transition-all shadow-xs"
            >
              <button
                type="button"
                onClick={() => toggle(idx)}
                className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-slate-800 hover:text-blue-600 cursor-pointer"
                aria-expanded={isOpen}
              >
                <span className="flex items-center gap-2.5">
                  <HelpCircle className="w-4 h-4 text-blue-500 shrink-0" />
                  <span>{faq.question}</span>
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-slate-400 transition-transform duration-200 shrink-0 ${
                    isOpen ? 'rotate-180 text-blue-600' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-5 sm:px-6 pb-5 sm:pb-6 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
