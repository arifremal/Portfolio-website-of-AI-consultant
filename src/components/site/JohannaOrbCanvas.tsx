import { useEffect, useRef } from "react";

type Particle = {
  bx: number;
  by: number;
  bz: number;
  phase: number;
  speed: number;
  size: number;
  brightness: number;
};

const PARTICLE_COUNT = 3200;
const RADIUS = 1;

const fibonacciSphere = (count: number): Particle[] => {
  const golden = Math.PI * (3 - Math.sqrt(5));
  return Array.from({ length: count }, (_, i) => {
    const y = 1 - (i / (count - 1)) * 2;
    const ring = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = golden * i;
    const shell = 0.55 + Math.random() * 0.48;
    return {
      bx: Math.cos(theta) * ring * shell * RADIUS,
      by: y * shell * RADIUS,
      bz: Math.sin(theta) * ring * shell * RADIUS,
      phase: Math.random() * Math.PI * 2,
      speed: 0.35 + Math.random() * 0.9,
      size: 0.45 + Math.random() * 1.15,
      brightness: 0.45 + Math.random() * 0.55,
    };
  });
};

const rotate = (x: number, y: number, z: number, ax: number, ay: number) => {
  const cosY = Math.cos(ay);
  const sinY = Math.sin(ay);
  let nx = x * cosY + z * sinY;
  let nz = -x * sinY + z * cosY;
  let ny = y;

  const cosX = Math.cos(ax);
  const sinX = Math.sin(ax);
  const ny2 = ny * cosX - nz * sinX;
  const nz2 = ny * sinX + nz * cosX;

  return { x: nx, y: ny2, z: nz2 };
};

export const JohannaOrbCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const particles = fibonacciSphere(PARTICLE_COUNT);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let frameId = 0;
    let time = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      const cx = width / 2;
      const cy = height / 2;
      const perspective = 2.8;
      const breathe = 1 + Math.sin(time * 0.9) * 0.04;

      ctx.fillStyle = "#060b14";
      ctx.fillRect(0, 0, width, height);

      const ax = 0.35 + Math.sin(time * 0.22) * 0.12;
      const ay = time * (reducedMotion ? 0.08 : 0.38);

      const projected: { x: number; y: number; z: number; size: number; alpha: number }[] = [];

      for (const p of particles) {
        const wobble =
          Math.sin(p.phase + time * p.speed) * 0.055 +
          Math.cos(p.phase * 1.7 + time * p.speed * 0.6) * 0.035;

        const px = p.bx * breathe + wobble;
        const py = p.by * breathe + wobble * 0.6;
        const pz = p.bz * breathe - wobble * 0.4;

        const { x, y, z } = rotate(px, py, pz, ax, ay);
        const scale = perspective / (perspective + z);
        projected.push({
          x: cx + x * scale * (width * 0.36),
          y: cy + y * scale * (width * 0.36),
          z,
          size: p.size * scale * (width / 360),
          alpha: p.brightness * Math.min(1, (z + RADIUS) / (RADIUS * 1.6) * 0.55 + 0.45),
        });
      }

      projected.sort((a, b) => a.z - b.z);

      ctx.globalCompositeOperation = "lighter";

      for (const dot of projected) {
        const glow = dot.size * 2.2;
        const gradient = ctx.createRadialGradient(dot.x, dot.y, 0, dot.x, dot.y, glow);
        gradient.addColorStop(0, `rgba(160, 230, 255, ${dot.alpha * 0.95})`);
        gradient.addColorStop(0.35, `rgba(80, 170, 255, ${dot.alpha * 0.55})`);
        gradient.addColorStop(1, "rgba(40, 120, 255, 0)");

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, glow, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(210, 245, 255, ${dot.alpha})`;
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, dot.size, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalCompositeOperation = "source-over";

      const coreGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, width * 0.22);
      coreGlow.addColorStop(0, `rgba(60, 150, 255, ${0.12 + Math.sin(time * 1.4) * 0.04})`);
      coreGlow.addColorStop(0.5, "rgba(30, 90, 200, 0.06)");
      coreGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = coreGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, width * 0.22, 0, Math.PI * 2);
      ctx.fill();

      time += reducedMotion ? 0.008 : 0.016;
      frameId = requestAnimationFrame(draw);
    };

    resize();
    draw();

    const observer = new ResizeObserver(resize);
    observer.observe(canvas.parentElement!);

    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full"
      aria-hidden
    />
  );
};
