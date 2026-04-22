import React, { useEffect, useRef } from 'react';

interface Shape {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  type: 'circle' | 'square' | 'triangle';
  rotation: number;
  rotationSpeed: number;
}

export const InteractiveShapes: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shapesRef = useRef<Shape[]>([]);
  const mouseRef = useRef({ x: 0, y: 0 });
  const animationRef = useRef<number>();

  const colors = [
    'rgba(59, 130, 246, 0.3)',   // blue
    'rgba(147, 51, 234, 0.3)',   // purple
    'rgba(236, 72, 153, 0.3)',   // pink
    'rgba(16, 185, 129, 0.3)',   // emerald
    'rgba(245, 158, 11, 0.3)',   // amber
    'rgba(239, 68, 68, 0.3)',    // red
    'rgba(99, 102, 241, 0.3)',   // indigo
    'rgba(34, 197, 94, 0.3)',    // green
  ];

  const initShapes = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const shapes: Shape[] = [];
    const numShapes = 15;

    for (let i = 0; i < numShapes; i++) {
      shapes.push({
        id: i,
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        size: Math.random() * 30 + 20,
        color: colors[Math.floor(Math.random() * colors.length)],
        type: ['circle', 'square', 'triangle'][Math.floor(Math.random() * 3)] as 'circle' | 'square' | 'triangle',
        rotation: 0,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
      });
    }

    shapesRef.current = shapes;
  };

  const drawShape = (ctx: CanvasRenderingContext2D, shape: Shape) => {
    ctx.save();
    ctx.translate(shape.x, shape.y);
    ctx.rotate(shape.rotation);
    ctx.fillStyle = shape.color;
    ctx.strokeStyle = shape.color.replace('0.3', '0.6');
    ctx.lineWidth = 2;

    switch (shape.type) {
      case 'circle':
        ctx.beginPath();
        ctx.arc(0, 0, shape.size / 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        break;
      
      case 'square':
        ctx.fillRect(-shape.size / 2, -shape.size / 2, shape.size, shape.size);
        ctx.strokeRect(-shape.size / 2, -shape.size / 2, shape.size, shape.size);
        break;
      
      case 'triangle':
        ctx.beginPath();
        ctx.moveTo(0, -shape.size / 2);
        ctx.lineTo(-shape.size / 2, shape.size / 2);
        ctx.lineTo(shape.size / 2, shape.size / 2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        break;
    }

    ctx.restore();
  };

  const updateShapes = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const mouse = mouseRef.current;

    shapesRef.current.forEach(shape => {
      // Mouse repulsion
      const dx = shape.x - mouse.x;
      const dy = shape.y - mouse.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      const repelDistance = 150;

      if (distance < repelDistance && distance > 0) {
        const force = (repelDistance - distance) / repelDistance;
        const repelX = (dx / distance) * force * 3;
        const repelY = (dy / distance) * force * 3;
        
        shape.vx += repelX;
        shape.vy += repelY;
      }

      // Apply velocity
      shape.x += shape.vx;
      shape.y += shape.vy;

      // Friction
      shape.vx *= 0.98;
      shape.vy *= 0.98;

      // Bounce off walls
      if (shape.x <= shape.size / 2 || shape.x >= canvas.width - shape.size / 2) {
        shape.vx *= -0.8;
        shape.x = Math.max(shape.size / 2, Math.min(canvas.width - shape.size / 2, shape.x));
      }
      if (shape.y <= shape.size / 2 || shape.y >= canvas.height - shape.size / 2) {
        shape.vy *= -0.8;
        shape.y = Math.max(shape.size / 2, Math.min(canvas.height - shape.size / 2, shape.y));
      }

      // Rotation
      shape.rotation += shape.rotationSpeed;

      // Random movement
      shape.vx += (Math.random() - 0.5) * 0.1;
      shape.vy += (Math.random() - 0.5) * 0.1;

      // Limit velocity
      const maxVelocity = 3;
      const velocity = Math.sqrt(shape.vx * shape.vx + shape.vy * shape.vy);
      if (velocity > maxVelocity) {
        shape.vx = (shape.vx / velocity) * maxVelocity;
        shape.vy = (shape.vy / velocity) * maxVelocity;
      }
    });
  };

  const animate = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    updateShapes();
    shapesRef.current.forEach(shape => drawShape(ctx, shape));

    animationRef.current = requestAnimationFrame(animate);
  };

  const handleMouseMove = (e: MouseEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    mouseRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handleResize = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initShapes();
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    initShapes();
    animate();

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ background: 'transparent' }}
    />
  );
};