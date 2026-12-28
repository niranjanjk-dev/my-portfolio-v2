import { useEffect, useRef } from 'react';

/**
 * Generates a real crisp monochrome noise tile on an offscreen canvas once
 * and renders it as a fixed, click-through film grain overlay across the whole site.
 * Works reliably in every browser regardless of CSS minifier or blend modes.
 */
export function GrainOverlay() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const size = 160;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const imageData = ctx.createImageData(size, size);
    const data = imageData.data;

    for (let i = 0; i < data.length; i += 4) {
      const v = Math.floor(Math.random() * 255);
      data[i] = v;
      data[i + 1] = v;
      data[i + 2] = v;
      data[i + 3] = 255;
    }

    ctx.putImageData(imageData, 0, 0);
    el.style.backgroundImage = `url(${canvas.toDataURL('image/png')})`;
  }, []);

  return <div ref={ref} aria-hidden="true" className="grain-overlay" />;
}
