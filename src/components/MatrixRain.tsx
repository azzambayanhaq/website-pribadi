"use client";

import { useEffect, useRef } from "react";

const CHARACTERS = "ND01NETDQM{}[]<>/;";

export function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const themeObserver = new MutationObserver(drawFrame);
    let frame = 0;
    let width = 0;
    let height = 0;
    let drops: number[] = [];
    const fontSize = 16;
    const density = 0.52;
    const speed = 0.32;
    const opacity = 0.17;
    const glow = 5;

    function resize() {
      const bounds = canvas!.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = bounds.width;
      height = bounds.height;
      canvas!.width = Math.round(width * ratio);
      canvas!.height = Math.round(height * ratio);
      context!.setTransform(ratio, 0, 0, ratio, 0, 0);
      drops = Array.from({ length: Math.ceil((width / fontSize) * density) }, () =>
        Math.random() * (height / fontSize),
      );
      drawFrame();
    }

    function drawFrame() {
      if (!context || !canvas) return;
      const styles = getComputedStyle(document.documentElement);
      const primary = styles.getPropertyValue("--color-matrix-primary").trim() || "#82ece4";
      const secondary = styles.getPropertyValue("--color-matrix-secondary").trim() || "#0fa3a8";
      context.clearRect(0, 0, width, height);
      context.font = `${fontSize}px ui-monospace, monospace`;
      context.shadowBlur = glow;
      for (let i = 0; i < drops.length; i++) {
        const x = (i / density) * fontSize;
        const y = drops[i] * fontSize;
        context.fillStyle = i % 4 === 0 ? primary : secondary;
        context.globalAlpha = opacity;
        context.shadowColor = primary;
        context.fillText(CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)], x, y);
        if (!reducedMotion.matches) {
          drops[i] = y > height && Math.random() > 0.975 ? 0 : drops[i] + speed;
        }
      }
      context.globalAlpha = 1;
      if (!reducedMotion.matches) frame = window.requestAnimationFrame(drawFrame);
    }

    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    window.addEventListener("resize", resize);
    reducedMotion.addEventListener("change", resize);
    resize();
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      reducedMotion.removeEventListener("change", resize);
      themeObserver.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-0 h-full w-full opacity-80" />;
}
