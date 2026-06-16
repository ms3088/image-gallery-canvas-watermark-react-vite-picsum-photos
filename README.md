# Image Gallery + Canvas Watermark + Web Worker

## Overview

This project is a high-performance image gallery built using a free image API. It demonstrates image virtualization, image watermarking using the Canvas API, and background image processing using Web Workers to ensure a smooth user experience even when handling large numbers of images.

The application loads and displays 100+ images, supports image preview, image selection, bulk downloads, and applies a custom watermark before downloading images.

---

## Features

### 1. Image Gallery
- Fetches and displays **100+ images** from a free image API (e.g., Picsum Photos).
- Responsive grid layout.
- Lazy loading for improved performance.

### 2. Virtualized Scrolling
- Only renders images currently visible in the viewport.
- Prevents UI lag and excessive DOM rendering.
- Smooth scrolling experience with large datasets.

### 3. Full-Screen Image Preview
- Click any image to open it in full-screen mode.
- Click outside the preview or use the close button to exit.

### 4. Watermarked Download
- Each image includes a **Download** button.
- Before downloading:
  - The image is drawn onto a Canvas.
  - A watermark text **"Celebrate"** is added.
  - The modified image is downloaded.

### 5. Web Worker Processing
- Watermark generation is handled inside a **Web Worker**.
- Keeps the main UI thread responsive.
- Prevents freezing during image processing operations.

### 6. Multi-Select & Bulk Download
- Individual image selection using checkboxes.
- **Select All** functionality.
- Selected images appear in a bottom action tray.
- Download all selected images with watermark applied.

---

## Tech Stack

- React.js
- TypeScript / JavaScript
- HTML5 Canvas API
- Web Workers
- CSS / Tailwind CSS
- React Window (for virtualization)
- Picsum Photos API

---



## Installation

### Clone Repository

```bash
git clone <https://github.com/ms3088/image-gallery-canvas-watermark-react-vite-picsum-photos.git>
cd image-gallery
```


### Install Dependencies

```bash
npm install
```

```bash
npm install react-window
```

### Start Development Server

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

---

## How It Works

### Fetching Images

Images are fetched from a free image service:

```javascript
https://picsum.photos/v2/list?page=1&limit=100
```

---



## Why Web Worker?

Applying watermarks involves image processing, Canvas rendering, and blob generation, which can become expensive when processing multiple images.

Using a Web Worker:

- Prevents UI freezing.
- Keeps scrolling smooth.
- Offloads CPU-intensive tasks from the main thread.
- Improves overall responsiveness and user experience.

---



