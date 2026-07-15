import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
  color: string;
}

export default function BackgroundParticles() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    const particleCount = 45; // Peaceful, non-cluttered count

    // Color choices corresponding to soft lavender and light blue theme
    const colors = [
      'rgba(233, 213, 255, 0.4)', // Soft Lavender
      'rgba(219, 234, 254, 0.4)', // Light Blue
      'rgba(241, 245, 249, 0.3)', // Light Gray
    ];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    // Create initial particle pool
    const createParticle = (isInitial = false): Particle => {
      const size = Math.random() * 20 + 8; // Large, soft, fuzzy circles
      return {
        x: Math.random() * canvas.width,
        // If initial, scatter across screen, else spawn from below
        y: isInitial ? Math.random() * canvas.height : canvas.height + size + 10,
        size,
        speedY: -(Math.random() * 0.4 + 0.15), // Very slow upward motion
        speedX: Math.random() * 0.2 - 0.1,    // Tiny horizontal drift
        opacity: Math.random() * 0.5 + 0.15,
        color: colors[Math.floor(Math.random() * colors.length)],
      };
    };

    for (let i = 0; i < particleCount; i++) {
      particles.push(createParticle(true));
    }

    // Keep track of cursor position for quiet reactive movement
    const mouse = { x: -1000, y: -1000, targetX: -1000, targetY: -1000 };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.targetX = -1000;
      mouse.targetY = -1000;
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Damp mouse coordinates for incredibly smooth trailing
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;

      particles.forEach((p, index) => {
        // Apply upward and horizontal drift
        p.y += p.speedY;
        p.x += p.speedX;

        // Reactive gentle pushing force from mouse
        if (mouse.x > -500) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const forceRadius = 180; // Large radius of soft influence

          if (dist < forceRadius) {
            const force = (forceRadius - dist) / forceRadius;
            const angle = Math.atan2(dy, dx);
            // Gently push the bubble away
            p.x += Math.cos(angle) * force * 1.2;
            p.y += Math.sin(angle) * force * 0.8;
          }
        }

        // Keep horizontal bounds within screen
        if (p.x < -p.size) p.x = canvas.width + p.size;
        if (p.x > canvas.width + p.size) p.x = -p.size;

        // If particle floats off top, recycle it to the bottom
        if (p.y < -p.size) {
          particles[index] = createParticle(false);
        } else {
          // Draw soft glowing bubble
          ctx.beginPath();
          const gradient = ctx.createRadialGradient(
            p.x, p.y, 0,
            p.x, p.y, p.size
          );
          gradient.addColorStop(0, p.color);
          gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
          
          ctx.fillStyle = gradient;
          ctx.globalAlpha = p.opacity;
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="bg-particles-canvas"
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
}
