import React, { useEffect, useRef } from 'react';

interface PixelCanvasProps {
  width: number;
  height: number;
  className?: string;
  ariaLabel: string;
  animate?: boolean;
  onDraw: (ctx: CanvasRenderingContext2D, frame: number) => void;
}

export const PixelCanvas: React.FC<PixelCanvasProps> = ({
  width,
  height,
  className = '',
  ariaLabel,
  animate = true,
  onDraw,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawRef = useRef(onDraw);
  drawRef.current = onDraw;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.imageSmoothingEnabled = false;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let frame = 0;
    let lastTime = performance.now();

    const render = (now: number) => {
      if (now - lastTime >= 32) {
        frame += 1;
        lastTime = now;
      }
      ctx.imageSmoothingEnabled = false;
      drawRef.current(ctx, prefersReduced ? 0 : frame);
      if (animate && !prefersReduced) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    drawRef.current(ctx, 0);
    if (animate && !prefersReduced) {
      rafId = window.requestAnimationFrame(render);
    }

    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [animate, width, height]);

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      role="img"
      aria-label={ariaLabel}
      className={`pixel-art block ${className}`}
    />
  );
};
