import { useState, useCallback } from 'react';
import { FileDown, Sparkles, Loader2, ExternalLink, Mail, User } from 'lucide-react';
import ImageUploader from './components/ImageUploader';
import ThumbnailGrid from './components/ThumbnailGrid';
import CompressionSettings from './components/CompressionSettings';
import { generatePdf, type PageFormat, type Orientation } from './utils/pdfGenerator';

export default function App() {
  const [files, setFiles] = useState<File[]>([]);
  const [title, setTitle] = useState('');
  const [quality, setQuality] = useState(0.8);
  const [pageFormat, setPageFormat] = useState<PageFormat>('auto');
  const [orientation, setOrientation] = useState<Orientation>('portrait');
  const [generating, setGenerating] = useState(false);
  const [progress, setProgress] = useState({ current: 0, total: 0 });

  /* ── File management ────────────────────────── */
  const handleFilesAdded = useCallback((newFiles: File[]) => {
    setFiles((prev) => [...prev, ...newFiles]);
  }, []);

  const handleRemove = useCallback((index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const handleReorder = useCallback((fromIndex: number, toIndex: number) => {
    setFiles((prev) => {
      const arr = [...prev];
      const [moved] = arr.splice(fromIndex, 1);
      arr.splice(toIndex, 0, moved);
      return arr;
    });
  }, []);

  const handleClearAll = useCallback(() => setFiles([]), []);

  /* ── PDF generation ─────────────────────────── */
  const handleGenerate = async () => {
    if (files.length === 0 || generating) return;
    setGenerating(true);
    setProgress({ current: 0, total: files.length });

    try {
      const blob = await generatePdf({
        images: files,
        quality,
        pageFormat,
        orientation,
        title: title.trim() || undefined,
        onProgress: (current, total) => setProgress({ current, total }),
      });

      // Trigger download
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      const sanitizedTitle = title.trim().replace(/[^a-zA-Z0-9_-]/g, '_') || `images-to-pdf-${Date.now()}`;
      a.download = `${sanitizedTitle}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('PDF generation failed:', err);
      alert('Something went wrong generating your PDF. Please try again.');
    } finally {
      setGenerating(false);
    }
  };

  const progressPercent =
    progress.total > 0 ? Math.round((progress.current / progress.total) * 100) : 0;

  return (
    <>
      {/* ═══════ HEADER ═══════════════════════════ */}
      <header className="sticky top-0 z-50 glass-card-strong border-b border-white/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          {/* Logo + title */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-lg shadow-brand-500/20">
              <FileDown className="w-5 h-5 text-white" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-base font-bold text-surface-50 leading-tight">Image to PDF</h1>
              <p className="text-[11px] text-surface-200/50 font-medium -mt-0.5">Converter & Compressor</p>
            </div>
          </div>

          {/* Contact info — center */}
          <div className="hidden md:flex items-center gap-4 text-xs text-surface-200/60">
            <div className="flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-brand-400" />
              <span className="font-medium text-surface-200/80">Kaushlendra Pathe</span>
            </div>
            <span className="text-surface-700">|</span>
            <a
              href="mailto:work.kaushlendra@gmail.com"
              className="flex items-center gap-1.5 hover:text-brand-400 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-brand-400" />
              <span>work.kaushlendra@gmail.com</span>
            </a>
          </div>

          {/* Branding button */}
          <a
            id="digital-heroes-btn"
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="
              shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-xl
              bg-gradient-to-r from-brand-600 to-brand-500
              text-white text-sm font-semibold
              shadow-lg shadow-brand-500/25
              hover:shadow-brand-500/40 hover:scale-[1.03]
              active:scale-[0.98]
              transition-all duration-200
            "
          >
            <Sparkles className="w-4 h-4" />
            <span className="hidden sm:inline">Built for Digital Heroes</span>
            <span className="sm:hidden">Digital Heroes</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-60" />
          </a>
        </div>

        {/* Mobile contact row */}
        <div className="md:hidden border-t border-white/5 px-4 py-2 flex items-center justify-center gap-4 text-[11px] text-surface-200/50">
          <div className="flex items-center gap-1">
            <User className="w-3 h-3 text-brand-400" />
            <span className="font-medium">Kaushlendra Pathe</span>
          </div>
          <span className="text-surface-700">|</span>
          <a
            href="mailto:work.kaushlendra@gmail.com"
            className="flex items-center gap-1 hover:text-brand-400 transition-colors"
          >
            <Mail className="w-3 h-3 text-brand-400" />
            <span>work.kaushlendra@gmail.com</span>
          </a>
        </div>
      </header>

      {/* ═══════ MAIN ═════════════════════════════ */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
        {/* Hero section */}
        <div className="text-center space-y-3 animate-fade-in-up">
          <h2 className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-brand-300 via-brand-400 to-accent bg-clip-text text-transparent">
            Convert & Compress Images to PDF
          </h2>
          <p className="text-surface-200/60 text-sm sm:text-base max-w-xl mx-auto">
            Upload your images, adjust compression, reorder pages, and download a single optimized PDF — 100% in your browser, nothing leaves your device.
          </p>
        </div>

        {/* Upload zone */}
        <ImageUploader onFilesAdded={handleFilesAdded} />

        {/* Thumbnails */}
        <ThumbnailGrid
          files={files}
          onRemove={handleRemove}
          onReorder={handleReorder}
          onClearAll={handleClearAll}
        />

        {/* Settings + Generate */}
        {files.length > 0 && (
          <div className="grid md:grid-cols-2 gap-6 animate-fade-in-up">
            {/* Left: settings */}
            <CompressionSettings
              title={title}
              onTitleChange={setTitle}
              quality={quality}
              onQualityChange={setQuality}
              pageFormat={pageFormat}
              onPageFormatChange={setPageFormat}
              orientation={orientation}
              onOrientationChange={setOrientation}
            />

            {/* Right: generate action */}
            <div className="glass-card-strong p-6 flex flex-col items-center justify-center gap-5">
              <div className="text-center space-y-1">
                <p className="text-2xl font-bold text-surface-50">
                  {files.length} page{files.length !== 1 ? 's' : ''}
                </p>
                <p className="text-sm text-surface-200/50">
                  Quality: {Math.round(quality * 100)}% • {pageFormat === 'auto' ? 'Auto sizing' : `A4 ${orientation}`}
                </p>
              </div>

              {/* Progress bar */}
              {generating && (
                <div className="w-full space-y-2 animate-fade-in-up">
                  <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full progress-bar rounded-full transition-all duration-300"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                  <p className="text-xs text-center text-surface-200/50">
                    Processing image {progress.current} of {progress.total}…
                  </p>
                </div>
              )}

              <button
                id="generate-pdf-btn"
                onClick={handleGenerate}
                disabled={generating || files.length === 0}
                className="
                  w-full sm:w-auto inline-flex items-center justify-center gap-2.5
                  px-8 py-3.5 rounded-2xl
                  bg-gradient-to-r from-brand-500 to-accent
                  text-white text-base font-bold
                  shadow-xl shadow-brand-500/20
                  hover:shadow-brand-500/40 hover:scale-[1.02]
                  active:scale-[0.98]
                  disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100
                  transition-all duration-200
                  cursor-pointer
                "
              >
                {generating ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Generating…
                  </>
                ) : (
                  <>
                    <FileDown className="w-5 h-5" />
                    Generate & Download PDF
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </main>

      {/* ═══════ FOOTER ═══════════════════════════ */}
      <footer className="border-t border-white/5 mt-auto">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex items-center justify-center text-sm text-surface-200/50">
          <p className="font-medium">
            © {new Date().getFullYear()} Image to PDF — Kaushlendra Pathe. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
