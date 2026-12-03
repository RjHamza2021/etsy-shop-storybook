/**
 * Browser-only line-art effect used for the DEMO preview.
 * It runs a simple edge detection on the customer's own photo. It is NOT the AI step: the live
 * version sends the occasion prompt and photo to the image model, then our team checks each page.
 */
export const LINE_ART_THRESHOLDS = [75, 55, 100] as const;

export async function photoToLineArt(src: string, variant = 0, maxSide = 900): Promise<string> {
  const img = new Image();
  img.src = src;
  await img.decode();

  const scale = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight));
  const w = Math.max(1, Math.round(img.naturalWidth * scale));
  const h = Math.max(1, Math.round(img.naturalHeight * scale));
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return src;
  ctx.drawImage(img, 0, 0, w, h);
  const { data } = ctx.getImageData(0, 0, w, h);

  const gray = new Float32Array(w * h);
  for (let i = 0; i < w * h; i += 1) {
    gray[i] =
      0.299 * (data[i * 4] ?? 0) + 0.587 * (data[i * 4 + 1] ?? 0) + 0.114 * (data[i * 4 + 2] ?? 0);
  }

  // Light blur to remove noise before edge detection
  const blur = new Float32Array(w * h);
  for (let y = 1; y < h - 1; y += 1) {
    for (let x = 1; x < w - 1; x += 1) {
      let sum = 0;
      for (let dy = -1; dy <= 1; dy += 1) {
        for (let dx = -1; dx <= 1; dx += 1) sum += gray[(y + dy) * w + (x + dx)] ?? 0;
      }
      blur[y * w + x] = sum / 9;
    }
  }

  const threshold = LINE_ART_THRESHOLDS[variant % LINE_ART_THRESHOLDS.length] ?? 75;
  const out = ctx.createImageData(w, h);
  for (let i = 0; i < w * h; i += 1) {
    out.data[i * 4] = 255;
    out.data[i * 4 + 1] = 255;
    out.data[i * 4 + 2] = 255;
    out.data[i * 4 + 3] = 255;
  }
  for (let y = 1; y < h - 1; y += 1) {
    for (let x = 1; x < w - 1; x += 1) {
      const p = (dx: number, dy: number) => blur[(y + dy) * w + (x + dx)] ?? 0;
      const gx = -p(-1, -1) - 2 * p(-1, 0) - p(-1, 1) + p(1, -1) + 2 * p(1, 0) + p(1, 1);
      const gy = -p(-1, -1) - 2 * p(0, -1) - p(1, -1) + p(-1, 1) + 2 * p(0, 1) + p(1, 1);
      const mag = Math.hypot(gx, gy);
      const value = 255 - Math.max(0, Math.min(255, (mag - threshold) * 6));
      const idx = (y * w + x) * 4;
      out.data[idx] = value;
      out.data[idx + 1] = value;
      out.data[idx + 2] = value;
    }
  }
  ctx.putImageData(out, 0, 0);
  return canvas.toDataURL("image/png");
}
