import { useEffect, useRef } from 'react';

interface RouteArc {
  startX: number;
  startY: number;
  ctrlX: number;
  ctrlY: number;
  endX: number;
  endY: number;
  speed: number;
  phase: number;
  opacity: number;
}

interface DustMote {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  twinkleOffset: number;
}

function quadPoint(
  t: number,
  x0: number,
  y0: number,
  cx: number,
  cy: number,
  x1: number,
  y1: number
) {
  const inv = 1 - t;
  return {
    x: inv * inv * x0 + 2 * inv * t * cx + t * t * x1,
    y: inv * inv * y0 + 2 * inv * t * cy + t * t * y1,
  };
}

/**
 * Domain-native hero canvas animation:
 * - Subtle curved logistics route arcs drifting across the frame
 * - Slow-moving amber cargo pulses traveling along each arc
 * - Warm atmospheric golden-hour dust motes with gentle mouse parallax
 */
export function HeroMotionBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;

    const arcs: RouteArc[] = [
      { startX: -0.05, startY: 0.78, ctrlX: 0.34, ctrlY: 0.38, endX: 0.76, endY: 0.16, speed: 0.055, phase: 0.0, opacity: 0.35 },
      { startX: 0.08, startY: 0.96, ctrlX: 0.48, ctrlY: 0.56, endX: 0.95, endY: 0.28, speed: 0.042, phase: 0.32, opacity: 0.28 },
      { startX: 0.24, startY: 1.02, ctrlX: 0.64, ctrlY: 0.42, endX: 1.06, endY: 0.54, speed: 0.06, phase: 0.68, opacity: 0.3 },
      { startX: -0.08, startY: 0.46, ctrlX: 0.42, ctrlY: 0.18, endX: 0.88, endY: 0.62, speed: 0.036, phase: 0.18, opacity: 0.2 },
      { startX: 0.44, startY: 0.98, ctrlX: 0.68, ctrlY: 0.64, endX: 1.04, endY: 0.12, speed: 0.05, phase: 0.85, opacity: 0.25 },
    ];

    const motes: DustMote[] = Array.from({ length: 42 }, (_, i) => ({
      x: ((i * 73.13) % 100) / 100,
      y: ((i * 41.79) % 100) / 100,
      r: 0.8 + (i % 4) * 0.48,
      vx: 0.004 + (i % 5) * 0.0018,
      vy: -(0.006 + (i % 7) * 0.0022),
      alpha: 0.14 + (i % 5) * 0.06,
      twinkleOffset: i * 0.9,
    }));

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handlePointerMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
      pointerY = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    };

    const drawFrame = (timeMs: number) => {
      const t = timeMs / 1000;
      smoothX += (pointerX - smoothX) * 0.05;
      smoothY += (pointerY - smoothY) * 0.05;

      const offsetX = smoothX * -24;
      const offsetY = smoothY * -16;

      ctx.clearRect(0, 0, width, height);

      // 1. Subtle architectural surveyor contour arcs (amber/slate)
      ctx.save();
      ctx.translate(offsetX * 0.6, offsetY * 0.6);

      for (const arc of arcs) {
        const sx = arc.startX * width;
        const sy = arc.startY * height;
        const cx = arc.ctrlX * width;
        const cy = arc.ctrlY * height;
        const ex = arc.endX * width;
        const ey = arc.endY * height;

        // Base faint route path
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.quadraticCurveTo(cx, cy, ex, ey);
        ctx.strokeStyle = `rgba(254, 198, 6, ${arc.opacity * 0.35})`;
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 8]);
        ctx.lineDashOffset = prefersReduced ? 0 : -t * 14;
        ctx.stroke();
        ctx.setLineDash([]);

        // Animated luminous transit tail & beacon traveling along curve
        const head = ((prefersReduced ? 0.35 : t * arc.speed) + arc.phase) % 1;
        const tailLength = 0.16;
        const segments = 22;

        for (let s = 0; s < segments; s++) {
          const p0 = Math.max(0, head - tailLength + (s / segments) * tailLength);
          const p1 = Math.max(0, head - tailLength + ((s + 1) / segments) * tailLength);
          if (p1 <= p0) continue;
          const a = quadPoint(p0, sx, sy, cx, cy, ex, ey);
          const b = quadPoint(p1, sx, sy, cx, cy, ex, ey);
          const progress = s / segments;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(254, 210, 54, ${progress * arc.opacity * 1.45})`;
          ctx.lineWidth = 1 + progress * 1.6;
          ctx.lineCap = 'round';
          ctx.stroke();
        }

        // Glowing lead waypoint dot
        const headPt = quadPoint(head, sx, sy, cx, cy, ex, ey);
        const halo = ctx.createRadialGradient(
          headPt.x,
          headPt.y,
          0,
          headPt.x,
          headPt.y,
          12
        );
        halo.addColorStop(0, `rgba(255, 224, 102, ${arc.opacity * 1.8})`);
        halo.addColorStop(0.35, `rgba(254, 198, 6, ${arc.opacity * 0.9})`);
        halo.addColorStop(1, 'rgba(254, 198, 6, 0)');
        ctx.beginPath();
        ctx.fillStyle = halo;
        ctx.arc(headPt.x, headPt.y, 12, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.fillStyle = `rgba(255, 251, 235, ${Math.min(0.95, arc.opacity * 2.2)})`;
        ctx.arc(headPt.x, headPt.y, 2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // 2. Gentle drifting warm atmospheric dust motes
      ctx.save();
      ctx.translate(offsetX, offsetY);
      for (const mote of motes) {
        const mx = (((mote.x + (prefersReduced ? 0 : t * mote.vx)) % 1) + 1) % 1;
        const my = (((mote.y + (prefersReduced ? 0 : t * mote.vy)) % 1) + 1) % 1;
        const twinkle = prefersReduced
          ? 1
          : 0.65 + 0.35 * Math.sin(t * 1.6 + mote.twinkleOffset);
        const alpha = mote.alpha * twinkle;

        ctx.beginPath();
        ctx.fillStyle = `rgba(254, 206, 40, ${alpha})`;
        ctx.arc(mx * width, my * height, mote.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    resize();
    drawFrame(0);
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handlePointerMove, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handlePointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}
