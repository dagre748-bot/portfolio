import React, { useEffect, useRef } from 'react';

// Color stops for spatial interpolation (Pink, Purple, Indigo, Cyan, Blue, Rose, Pink)
const STOPS = [
  { stop: 0, r: 236, g: 72, b: 153 },   // Pink
  { stop: 60, r: 139, g: 92, b: 246 },  // Purple
  { stop: 120, r: 99, g: 102, b: 241 }, // Indigo
  { stop: 180, r: 6, g: 182, b: 212 },  // Cyan
  { stop: 240, r: 59, g: 130, b: 246 }, // Blue
  { stop: 300, r: 244, g: 63, b: 94 },  // Rose
  { stop: 360, r: 236, g: 72, b: 153 }  // Pink
];

// Helper to get RGB color string based on the angle
const getColorFromAngle = (angle) => {
  // Convert angle (-PI to PI) to degrees (0 to 360)
  const deg = (angle * 180 / Math.PI + 360) % 360;

  // Find bounding color stops
  let lowStop = STOPS[0];
  let highStop = STOPS[1];
  for (let i = 0; i < STOPS.length - 1; i++) {
    if (deg >= STOPS[i].stop && deg <= STOPS[i + 1].stop) {
      lowStop = STOPS[i];
      highStop = STOPS[i + 1];
      break;
    }
  }

  const range = highStop.stop - lowStop.stop;
  const factor = range > 0 ? (deg - lowStop.stop) / range : 0;

  const r = Math.round(lowStop.r + (highStop.r - lowStop.r) * factor);
  const g = Math.round(lowStop.g + (highStop.g - lowStop.g) * factor);
  const b = Math.round(lowStop.b + (highStop.b - lowStop.b) * factor);

  return `${r}, ${g}, ${b}`;
};

const VortexCanvas = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = 0;
    let height = 0;
    let particles = [];
    const particleCount = 220;

    // Initialize/Resize canvas with device pixel ratio scaling for crispness
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      width = rect.width;
      height = rect.height;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);

      // Re-initialize particles if empty
      if (particles.length === 0) {
        initParticles();
      }
    };

    // Create particle schema
    const createParticle = (isInitial = false) => {
      const maxRadius = Math.sqrt(width * width + height * height) * 0.65;
      const r = isInitial 
        ? Math.random() * maxRadius 
        : Math.random() * 15 + 2;

      return {
        r,
        theta: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.6 + 0.3, // base radial speed
        angularSpeed: Math.random() * 0.003 + 0.0015, // Clockwise rotation
        width: Math.random() * 1.5 + 1.2, // dash thickness
        length: Math.round(Math.random() * 3) + 3, // history length for trailing dashes
        baseOpacity: Math.random() * 0.6 + 0.3, // individual particle opacity scale
        trail: []
      };
    };

    const initParticles = () => {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(createParticle(true));
      }
    };

    // Set sizes initially
    resize();
    window.addEventListener('resize', resize);

    // Animation Loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Determine center: shift to 65% of viewport width on desktop to align behind profile image card
      const isDesktop = window.innerWidth >= 1024;
      const centerX = isDesktop ? width * 0.65 : width * 0.5;
      const centerY = height * 0.5;
      const maxRadius = Math.sqrt(width * width + height * height) * 0.65;

      particles.forEach((p) => {
        // Calculate dynamic velocity scaling for depth perspective
        // Higher r -> faster radial expansion
        const speedScale = 1 + (p.r / 180) ** 1.3;
        
        // Update angle and radius
        p.theta += p.angularSpeed;
        p.r += p.speed * speedScale;

        // Current cartesian position
        const x = centerX + p.r * Math.cos(p.theta);
        const y = centerY + p.r * Math.sin(p.theta);

        // Update trail history
        p.trail.push({ x, y });
        if (p.trail.length > p.length) {
          p.trail.shift();
        }

        // Draw particle trail if it contains enough history points
        if (p.trail.length >= 2) {
          // Calculate opacity: fade in near center, fade out at outer limits
          let opacity = 1.0;
          if (p.r < 50) {
            opacity = p.r / 50;
          } else if (p.r > maxRadius * 0.7) {
            opacity = Math.max(0, 1 - (p.r - maxRadius * 0.7) / (maxRadius * 0.3));
          }

          const strokeOpacity = opacity * p.baseOpacity;

          // Draw the trail as a single connected stroke
          ctx.beginPath();
          ctx.moveTo(p.trail[0].x, p.trail[0].y);
          for (let i = 1; i < p.trail.length; i++) {
            ctx.lineTo(p.trail[i].x, p.trail[i].y);
          }

          // Use spatial color based on current angle of the particle
          const colorString = getColorFromAngle(p.theta);

          ctx.strokeStyle = `rgba(${colorString}, ${strokeOpacity})`;
          ctx.lineWidth = p.width;
          ctx.lineCap = 'round';
          ctx.stroke();
        }

        // Reset particle if it moves past max outer bounds
        if (p.r > maxRadius) {
          Object.assign(p, createParticle(false));
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute inset-0 w-full h-full pointer-events-none select-none opacity-85 mix-blend-screen"
    />
  );
};

export default VortexCanvas;
