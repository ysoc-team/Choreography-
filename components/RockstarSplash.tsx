
import React, { useEffect, useRef } from 'react';

const RockstarSplash: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let animationFrameId: number;

    const particles: { x: number; y: number; size: number; speedX: number; speedY: number; color: string }[] = [];
    const colors = ['#06b6d4', '#d946ef', '#f472b6', '#a78bfa', '#ffffff'];

    function createParticles() {
      const particleCount = 200;
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * -height,
          size: Math.random() * 5 + 2,
          speedX: Math.random() * 3 - 1.5,
          speedY: Math.random() * 5 + 2,
          color: colors[Math.floor(Math.random() * colors.length)],
        });
      }
    }

    function animate() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y += p.speedY;
        p.x += p.speedX;
        if (p.y > height) {
          p.y = Math.random() * -20;
          p.x = Math.random() * width;
        }
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      animationFrameId = requestAnimationFrame(animate);
    }

    function handleResize() {
        if(!canvas) return;
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }

    window.addEventListener('resize', handleResize);
    createParticles();
    animate();

    const timeoutId = setTimeout(() => {
      cancelAnimationFrame(animationFrameId);
      if(canvas) canvas.style.display = 'none';
    }, 5000);

    return () => {
      cancelAnimationFrame(animationFrameId);
      clearTimeout(timeoutId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas 
        ref={canvasRef} 
        className="fixed top-0 left-0 w-full h-full pointer-events-none z-50"
        style={{ transition: 'opacity 1s ease-out', opacity: 1 }}
    />
  );
};

export default RockstarSplash;
