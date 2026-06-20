import jsPDF from 'jspdf';

export type PageFormat = 'auto' | 'a4';
export type Orientation = 'portrait' | 'landscape';

export interface PdfOptions {
  images: File[];
  quality: number;       // 0.1 – 1.0
  pageFormat: PageFormat;
  orientation: Orientation;
  title?: string;
  onProgress?: (current: number, total: number) => void;
}


/**
 * Load a File as an HTMLImageElement.
 */
function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error(`Failed to load image: ${file.name}`));
    };
    img.src = url;
  });
}

/**
 * Compress an image via canvas and return a JPEG data URL.
 */
function compressImage(
  img: HTMLImageElement,
  quality: number,
  maxWidth = 4096,
  maxHeight = 4096
): { dataUrl: string; width: number; height: number } {
  let { naturalWidth: w, naturalHeight: h } = img;

  // Scale down if image is very large
  const scale = Math.min(1, maxWidth / w, maxHeight / h);
  w = Math.round(w * scale);
  h = Math.round(h * scale);

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;

  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, w, h);
  ctx.drawImage(img, 0, 0, w, h);

  const dataUrl = canvas.toDataURL('image/jpeg', quality);
  return { dataUrl, width: w, height: h };
}

// A4 dimensions in mm
const A4_WIDTH_MM = 210;
const A4_HEIGHT_MM = 297;

/**
 * Generate a PDF from the given images entirely client-side.
 */
export async function generatePdf(options: PdfOptions): Promise<Blob> {
  const { images, quality, pageFormat, orientation, title, onProgress } = options;

  // We'll build the PDF page by page
  let pdf: jsPDF | null = null;


  for (let i = 0; i < images.length; i++) {
    onProgress?.(i, images.length);
    const img = await loadImage(images[i]);
    const compressed = compressImage(img, quality);

    // Convert pixel dimensions to mm (assuming 96 DPI)
    const DPI = 96;
    const imgWidthMm = (compressed.width / DPI) * 25.4;
    const imgHeightMm = (compressed.height / DPI) * 25.4;

    if (pageFormat === 'auto') {
      // Each page matches the image's aspect ratio
      if (i === 0) {
        pdf = new jsPDF({
          orientation: imgWidthMm > imgHeightMm ? 'landscape' : 'portrait',
          unit: 'mm',
          format: [imgWidthMm, imgHeightMm],
        });
      } else {
        pdf!.addPage([imgWidthMm, imgHeightMm], imgWidthMm > imgHeightMm ? 'landscape' : 'portrait');
      }
      pdf!.addImage(compressed.dataUrl, 'JPEG', 0, 0, imgWidthMm, imgHeightMm);
    } else {
      // A4 page with the image fitted within with padding
      const pageW = orientation === 'landscape' ? A4_HEIGHT_MM : A4_WIDTH_MM;
      const pageH = orientation === 'landscape' ? A4_WIDTH_MM : A4_HEIGHT_MM;
      const padding = 10; // mm

      const availW = pageW - padding * 2;
      const availH = pageH - padding * 2;

      const scale = Math.min(availW / imgWidthMm, availH / imgHeightMm, 1);
      const finalW = imgWidthMm * scale;
      const finalH = imgHeightMm * scale;

      const offsetX = (pageW - finalW) / 2;
      const offsetY = (pageH - finalH) / 2;

      if (i === 0) {
        pdf = new jsPDF({ orientation, unit: 'mm', format: 'a4' });
      } else {
        pdf!.addPage('a4', orientation);
      }
      pdf!.addImage(compressed.dataUrl, 'JPEG', offsetX, offsetY, finalW, finalH);
    }
  }

  onProgress?.(images.length, images.length);

  if (pdf && title) {
    pdf.setProperties({ title });
  }

  return pdf!.output('blob');
}
