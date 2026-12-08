"use client";

import { useEffect, useRef } from "react";

const spacing = 27;
const radius = 122;

export default function HeroHover() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const hero = canvas?.parentElement;
    const context = canvas?.getContext("2d");
    if (!canvas || !hero || !context) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const clear = () => {
      window.cancelAnimationFrame(frame);
      context.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
    };

    const draw = (event: PointerEvent) => {
      clear();
      if (motion.matches || event.pointerType === "touch") return;

      frame = window.requestAnimationFrame(() => {
        const { left, top, width, height } = canvas.getBoundingClientRect();
        const ratio = Math.min(window.devicePixelRatio, 2);
        const pixelWidth = Math.round(width * ratio);
        const pixelHeight = Math.round(height * ratio);
        if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
          canvas.width = pixelWidth;
          canvas.height = pixelHeight;
          context.setTransform(ratio, 0, 0, ratio, 0, 0);
        }

        const x = event.clientX - left;
        const y = event.clientY - top;
        const glow = context.createRadialGradient(x, y, 0, x, y, radius);
        glow.addColorStop(0, "#dc853958");
        glow.addColorStop(1, "#dc853900");
        context.fillStyle = glow;
        context.fillRect(x - radius, y - radius, radius * 2, radius * 2);

        const strength = (px: number, py: number) => Math.max(0, 1 - Math.hypot(px - x, py - y) / radius);
        const startX = Math.floor((x - radius) / spacing) * spacing + spacing / 2;
        const startY = Math.floor((y - radius) / spacing) * spacing + spacing / 2;
        context.lineWidth = 1;

        for (let px = startX; px <= x + radius; px += spacing) {
          for (let py = startY; py <= y + radius; py += spacing) {
            const intensity = strength(px, py);
            if (intensity === 0) continue;

            context.strokeStyle = `rgba(240, 158, 77, ${intensity * 0.52})`;
            context.beginPath();
            context.moveTo(px, py);
            context.lineTo(x, y);
            context.stroke();

            context.strokeStyle = `rgba(247, 184, 112, ${intensity * 0.42})`;
            context.beginPath();
            if (strength(px + spacing, py) > 0) {
              context.moveTo(px, py);
              context.lineTo(px + spacing, py);
            }
            if (strength(px, py + spacing) > 0) {
              context.moveTo(px, py);
              context.lineTo(px, py + spacing);
            }
            context.stroke();

            context.fillStyle = `rgba(255, 201, 127, ${intensity})`;
            context.beginPath();
            context.arc(px, py, 1 + intensity * 1.7, 0, Math.PI * 2);
            context.fill();
          }
        }
      });
    };

    hero.addEventListener("pointermove", draw);
    hero.addEventListener("pointerleave", clear);
    motion.addEventListener("change", clear);

    return () => {
      hero.removeEventListener("pointermove", draw);
      hero.removeEventListener("pointerleave", clear);
      motion.removeEventListener("change", clear);
      clear();
    };
  }, []);

  return <canvas className="hero-hover" ref={canvasRef} aria-hidden="true" />;
}
