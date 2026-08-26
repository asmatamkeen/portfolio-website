import React, { useEffect, useRef } from 'react';

const COLORS = ['#b99bd0', '#8b50a6', '#d0673a', '#a275bb'];

const CustomCursor = () => {
  const dotRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouch || prefersReducedMotion) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const dot = dotRef.current;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    window.addEventListener('resize', resize);

    let tx = -100;
    let ty = -100;
    let px = -100;
    let py = -100;
    let particles = [];
    let visible = false;
    let rafId;

    const handleMouseMove = (e) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!visible) {
        px = tx;
        py = ty;
      }
      visible = true;
      dot.style.opacity = '1';
    };

    const handleMouseLeaveDoc = () => {
      visible = false;
      dot.style.opacity = '0';
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.documentElement.addEventListener('mouseleave', handleMouseLeaveDoc);

    const loop = () => {
      px += (tx - px) * 0.35;
      py += (ty - py) * 0.35;

      dot.style.transform = `translate(${px - 4}px, ${py - 4}px)`;

      const dist = Math.sqrt((tx - px) ** 2 + (ty - py) ** 2);
      if (visible && (dist > 1 || Math.random() < 0.3)) {
        particles.push({
          x: px + (Math.random() - 0.5) * 4,
          y: py + (Math.random() - 0.5) * 4,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4 - 0.15,
          size: 1 + Math.random() * 2.2,
          life: 1,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          tw: Math.random() * Math.PI * 2,
        });
      }

      if (particles.length > 140) {
        particles.splice(0, particles.length - 140);
      }

      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.018;
        p.tw += 0.15;
      });
      particles = particles.filter((p) => p.life > 0);

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const d = Math.sqrt((a.x - b.x) ** 2 + (a.y - b.y) ** 2);
          if (d < 26) {
            ctx.strokeStyle = `rgba(208,192,229,${0.15 * Math.min(a.life, b.life)})`;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      particles.forEach((p) => {
        const twinkle = 0.6 + Math.sin(p.tw) * 0.4;
        ctx.globalAlpha = p.life * twinkle;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      rafId = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', resize);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeaveDoc);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="fixed inset-0 z-[9998] pointer-events-none"
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 z-[9999] pointer-events-none rounded-full"
        style={{
          width: '8px',
          height: '8px',
          backgroundColor: '#d0c0e5',
          boxShadow: '0 0 8px 1px rgba(208,192,229,0.7)',
          opacity: 0,
          transition: 'opacity 0.2s ease',
        }}
      />
    </>
  );
};

export default CustomCursor;
