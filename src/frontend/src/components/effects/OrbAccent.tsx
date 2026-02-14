import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export default function OrbAccent() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const rotationRef = useRef(0);
  const animationFrameRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = 300;
    canvas.width = size;
    canvas.height = size;

    const centerX = size / 2;
    const centerY = size / 2;
    const radius = 80;

    const animate = () => {
      ctx.clearRect(0, 0, size, size);

      if (!prefersReducedMotion) {
        rotationRef.current += 0.005;
      }

      // Draw wireframe orb
      ctx.strokeStyle = 'rgba(100, 150, 255, 0.3)';
      ctx.lineWidth = 1;

      // Latitude lines
      for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI;
        const y = centerY + Math.cos(angle) * radius;
        const radiusAtY = Math.sin(angle) * radius;

        ctx.beginPath();
        ctx.ellipse(centerX, y, radiusAtY, radiusAtY * 0.3, rotationRef.current, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Longitude lines
      for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI * 2 + rotationRef.current;
        ctx.beginPath();
        ctx.ellipse(centerX, centerY, radius, radius * 0.3, angle, 0, Math.PI * 2);
        ctx.stroke();
      }

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationFrameRef.current !== undefined) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute top-1/4 right-0 opacity-20 pointer-events-none hidden lg:block"
      style={{ width: '300px', height: '300px' }}
    />
  );
}
