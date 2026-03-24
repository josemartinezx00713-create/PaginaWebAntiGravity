"use client";

import { useEffect, useRef, forwardRef, useImperativeHandle } from "react";

export interface ParticlesHandle {
  spawnClick(x: number, y: number, amount: number): void;
  spawnBuy(x: number, y: number): void;
}

export const ParticlesCanvas = forwardRef<ParticlesHandle>((_, ref) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useImperativeHandle(ref, () => ({
    spawnClick(x, y, amount) {
      if (typeof window === 'undefined' || !document) return;
      const el = document.createElement('div');
      el.className = 'fixed text-neonGreen font-orbitron font-bold text-2xl z-[9999] pointer-events-none drop-shadow-[0_0_10px_#00ff00] animate-[floatUp_1s_ease-out_forwards]';
      el.style.left = `${x + (Math.random()*40 - 20)}px`;
      el.style.top = `${y + (Math.random()*40 - 20)}px`;
      el.innerText = `+${amount.toLocaleString()}`;
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 1000);
    },
    spawnBuy(x, y) {
      if (!canvasRef.current) return;
      
      const ctx = canvasRef.current.getContext('2d');
      if (!ctx) return;
      
      const particles = Array.from({length: 40}).map(() => ({
        x, y,
        vx: (Math.random() - 0.5) * 20,
        vy: (Math.random() - 0.5) * 20,
        life: 1,
        color: Math.random() > 0.5 ? '#00ffff' : '#ff00ff'
      }));

      const animate = () => {
        let active = false;
        // Don't clear rect completely to leave trailing
        ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
        ctx.fillRect(0, 0, canvasRef.current!.width, canvasRef.current!.height);
        
        particles.forEach(p => {
          if (p.life > 0) {
            active = true;
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.8; // gravity
            p.life -= 0.02;
            
            ctx.beginPath();
            ctx.arc(p.x, p.y, Math.max(0, p.life * 6), 0, Math.PI*2);
            ctx.fillStyle = p.color;
            ctx.globalAlpha = Math.max(0, p.life);
            ctx.fill();
            ctx.globalAlpha = 1;
          }
        });
        
        if (active) {
          requestAnimationFrame(animate);
        } else {
          ctx.clearRect(0, 0, canvasRef.current!.width, canvasRef.current!.height);
        }
      };
      animate();
    }
  }));

  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-50 bg-transparent" />;
});
ParticlesCanvas.displayName = "ParticlesCanvas";
