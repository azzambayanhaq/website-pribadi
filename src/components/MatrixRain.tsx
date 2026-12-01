"use client";

import { useEffect, useRef } from "react";

const CHARACTERS = "ND01NETDQM{}[]<>/;";

export function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const compact = window.matchMedia("(max-width: 767px)");
    let frame = 0;
    let lastFrameAt = 0;
    let width = 0;
    let height = 0;
    let drops: number[] = [];
    let fontSize = 16;
    let density = 0.72;
    let streamLength = 8;
    let speedPerMs = 0.022;

    function draw(delta: number) {
      if (!context || !canvas) return;
      const styles = getComputedStyle(document.documentElement);
      const primary = styles.getPropertyValue("--color-matrix-primary").trim() || "#82ece4";
      const secondary = styles.getPropertyValue("--color-matrix-secondary").trim() || "#0fa3a8";

      context.clearRect(0, 0, width, height);
      context.font = `${fontSize}px ui-monospace, monospace`;
      context.shadowBlur = compact.matches ? 0 : 3;
      context.shadowColor = primary;

      for (let i = 0; i < drops.length; i++) {
        const head = drops[i];
        const x = i * (fontSize / density);
        context.fillStyle = i % 4 === 0 ? primary : secondary;
        for (let tail = 0; tail < streamLength; tail++) {
          const row = Math.floor(head / fontSize) - tail;
          const y = head - tail * fontSize;
          if (y < 0 || y > height) continue;
          context.globalAlpha = (compact.matches ? 0.09 : 0.12) * (1 - tail / streamLength);
          const index = ((row + i * 7) % CHARACTERS.length + CHARACTERS.length) % CHARACTERS.length;
          context.fillText(CHARACTERS[index], x, y);
        }
        if (!reducedMotion.matches) {
          const next = head + speedPerMs * delta;
          drops[i] = next > height + streamLength * fontSize && Math.random() > 0.99 ? 0 : next;
        }
      }
      context.globalAlpha = 1;
      lastFrameAt = performance.now();
    }

    function animate(now: number) {
      const delta = lastFrameAt ? Math.min(now - lastFrameAt, 32) : 16.67;
      draw(delta);
      lastFrameAt = now;
      if (!reducedMotion.matches && !document.hidden) frame = window.requestAnimationFrame(animate);
    }

    function restart() {
      window.cancelAnimationFrame(frame);
      frame = 0;
      const bounds = canvas!.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, compact.matches ? 1 : 1.5);
      width = bounds.width;
      height = bounds.height;
      canvas!.width = Math.round(width * ratio);
      canvas!.height = Math.round(height * ratio);
      context!.setTransform(ratio, 0, 0, ratio, 0, 0);
      fontSize = compact.matches ? 14 : 16;
      density = compact.matches ? 0.46 : 0.72;
      streamLength = compact.matches ? 6 : 8;
      speedPerMs = compact.matches ? 0.03 : 0.04;
      drops = Array.from({ length: Math.ceil(width / (fontSize / density)) }, () => Math.random() * height);
      lastFrameAt = 0;
      draw(0);
      if (!reducedMotion.matches && !document.hidden) frame = window.requestAnimationFrame(animate);
    }

    const observer = new MutationObserver(() => draw(0));
    const onVisibility = () => document.hidden ? window.cancelAnimationFrame(frame) : restart();
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    window.addEventListener("resize", restart);
    reducedMotion.addEventListener("change", restart);
    compact.addEventListener("change", restart);
    document.addEventListener("visibilitychange", onVisibility);
    restart();

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", restart);
      reducedMotion.removeEventListener("change", restart);
      compact.removeEventListener("change", restart);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div aria-hidden="true" className="site-atmosphere pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <canvas ref={canvasRef} className="matrix-canvas absolute inset-0 h-full w-full" />
      <div className="cloud-layer absolute inset-0" />
    </div>
  );
}
