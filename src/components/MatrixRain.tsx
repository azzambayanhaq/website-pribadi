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
    const density = 0.72;
    const speed = 0.055;
    const opacity = 0.12;
    const glow = 3;
    const streamLength = 9;

    function resize() {
      const bounds = canvas!.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = bounds.width;
      height = bounds.height;
      canvas!.width = Math.round(width * ratio);
      canvas!.height = Math.round(height * ratio);
      context!.setTransform(ratio, 0, 0, ratio, 0, 0);
      drops = Array.from({ length: Math.ceil(width / (fontSize / density)) }, () =>
        Math.random() * (height / fontSize),
      );
      drawFrame();
    }

    function drawFrame() {
      if (!context || !canvas) return;
      // Keep theme and resize redraws from leaving multiple RAF loops running.
      if (frame) window.cancelAnimationFrame(frame);
      const styles = getComputedStyle(document.documentElement);
      const primary = styles.getPropertyValue("--color-matrix-primary").trim() || "#82ece4";
      const secondary = styles.getPropertyValue("--color-matrix-secondary").trim() || "#0fa3a8";
      context.clearRect(0, 0, width, height);
      context.font = `${fontSize}px ui-monospace, monospace`;
      context.shadowBlur = glow;
      for (let i = 0; i < drops.length; i++) {
        const x = i * (fontSize / density);
        const head = drops[i];
        context.fillStyle = i % 4 === 0 ? primary : secondary;
        context.shadowColor = primary;
        for (let tail = 0; tail < streamLength; tail++) {
          const row = Math.floor(head) - tail;
          const y = row * fontSize;
          if (y < 0 || y > height) continue;
          context.globalAlpha = opacity * (1 - tail / streamLength);
          const character = CHARACTERS[((row + i * 7) % CHARACTERS.length + CHARACTERS.length) % CHARACTERS.length];
          context.fillText(character, x, y);
        }
        if (!reducedMotion.matches) {
          drops[i] = head * fontSize > height + streamLength * fontSize && Math.random() > 0.99 ? 0 : head + speed;
        }
      }
      context.globalAlpha = 1;
      frame = 0;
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

  return <div aria-hidden="true" className="site-atmosphere pointer-events-none fixed inset-0 z-0 overflow-hidden">
    <canvas ref={canvasRef} className="matrix-canvas absolute inset-0 h-full w-full" />
    <div className="cloud-layer absolute inset-0" />
  </div>;
}
