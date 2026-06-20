import { useCallback, useState, useRef } from 'react';
import { Upload, ImagePlus } from 'lucide-react';

const ACCEPTED_TYPES = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp'];

interface ImageUploaderProps {
  onFilesAdded: (files: File[]) => void;
}

export default function ImageUploader({ onFilesAdded }: ImageUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const filterValid = (files: FileList | File[]): File[] =>
    Array.from(files).filter((f) => ACCEPTED_TYPES.includes(f.type));

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const valid = filterValid(e.dataTransfer.files);
      if (valid.length) onFilesAdded(valid);
    },
    [onFilesAdded]
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files) {
        const valid = filterValid(e.target.files);
        if (valid.length) onFilesAdded(valid);
      }
      // reset so the same file can be re-selected
      e.target.value = '';
    },
    [onFilesAdded]
  );

  return (
    <div
      id="image-upload-zone"
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      onClick={() => inputRef.current?.click()}
      className={`
        relative cursor-pointer rounded-2xl border-2 border-dashed
        transition-all duration-300 ease-out
        ${
          isDragging
            ? 'border-brand-400 bg-brand-500/10 scale-[1.01]'
            : 'border-surface-700 hover:border-brand-500/50 hover:bg-white/[0.02]'
        }
        p-10 sm:p-14 text-center group
      `}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".png,.jpg,.jpeg,.webp"
        multiple
        className="hidden"
        onChange={handleChange}
        id="file-input"
      />

      <div className="flex flex-col items-center gap-4">
        <div
          className={`
            rounded-full p-4
            ${isDragging ? 'bg-brand-500/20' : 'bg-white/5 group-hover:bg-brand-500/10'}
            transition-colors duration-300
          `}
        >
          {isDragging ? (
            <Upload className="w-8 h-8 text-brand-400 animate-bounce" />
          ) : (
            <ImagePlus className="w-8 h-8 text-surface-200 group-hover:text-brand-400 transition-colors" />
          )}
        </div>

        <div>
          <p className="text-lg font-semibold text-surface-100">
            {isDragging ? 'Drop your images here' : 'Drag & drop images here'}
          </p>
          <p className="text-sm text-surface-200/60 mt-1">
            or <span className="text-brand-400 underline underline-offset-2">browse files</span> — PNG, JPG, JPEG, WebP
          </p>
        </div>
      </div>
    </div>
  );
}
