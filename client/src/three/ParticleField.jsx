import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

/**
 * Deep-space luminous particle field tuned for the #07080D dark canvas.
 */
export default function ParticleField() {
  const canvasRef = useRef(null);
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);
    let animationId;

    const pointer = { x: 0, y: 0 };
    const particleCount = Math.min(56, Math.max(24, Math.floor((width * height) / 24000)));

    const hues = ['139, 92, 246', '99, 102, 241', '56, 189, 248'];

    const particles = Array.from({ length: particleCount }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.8 + 0.9,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      depth: Math.random() * 0.75 + 0.25,
      hue: hues[idx % hues.length],
      alpha: Math.random() * 0.42 + 0.18,
    }));

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    const handleMouseMove = (e) => {
      pointer.x = (e.clientX / window.innerWidth - 0.5) * 26;
      pointer.y = (e.clientY / window.innerHeight - 0.5) * 26;
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        if (!prefersReduced) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;
        }

        const drawX = p.x + pointer.x * p.depth;
        const drawY = p.y + pointer.y * p.depth;

        ctx.beginPath();
        ctx.arc(drawX, drawY, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.hue}, ${p.alpha})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j];
          const qx = q.x + pointer.x * q.depth;
          const qy = q.y + pointer.y * q.depth;
          const dist = Math.hypot(drawX - qx, drawY - qy);

          if (dist < 115) {
            ctx.beginPath();
            ctx.moveTo(drawX, drawY);
            ctx.lineTo(qx, qy);
            ctx.strokeStyle = `rgba(139, 92, 246, ${(1 - dist / 115) * 0.14})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }
      }

      if (!prefersReduced) {
        animationId = window.requestAnimationFrame(draw);
      }
    };

    draw();
    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      if (animationId) window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [prefersReduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full"
    />
  );
}
