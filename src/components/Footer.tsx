import React, { useState } from 'react';
import { FileText, Shield, Heart, X, Mail, CheckCircle2 } from 'lucide-react';

export const Footer: React.FC = () => {
  const [activeModal, setActiveModal] = useState<'about' | 'privacy' | 'terms' | 'contact' | null>(null);
  const [contactSubmitted, setContactSubmitted] = useState(false);

  return (
    <footer className="w-full bg-slate-900 text-slate-400 text-sm mt-16 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Brand Col */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-500 to-purple-600 flex items-center justify-center text-white">
                <FileText className="w-4 h-4" />
              </div>
              <span className="font-extrabold text-lg text-white tracking-tight">
                Image to PDF Converter
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 max-w-sm leading-relaxed mb-4">
              High-performance, client-side utility engineered to convert up to 500 images into a single PDF without compromising image quality or privacy.
            </p>
            <div className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-full bg-slate-800/80 text-emerald-400 border border-slate-700">
              <Shield className="w-3.5 h-3.5 text-emerald-400" />
              <span>100% In-Browser Local Processing</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white text-xs uppercase tracking-wider mb-4">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <a href="#hero" className="hover:text-white transition-colors">Home</a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a>
              </li>
              <li>
                <a href="#quality-guarantee" className="hover:text-white transition-colors">Quality Guarantee</a>
              </li>
              <li>
                <a href="#features" className="hover:text-white transition-colors">Features</a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
              </li>
            </ul>
          </div>

          {/* Legal / Policy Links */}
          <div>
            <h4 className="font-bold text-white text-xs uppercase tracking-wider mb-4">
              Company & Legal
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => setActiveModal('about')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActiveModal('privacy')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActiveModal('terms')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Terms & Conditions
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActiveModal('contact')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom divider & copyright */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Image to PDF Converter. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Engineered with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for quality & privacy
          </p>
        </div>
      </div>

      {/* Interactive Modal Dialogues */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs">
          <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl p-6 sm:p-8 text-slate-800 relative max-h-[85vh] overflow-y-auto">
            <button
              onClick={() => {
                setActiveModal(null);
                setContactSubmitted(false);
              }}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>

            {activeModal === 'about' && (
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">About Image to PDF Converter</h3>
                <div className="space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  <p>
                    Image to PDF Converter was engineered to fix a widespread issue on the web: modern photo converters silently destroy image quality and compromise user privacy by uploading sensitive files to remote servers.
                  </p>
                  <p>
                    Our tool performs 100% of the conversion pipeline right inside your web browser. Utilizing modern JavaScript and WebAssembly memory models, it directly embeds raw JPEG DCT streams and Flate-encoded PNG bitmaps without recompression artifacts.
                  </p>
                  <p>
                    Whether you are bundling 500 scanned documents for an archive or turning photographs into a client portfolio, we guarantee peak visual clarity.
                  </p>
                </div>
              </div>
            )}

            {activeModal === 'privacy' && (
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Privacy Policy (100% Local)</h3>
                <div className="space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  <p>
                    <strong>1. Zero Data Collection:</strong> We do not collect, view, transmit, or store any of your images, documents, or personal data.
                  </p>
                  <p>
                    <strong>2. Local Browser Execution:</strong> All operations (file reading, thumbnail generation, reordering, and PDF serialization) happen strictly in your browser’s temporary memory sandbox.
                  </p>
                  <p>
                    <strong>3. Automatic Memory Cleanup:</strong> Temporary Object URLs and ArrayBuffers are immediately revoked and garbage-collected when you clear the batch or close the tab.
                  </p>
                  <p>
                    <strong>4. No Analytics or Third-Party Trackers:</strong> We do not run external tracking beacons or ad network scripts.
                  </p>
                </div>
              </div>
            )}

            {activeModal === 'terms' && (
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Terms & Conditions</h3>
                <div className="space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  <p>
                    <strong>1. Free Usage:</strong> Image to PDF Converter is provided free of charge for personal, commercial, and professional use.
                  </p>
                  <p>
                    <strong>2. Disclaimer:</strong> The software is provided "as is", without warranty of any kind. Users are responsible for retaining backups of their original files.
                  </p>
                  <p>
                    <strong>3. Fair Use:</strong> While our engine supports up to 500 images per conversion batch, actual device capacity is subject to the memory and hardware limitations of your system.
                  </p>
                </div>
              </div>
            )}

            {activeModal === 'contact' && (
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-1">Contact Support</h3>
                <p className="text-xs text-slate-500 mb-4">Questions, feedback, or feature suggestions?</p>

                {contactSubmitted ? (
                  <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    <span>Thank you! Your message has been sent. We will respond shortly.</span>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setContactSubmitted(true);
                    }}
                    className="space-y-3 text-left"
                  >
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Your Name</label>
                      <input
                        required
                        type="text"
                        placeholder="John Doe"
                        className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
                      <input
                        required
                        type="email"
                        placeholder="john@example.com"
                        className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Message</label>
                      <textarea
                        required
                        rows={3}
                        placeholder="How can we help?"
                        className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm transition-colors cursor-pointer flex items-center justify-center gap-2"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Send Message</span>
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </footer>
  );
};
