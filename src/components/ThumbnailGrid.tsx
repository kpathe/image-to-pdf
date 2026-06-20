import { useMemo, useState, useRef } from 'react';
import { X, GripVertical } from 'lucide-react';

interface ThumbnailGridProps {
  files: File[];
  onRemove: (index: number) => void;
  onReorder: (fromIndex: number, toIndex: number) => void;
  onClearAll: () => void;
}

export default function ThumbnailGrid({ files, onRemove, onReorder, onClearAll }: ThumbnailGridProps) {
  const previews = useMemo(
    () => files.map((f) => ({ url: URL.createObjectURL(f), name: f.name })),
    [files]
  );

  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [overIndex, setOverIndex] = useState<number | null>(null);
  const dragNodeRef = useRef<HTMLDivElement | null>(null);

  if (files.length === 0) return null;

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, idx: number) => {
    setDragIndex(idx);
    dragNodeRef.current = e.currentTarget as HTMLDivElement;
    // Make the drag ghost semi-transparent
    e.dataTransfer.effectAllowed = 'move';
    // Delay to allow the browser to capture the ghost image before we style it
    requestAnimationFrame(() => {
      if (dragNodeRef.current) {
        dragNodeRef.current.style.opacity = '0.4';
      }
    });
  };

  const handleDragEnd = () => {
    if (dragNodeRef.current) {
      dragNodeRef.current.style.opacity = '1';
    }
    setDragIndex(null);
    setOverIndex(null);
    dragNodeRef.current = null;
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>, idx: number) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (dragIndex === null || idx === dragIndex) return;
    setOverIndex(idx);
  };

  const handleDragLeave = () => {
    setOverIndex(null);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>, idx: number) => {
    e.preventDefault();
    if (dragIndex !== null && dragIndex !== idx) {
      onReorder(dragIndex, idx);
    }
    setDragIndex(null);
    setOverIndex(null);
    if (dragNodeRef.current) {
      dragNodeRef.current.style.opacity = '1';
    }
    dragNodeRef.current = null;
  };

  return (
    <div className="animate-fade-in-up">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm font-medium text-surface-200">
          <span className="text-brand-400 font-bold">{files.length}</span>{' '}
          image{files.length !== 1 ? 's' : ''} selected
          {files.length > 1 && (
            <span className="text-surface-200/40 ml-2">— drag to reorder</span>
          )}
        </p>
        <button
          onClick={onClearAll}
          id="clear-all-btn"
          className="text-xs font-medium px-3 py-1.5 rounded-lg bg-red-500/10 text-red-400
                     hover:bg-red-500/20 transition-colors duration-200 cursor-pointer"
        >
          Clear All
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {previews.map((preview, idx) => {
          const isDragging = dragIndex === idx;
          const isOver = overIndex === idx && dragIndex !== idx;

          return (
            <div
              key={`${preview.name}-${idx}`}
              draggable
              onDragStart={(e) => handleDragStart(e, idx)}
              onDragEnd={handleDragEnd}
              onDragOver={(e) => handleDragOver(e, idx)}
              onDragLeave={handleDragLeave}
              onDrop={(e) => handleDrop(e, idx)}
              className={`
                relative group glass-card overflow-hidden animate-fade-in-up
                transition-all duration-200 cursor-grab active:cursor-grabbing
                ${isDragging ? 'ring-2 ring-brand-500/50 scale-[0.97]' : ''}
                ${isOver ? 'ring-2 ring-brand-400 scale-[1.03] shadow-lg shadow-brand-500/20' : ''}
              `}
              style={{ animationDelay: `${idx * 50}ms` }}
            >
              {/* Image */}
              <div className="aspect-square relative">
                <img
                  src={preview.url}
                  alt={preview.name}
                  className="w-full h-full object-cover rounded-t-2xl pointer-events-none select-none"
                  loading="lazy"
                />

                {/* Hover overlay — remove button */}
                <div
                  className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100
                              transition-opacity duration-200 flex items-start justify-end p-2 rounded-t-2xl"
                >
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemove(idx);
                    }}
                    className="p-1.5 rounded-full bg-red-500/90 hover:bg-red-500 transition-colors cursor-pointer
                               shadow-lg"
                    aria-label={`Remove ${preview.name}`}
                  >
                    <X className="w-3.5 h-3.5 text-white" />
                  </button>
                </div>

                {/* Page number badge */}
                <div className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-sm
                                text-[10px] font-bold text-white/80 tabular-nums">
                  {idx + 1}
                </div>

                {/* Drop indicator overlay */}
                {isOver && (
                  <div className="absolute inset-0 bg-brand-500/10 border-2 border-dashed border-brand-400 rounded-t-2xl
                                  flex items-center justify-center">
                    <span className="text-xs font-bold text-brand-300 bg-black/50 px-3 py-1 rounded-full">
                      Drop here
                    </span>
                  </div>
                )}
              </div>

              {/* Bottom bar — filename + grip handle */}
              <div className="flex items-center gap-1.5 px-2.5 py-2 bg-white/[0.03] border-t border-white/5">
                <GripVertical className="w-3.5 h-3.5 text-surface-200/30 shrink-0" />
                <p className="text-[10px] text-surface-200/50 truncate flex-1">{preview.name}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
