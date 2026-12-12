"use client";

import { useEffect, useRef } from "react";

/**
 * Animated contribution-style grid drawn on a canvas. Cells light up in travelling
 * waves, sparkle at random and glow near the pointer. Pauses off-screen and
 * respects reduced-motion settings.
 */
export function PulseGrid({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const CELL = 13;
    const GAP = 4;
    const STEP = CELL + GAP;
    let w = 0;
    let h = 0;
    let cols = 0;
    let rows = 0;
    let seeds = new Float32Array(0);
    let sparks = new Float32Array(0);
    let raf = 0;
    let visible = true;
    const pointer = { x: -9999, y: -9999 };

    const palettes = {
      dark: { base: [39, 39, 42], hot: [[34, 211, 238], [139, 92, 246], [236, 72, 153]] },
      light: { base: [228, 228, 231], hot: [[6, 182, 212], [124, 58, 237], [219, 39, 119]] },
    };

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas!.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas!.width = Math.round(w * dpr);
      canvas!.height = Math.round(h * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / STEP) + 1;
      rows = Math.ceil(h / STEP) + 1;
      seeds = new Float32Array(cols * rows).map(() => Math.random());
      sparks = new Float32Array(cols * rows);
    }

    function mix(a: number[], b: number[], t: number) {
      return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
    }

    function frame(time: number) {
      const t = time / 1000;
      const dark = document.documentElement.classList.contains("dark");
      const pal = dark ? palettes.dark : palettes.light;
      ctx!.clearRect(0, 0, w, h);

      // occasional sparkles
      for (let k = 0; k < 3; k++) {
        if (Math.random() < 0.6) sparks[(Math.random() * sparks.length) | 0] = 1;
      }

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          const x = c * STEP;
          const y = r * STEP;
          const wave =
            Math.sin(c * 0.28 - t * 1.6 + Math.sin(r * 0.21 + t * 0.4) * 1.4) * 0.5 +
            Math.sin((c + r) * 0.12 + t * 0.9) * 0.5;
          let v = Math.max(0, wave) ** 3 * (0.35 + seeds[i] * 0.65);
          sparks[i] *= 0.94;
          v = Math.max(v, sparks[i]);
          const dx = x + CELL / 2 - pointer.x;
          const dy = y + CELL / 2 - pointer.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 140) v = Math.max(v, (1 - d / 140) ** 2);
          v = Math.min(1, v);

          const hue = (c / cols + t * 0.05) % 1;
          const hot = hue < 0.5 ? mix(pal.hot[0], pal.hot[1], hue * 2) : mix(pal.hot[1], pal.hot[2], (hue - 0.5) * 2);
          const col = mix(pal.base, hot, v);
          const alpha = (dark ? 0.55 : 0.7) + v * 0.45;
          ctx!.fillStyle = `rgba(${col[0] | 0},${col[1] | 0},${col[2] | 0},${alpha})`;
          ctx!.beginPath();
          ctx!.roundRect(x, y, CELL, CELL, 3);
          ctx!.fill();
        }
      }
      if (!reduce && visible) raf = requestAnimationFrame(frame);
    }

    function onMove(e: PointerEvent) {
      const rect = canvas!.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    }
    function onLeave() {
      pointer.x = pointer.y = -9999;
    }

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && !document.hidden;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(frame);
    });
    io.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={`pointer-events-none block h-full w-full ${className}`} />;
}
