# 📄 Image to PDF — Converter & Compressor

A sleek, client-side web utility that converts and compresses multiple images into a single downloadable PDF. Built with React, TypeScript, Vite, and Tailwind CSS v4 — runs entirely in the browser with zero server dependencies.

![Built with React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

---

## ✨ Features

- **Multi-Image Upload** — Drag & drop or browse to upload PNG, JPG, JPEG, and WebP files
- **Drag-and-Drop Reordering** — Rearrange page order by dragging thumbnails with visual feedback
- **Compression Control** — Adjustable quality slider (10%–100%) with real-time quality labels
- **Custom PDF Title** — Provide a custom title for the PDF metadata and downloaded filename
- **Page Format Options** — Auto (match image dimensions) or A4 with portrait/landscape orientation
- **Client-Side PDF Generation** — Powered by jsPDF and HTML5 Canvas; nothing leaves your device
- **Progress Indicator** — Live progress bar during PDF compilation
- **Responsive Design** — Fully responsive glassmorphism dark UI built with Tailwind CSS v4
- **Vercel-Ready** — Pure static build, deploys in seconds on Vercel's free Hobby tier

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later)
- npm (comes with Node.js)

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/image-to-pdf.git
cd image-to-pdf

# Install dependencies
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Production Build

```bash
npm run build
```

The optimized output will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

---

## 🏗️ Project Structure

```
image-to-pdf/
├── index.html                        # Entry HTML with SEO meta tags & fonts
├── vite.config.ts                    # Vite config with Tailwind CSS v4 plugin
├── package.json
├── tsconfig.json
├── public/
│   └── favicon.svg                   # Custom gradient SVG favicon
└── src/
    ├── main.tsx                      # React entry point
    ├── index.css                     # Tailwind @theme, glassmorphism, animations
    ├── App.tsx                       # Main layout (header, content, footer)
    ├── components/
    │   ├── ImageUploader.tsx          # Drag & drop upload zone
    │   ├── ThumbnailGrid.tsx          # Image grid with DnD reorder & remove
    │   └── CompressionSettings.tsx    # Quality slider, page format, orientation
    └── utils/
        └── pdfGenerator.ts           # Canvas compression + jsPDF assembly
```

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| [React 19](https://react.dev/) | UI framework |
| [TypeScript](https://www.typescriptlang.org/) | Type safety |
| [Vite 8](https://vite.dev/) | Build tool & dev server |
| [Tailwind CSS v4](https://tailwindcss.com/) | Utility-first styling |
| [jsPDF](https://github.com/parallax/jsPDF) | Client-side PDF generation |
| [Lucide React](https://lucide.dev/) | Icon library |

---

## 📦 Deployment on Vercel

This project is optimized for [Vercel's](https://vercel.com) free Hobby tier:

1. Push this repository to GitHub
2. Import the repo at [vercel.com/new](https://vercel.com/new)
3. Vercel auto-detects Vite — no configuration needed
4. Click **Deploy**

> Since the app is a pure static build with no API routes or server-side logic, it works perfectly within Vercel's free tier limits with zero cold starts.

---

## 🔒 Privacy

All image processing happens **entirely in the browser** using the HTML5 Canvas API. No images are uploaded to any server. Your files never leave your device.

---

## 👤 Author

**Kaushlendra Pathe**
📧 [work.kaushlendra@gmail.com](mailto:work.kaushlendra@gmail.com)

---

## 📝 License

This project is open source and available under the [MIT License](LICENSE).
