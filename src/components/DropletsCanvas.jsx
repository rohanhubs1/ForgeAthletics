import { useEffect, useRef } from 'react';

/**
 * Ambient 60fps specular droplet canvas (obsidian water / sweat condensation).
 * Purely transform/canvas-drawn; respects prefers-reduced-motion.
 */
export function DropletsCanvas({ count = 36, className = '' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    let rafId;
    let width = 0;
    let height = 0;
    const pointer = { x: -999, y: -999 };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const drops = Array.from({ length: count }, () => ({
      x: Math.random() * (width || 1200),
      y: Math.random() * (height || 800),
      r: 1.4 + Math.random() * 3.4,
      vy: 0.35 + Math.random() * 0.95,
      vx: (Math.random() - 0.5) * 0.15,
      alpha: 0.14 + Math.random() * 0.32,
      streak: 8 + Math.random() * 20,
    }));

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };

    const onLeave = () => {
      pointer.x = -999;
      pointer.y = -999;
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < drops.length; i += 1) {
        const d = drops[i];
        d.y += d.vy;
        d.x += d.vx;

        // Subtle repulsion near cursor
        const dx = d.x - pointer.x;
        const dy = d.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 110 && dist > 1) {
          const force = (1 - dist / 110) * 1.4;
          d.x += (dx / dist) * force;
          d.y += (dy / dist) * force * 0.5;
        }

        if (d.y - d.streak > height) {
          d.y = -d.streak;
          d.x = Math.random() * width;
        }
        if (d.x < 0) d.x = width;
        if (d.x > width) d.x = 0;

        // Glassy condensation trail
        const grad = ctx.createLinearGradient(d.x, d.y - d.streak, d.x, d.y);
        grad.addColorStop(0, 'rgba(237, 237, 237, 0)');
        grad.addColorStop(1, `rgba(237, 237, 237, ${d.alpha * 0.65})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = Math.max(0.8, d.r * 0.45);
        ctx.beginPath();
        ctx.moveTo(d.x, d.y - d.streak);
        ctx.lineTo(d.x, d.y);
        ctx.stroke();

        // Specular glassy bead
        ctx.fillStyle = `rgba(255, 255, 255, ${d.alpha})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();

        // Inner highlight dot
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(0.85, d.alpha * 2)})`;
        ctx.beginPath();
        ctx.arc(d.x - d.r * 0.3, d.y - d.r * 0.3, d.r * 0.3, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(draw);
    };

    window.addEventListener('resize', resize);
    canvas.parentElement?.addEventListener('mousemove', onMove, { passive: true });
    canvas.parentElement?.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      canvas.parentElement?.removeEventListener('mousemove', onMove);
      canvas.parentElement?.removeEventListener('mouseleave', onLeave);
    };
  }, [count]);

  return (
    <canvas
      ref={canvasRef}
      className={`droplets-canvas ${className}`}
      aria-hidden="true"
    />
  );
}
