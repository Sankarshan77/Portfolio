import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function AuroraCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let t = 0;
    let mouseX = 0.5;
    let mouseY = 0.5;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX / window.innerWidth;
      mouseY = e.clientY / window.innerHeight;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    const ribbons = [
      { amp: 55, freq: 0.0022, speed: 0.012, yOffset: 0.42, color: 'rgba(99, 102, 241, 0.22)' },
      { amp: 70, freq: 0.0017, speed: -0.009, yOffset: 0.52, color: 'rgba(139, 92, 246, 0.18)' },
      { amp: 45, freq: 0.0028, speed: 0.015, yOffset: 0.62, color: 'rgba(192, 132, 252, 0.12)' },
    ];

    const draw = () => {
      const { width, height } = canvas;
      ctx.clearRect(0, 0, width, height);

      const mxShift = (mouseX - 0.5) * 90;
      const myShift = (mouseY - 0.5) * 60;

      for (const r of ribbons) {
        ctx.beginPath();
        const baseY = height * r.yOffset + myShift;
        ctx.moveTo(0, baseY);

        for (let x = 0; x <= width; x += 24) {
          const wave1 = Math.sin(x * r.freq + t * r.speed * 60 + mxShift * 0.005) * r.amp;
          const wave2 = Math.cos(x * r.freq * 0.6 - t * r.speed * 40) * (r.amp * 0.5);
          ctx.lineTo(x, baseY + wave1 + wave2);
        }

        ctx.lineTo(width, height);
        ctx.lineTo(0, height);
        ctx.closePath();

        const grad = ctx.createLinearGradient(0, baseY - r.amp, 0, height);
        grad.addColorStop(0, r.color);
        grad.addColorStop(0.5, 'rgba(17, 17, 21, 0.05)');
        grad.addColorStop(1, 'rgba(9, 9, 11, 0)');
        ctx.fillStyle = grad;
        ctx.fill();

        // Crisp glowing top silk line
        ctx.beginPath();
        for (let x = 0; x <= width; x += 24) {
          const wave1 = Math.sin(x * r.freq + t * r.speed * 60 + mxShift * 0.005) * r.amp;
          const wave2 = Math.cos(x * r.freq * 0.6 - t * r.speed * 40) * (r.amp * 0.5);
          if (x === 0) ctx.moveTo(x, baseY + wave1 + wave2);
          else ctx.lineTo(x, baseY + wave1 + wave2);
        }
        ctx.strokeStyle = r.color.replace(/0\.\d+\)/, '0.45)');
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      if (!reducedMotion) {
        t += 0.016;
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
    />
  );
}
