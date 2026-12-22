/* ApexBoards '27 — Multi-Page Answer Sheet Processor (Images + PDFs, Compress, Rotate, Reorder) */

window.BOARDPREP_UPLOADER = (function () {
  const MAX_DIM = 1600;
  const JPEG_QUALITY = 0.82;
  const MAX_PAGES = 16;

  function fileToDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error("Failed to read file: " + file.name));
      reader.readAsDataURL(file);
    });
  }

  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error("Failed to decode image."));
      img.src = src;
    });
  }

  async function compressImageDataUrl(dataUrl, rotateDeg = 0) {
    const img = await loadImage(dataUrl);
    let w = img.naturalWidth || img.width;
    let h = img.naturalHeight || img.height;
    const scale = Math.min(1, MAX_DIM / Math.max(w, h));
    w = Math.round(w * scale);
    h = Math.round(h * scale);

    const rot = ((rotateDeg % 360) + 360) % 360;
    const swap = rot === 90 || rot === 270;
    const canvas = document.createElement("canvas");
    canvas.width = swap ? h : w;
    canvas.height = swap ? w : h;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate((rot * Math.PI) / 180);
    ctx.drawImage(img, -w / 2, -h / 2, w, h);

    const outDataUrl = canvas.toDataURL("image/jpeg", JPEG_QUALITY);
    return {
      dataUrl: outDataUrl,
      mimeType: "image/jpeg",
      base64: outDataUrl.split(",")[1],
      width: canvas.width,
      height: canvas.height
    };
  }

  async function processPdfFile(file, existingCount) {
    // If PDF.js is loaded (online), render each PDF page as a crisp image so users can reorder/preview/rotate individual pages!
    if (window.pdfjsLib) {
      try {
        const arrayBuf = await file.arrayBuffer();
        const pdf = await window.pdfjsLib.getDocument({ data: arrayBuf }).promise;
        const pages = [];
        const remaining = Math.max(1, MAX_PAGES - existingCount);
        const limit = Math.min(pdf.numPages, remaining);
        for (let i = 1; i <= limit; i++) {
          const page = await pdf.getPage(i);
          const viewport = page.getViewport({ scale: 1.6 });
          const canvas = document.createElement("canvas");
          canvas.width = viewport.width;
          canvas.height = viewport.height;
          const ctx = canvas.getContext("2d");
          ctx.fillStyle = "#FFFFFF";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          await page.render({ canvasContext: ctx, viewport }).promise;
          const rawUrl = canvas.toDataURL("image/jpeg", JPEG_QUALITY);
          const compressed = await compressImageDataUrl(rawUrl, 0);
          pages.push({
            id: "pg-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
            name: `${file.name} (p.${i})`,
            isPdfRaw: false,
            ...compressed
          });
        }
        return pages;
      } catch (e) {
        console.warn("PDF.js rendering failed, falling back to raw PDF inlineData:", e);
      }
    }
    // Fallback: pass raw PDF directly to Gemini (Gemini 2.x natively reads application/pdf!)
    const dataUrl = await fileToDataUrl(file);
    return [{
      id: "pg-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
      name: file.name,
      isPdfRaw: true,
      mimeType: "application/pdf",
      dataUrl: null,
      base64: dataUrl.split(",")[1]
    }];
  }

  async function processFiles(fileList, existingPages = []) {
    const files = Array.from(fileList || []);
    const added = [];
    for (const file of files) {
      if (existingPages.length + added.length >= MAX_PAGES) break;
      if (file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf")) {
        const pdfPages = await processPdfFile(file, existingPages.length + added.length);
        added.push(...pdfPages);
      } else if (file.type.startsWith("image/")) {
        const rawUrl = await fileToDataUrl(file);
        const compressed = await compressImageDataUrl(rawUrl, 0);
        added.push({
          id: "pg-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
          name: file.name,
          isPdfRaw: false,
          ...compressed
        });
      }
    }
    return added;
  }

  async function rotatePage(page, deg = 90) {
    if (!page || page.isPdfRaw || !page.dataUrl) return page;
    const rotated = await compressImageDataUrl(page.dataUrl, deg);
    return { ...page, ...rotated };
  }

  return { processFiles, rotatePage, MAX_PAGES };
})();
