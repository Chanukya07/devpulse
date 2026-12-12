"use client";

import { useEffect, useRef } from "react";

/**
 * Draws a list of daily values as a glowing heartbeat line on a canvas, with a
 * bright scanner head sweeping across it.
 */
export function PulseLine({ values, height = 72, className = "" }: { values: number[]; height?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const max = Math.max(1, ...values);
    let w = 0;
    let raf = 0;
    let visible = true;
    let points: { x: number; y: number }[] = [];

    function build() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas!.getBoundingClientRect().width;
      canvas!.width = Math.round(w * dpr);
      canvas!.height = Math.round(height * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      const mid = height * 0.62;
      const amp = height * 0.52;
      const seg = w / Math.max(1, values.length);
      points = [{ x: 0, y: mid }];
      values.forEach((v, i) => {
        const x0 = i * seg;
        const peak = v > 0 ? Math.max(0.18, v / max) * amp : 0;
        points.push({ x: x0 + seg * 0.3, y: mid });
        if (peak) {
          points.push({ x: x0 + seg * 0.42, y: mid + peak * 0.25 });
          points.push({ x: x0 + seg * 0.55, y: mid - peak });
          points.push({ x: x0 + seg * 0.68, y: mid + peak * 0.35 });
        }
        points.push({ x: x0 + seg * 0.82, y: mid });
      });
      points.push({ x: w, y: mid });
    }

    function path() {
      ctx!.beginPath();
      points.forEach((p, i) => (i ? ctx!.lineTo(p.x, p.y) : ctx!.moveTo(p.x, p.y)));
    }

    function frame(time: number) {
      ctx!.clearRect(0, 0, w, height);
      const grad = ctx!.createLinearGradient(0, 0, w, 0);
      grad.addColorStop(0, "#22d3ee");
      grad.addColorStop(0.5, "#8b5cf6");
      grad.addColorStop(1, "#ec4899");

      ctx!.lineJoin = "round";
      ctx!.lineCap = "round";
      ctx!.globalAlpha = 0.35;
      ctx!.lineWidth = 2;
      ctx!.strokeStyle = grad;
      path();
      ctx!.stroke();

      // bright sweep
      const head = reduce ? w : ((time / 3200) % 1.25) * w;
      ctx!.save();
      ctx!.beginPath();
      ctx!.rect(Math.max(0, head - w * 0.45), 0, Math.min(head, w * 0.45), height);
      ctx!.clip();
      ctx!.globalAlpha = 1;
      ctx!.lineWidth = 2.5;
      ctx!.shadowColor = "#a855f7";
      ctx!.shadowBlur = 12;
      path();
      ctx!.stroke();
      ctx!.restore();

      if (!reduce && head <= w) {
        // find y at head
        let y = points[0].y;
        for (let i = 1; i < points.length; i++) {
          if (points[i].x >= head) {
            const a = points[i - 1];
            const b = points[i];
            y = a.y + ((head - a.x) / Math.max(0.001, b.x - a.x)) * (b.y - a.y);
            break;
          }
        }
        ctx!.globalAlpha = 1;
        ctx!.fillStyle = "#fff";
        ctx!.shadowColor = "#e879f9";
        ctx!.shadowBlur = 16;
        ctx!.beginPath();
        ctx!.arc(head, y, 3.5, 0, Math.PI * 2);
        ctx!.fill();
        ctx!.shadowBlur = 0;
      }
      if (!reduce && visible) raf = requestAnimationFrame(frame);
    }

    build();
    const ro = new ResizeObserver(() => {
      build();
      if (reduce) frame(0);
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(frame);
    });
    io.observe(canvas);
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [values, height]);

  return <canvas ref={ref} aria-hidden className={`block w-full ${className}`} style={{ height }} />;
}
