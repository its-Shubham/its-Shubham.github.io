import React, { useEffect, useRef } from "react";

export default function CanvasBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, isHovering: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];

    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.scale(dpr, dpr);
      initParticles();
    };

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      baseVx: number;
      baseVy: number;
      radius: number;
      opacity: number;

      constructor(w: number, h: number) {
        this.x = Math.random() * w;
        this.y = Math.random() * h;
        // Slower base velocities for a calm, premium starry drift
        this.baseVx = (Math.random() - 0.5) * 0.08;
        this.baseVy = (Math.random() - 0.5) * 0.08;
        this.vx = this.baseVx;
        this.vy = this.baseVy;
        // Different sizes to create depth (parallax effect)
        this.radius = Math.random() * 1.4 + 0.2;
        this.opacity = Math.random() * 0.4 + 0.05;
      }

      update(w: number, h: number, mouse: { x: number; y: number; isHovering: boolean }) {
        // Friction to prevent runaway speeds during pull
        this.vx *= 0.96;
        this.vy *= 0.96;
        
        // Gentle restoring force to return particles back to base velocity
        this.vx += this.baseVx * 0.04;
        this.vy += this.baseVy * 0.04;

        if (mouse.isHovering) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 160 && dist > 0) {
            // Pull particles gently
            const force = (160 - dist) / 160;
            const pull = force * 0.07;
            this.vx += (dx / dist) * pull;
            this.vy += (dy / dist) * pull;

            // Elastic repulsion when extremely close to the cursor
            if (dist < 35) {
              const push = ((35 - dist) / 35) * 0.25;
              this.vx -= (dx / dist) * push;
              this.vy -= (dy / dist) * push;
            }
          }
        }

        this.x += this.vx;
        this.y += this.vy;

        // Wrap around screen edges rather than bouncing (looks cleaner for starfields)
        if (this.x < 0) this.x = w;
        else if (this.x > w) this.x = 0;
        if (this.y < 0) this.y = h;
        else if (this.y > h) this.y = 0;
      }

      draw(c: CanvasRenderingContext2D) {
        c.beginPath();
        c.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        c.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
        c.fill();
      }
    }

    const initParticles = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      // Drastically increased particle density (multiple times!)
      const density = w < 768 ? 300 : 1200;
      particles = [];
      for (let i = 0; i < density; i++) {
        particles.push(new Particle(w, h));
      }
    };

    const animate = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      const currentMouse = mouseRef.current;

      for (let i = 0; i < particles.length; i++) {
        particles[i].update(w, h, currentMouse);
        particles[i].draw(ctx);

        // Draw connections ONLY to the mouse (O(N) complexity for maximum performance)
        if (currentMouse.isHovering) {
          const dx = particles[i].x - currentMouse.x;
          const dy = particles[i].y - currentMouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(currentMouse.x, currentMouse.y);
            // Draw a very soft indigo thread
            ctx.strokeStyle = `rgba(99, 102, 241, ${0.045 * (1 - dist / 130)})`;
            ctx.lineWidth = 0.35;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();
    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = {
        x: e.clientX,
        y: e.clientY,
        isHovering: true
      };
    };

    const handleMouseLeave = () => {
      mouseRef.current.isHovering = false;
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full -z-20 overflow-hidden pointer-events-none bg-background">
      {/* Interactive canvas particles */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Shifting Gradient Glow Orbs (Mesh Gradient) */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-accent-indigo/5 blur-[120px] animate-pulse-slow" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-accent-teal/5 blur-[150px] animate-pulse-slow" />
      <div className="absolute top-[30%] right-[10%] w-[40vw] h-[40vw] rounded-full bg-accent-violet/4 blur-[130px] animate-pulse-slow" />
    </div>
  );
}
