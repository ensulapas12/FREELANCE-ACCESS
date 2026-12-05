import React, { useEffect, useRef } from 'react';

interface ConfettiCanvasProps {
  burstKey: number;
  colors?: string[];
  particleCount?: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vRot: number;
  color: string;
  alpha: number;
}

const DEFAULT_COLORS = ['#FFC93C', '#1E9E4A', '#E8655A', '#8AD3F4', '#1F5FBF'];

/**
 * Single-canvas confetti burst triggered solely on click/submit (<= 40 particles).
 */
export const ConfettiCanvas: React.FC<ConfettiCanvasProps> = ({
  burstKey,
  colors = DEFAULT_COLORS,
  particleCount = 32,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (burstKey <= 0) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const count = Math.min(particleCount, 40);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.clientWidth || 320;
    const height = canvas.clientHeight || 220;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const originX = width / 2;
    const originY = height / 2;

    const particles: Particle[] = Array.from({ length: count }, (_, idx) => {
      const angle = (idx / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.3;
      const speed = 2.6 + Math.random() * 3.8;
      return {
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.4,
        size: 6 + Math.random() * 4,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.28,
        color: colors[idx % colors.length],
        alpha: 1,
      };
    });

    let rafId = 0;
    const step = () => {
      ctx.clearRect(0, 0, width, height);
      let alive = false;

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.16;
        p.vx *= 0.985;
        p.rotation += p.vRot;
        p.alpha -= 0.022;

        if (p.alpha > 0.02) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillStyle = p.color;
          ctx.strokeStyle = '#2F2F2F';
          ctx.lineWidth = 1.2;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.75);
          ctx.strokeRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.75);
          ctx.restore();
        }
      }

      if (alive) {
        rafId = window.requestAnimationFrame(step);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => {
      window.cancelAnimationFrame(rafId);
      ctx.clearRect(0, 0, width, height);
    };
  }, [burstKey, colors, particleCount]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute -inset-12 z-20 h-[calc(100%+6rem)] w-[calc(100%+6rem)]"
    />
  );
};
