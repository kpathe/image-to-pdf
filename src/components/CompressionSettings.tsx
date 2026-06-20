import type { PageFormat, Orientation } from '../utils/pdfGenerator';
import { Settings2 } from 'lucide-react';

interface CompressionSettingsProps {
  quality: number;
  onQualityChange: (val: number) => void;
  pageFormat: PageFormat;
  onPageFormatChange: (fmt: PageFormat) => void;
  orientation: Orientation;
  onOrientationChange: (o: Orientation) => void;
}

function qualityLabel(q: number): { text: string; color: string } {
  if (q >= 0.9) return { text: 'Maximum Quality', color: 'text-green-400' };
  if (q >= 0.7) return { text: 'High Quality', color: 'text-emerald-400' };
  if (q >= 0.5) return { text: 'Balanced', color: 'text-yellow-400' };
  if (q >= 0.3) return { text: 'Compressed', color: 'text-orange-400' };
  return { text: 'Heavy Compression', color: 'text-red-400' };
}

export default function CompressionSettings({
  quality,
  onQualityChange,
  pageFormat,
  onPageFormatChange,
  orientation,
  onOrientationChange,
}: CompressionSettingsProps) {
  const label = qualityLabel(quality);

  return (
    <div className="glass-card-strong p-6 space-y-6 animate-fade-in-up">
      {/* Section title */}
      <div className="flex items-center gap-2 text-surface-100">
        <Settings2 className="w-5 h-5 text-brand-400" />
        <h2 className="text-lg font-semibold">Output Settings</h2>
      </div>

      {/* ── Compression Slider ────────────── */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label htmlFor="compression-slider" className="text-sm font-medium text-surface-200">
            Compression Quality
          </label>
          <div className="flex items-center gap-2">
            <span className={`text-sm font-bold ${label.color}`}>{label.text}</span>
            <span className="text-xs font-mono bg-white/10 px-2 py-0.5 rounded-md text-brand-300">
              {Math.round(quality * 100)}%
            </span>
          </div>
        </div>

        <input
          id="compression-slider"
          type="range"
          min={10}
          max={100}
          step={1}
          value={Math.round(quality * 100)}
          onChange={(e) => onQualityChange(Number(e.target.value) / 100)}
          className="w-full"
        />

        <div className="flex justify-between text-[10px] text-surface-200/40 font-medium">
          <span>10% — Smallest file</span>
          <span>100% — Best quality</span>
        </div>
      </div>

      {/* ── Page Format ───────────────────── */}
      <div className="space-y-3">
        <label className="text-sm font-medium text-surface-200">Page Format</label>
        <div className="flex gap-2">
          {(['auto', 'a4'] as PageFormat[]).map((fmt) => (
            <button
              key={fmt}
              onClick={() => onPageFormatChange(fmt)}
              className={`
                flex-1 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer
                ${
                  pageFormat === fmt
                    ? 'bg-brand-500/20 text-brand-300 ring-1 ring-brand-500/40'
                    : 'bg-white/5 text-surface-200/60 hover:bg-white/10 hover:text-surface-100'
                }
              `}
            >
              {fmt === 'auto' ? 'Auto (Image Size)' : 'A4 Standard'}
            </button>
          ))}
        </div>
      </div>

      {/* ── Orientation (A4 only) ─────────── */}
      {pageFormat === 'a4' && (
        <div className="space-y-3 animate-fade-in-up">
          <label className="text-sm font-medium text-surface-200">Orientation</label>
          <div className="flex gap-2">
            {(['portrait', 'landscape'] as Orientation[]).map((o) => (
              <button
                key={o}
                onClick={() => onOrientationChange(o)}
                className={`
                  flex-1 py-2.5 rounded-xl text-sm font-medium capitalize transition-all duration-200 cursor-pointer
                  ${
                    orientation === o
                      ? 'bg-brand-500/20 text-brand-300 ring-1 ring-brand-500/40'
                      : 'bg-white/5 text-surface-200/60 hover:bg-white/10 hover:text-surface-100'
                  }
                `}
              >
                {o}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
