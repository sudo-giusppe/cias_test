"use client";

import { useEffect, useRef } from "react";
import { useHydrationSafeReducedMotion } from "@/lib/use-reduced-motion";

type FieldNode = {
  angle: number;
  radius: number;
  spin: number;
  phase: number;
  size: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  glow: number;
};

type Pulse = {
  x: number;
  y: number;
  start: number;
};

const NODE_COUNT = 144;
const LINK_FACTOR = 0.26;
const REACH_FACTOR = 0.92;

function createRandom(seed: number) {
  let value = seed;
  return () => {
    value += 0x6d2b79f5;
    let t = value;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createNodes(): FieldNode[] {
  const random = createRandom(2027);
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  return Array.from({ length: NODE_COUNT }, (_, index) => {
    const progress = (index + 0.5) / NODE_COUNT;
    const radius = 0.13 + Math.sqrt(progress) * 0.84;
    const angle = index * goldenAngle + (random() - 0.5) * 0.5;
    const isHub = index % 17 === 0;

    return {
      angle,
      radius,
      spin: (0.018 + (1 - radius) * 0.034) * (random() < 0.5 ? 1 : 0.72),
      phase: random() * Math.PI * 2,
      size: (0.8 + random() * 1.3) + (isHub ? 0.9 : 0),
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      glow: 0,
    };
  });
}

function mixColor(from: [number, number, number], to: [number, number, number], t: number) {
  return [
    Math.round(from[0] + (to[0] - from[0]) * t),
    Math.round(from[1] + (to[1] - from[1]) * t),
    Math.round(from[2] + (to[2] - from[2]) * t),
  ] as const;
}

const PAPER: [number, number, number] = [251, 250, 246];
const LIME: [number, number, number] = [242, 201, 76];

export function RallyField() {
  const reduce = useHydrationSafeReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({
    tx: -1,
    ty: -1,
    active: false,
    pulses: [] as Pulse[],
  });

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const nodes = createNodes();
    const pointer = pointerRef.current;

    let width = 0;
    let height = 0;
    let half = 0;
    let cx = 0;
    let cy = 0;
    let time = 0;
    let px = 0;
    let py = 0;
    let strength = 0;
    let initialized = false;
    let frameId = 0;
    let lastFrame = 0;
    let inView = true;
    let disposed = false;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      width = rect.width;
      height = rect.height;
      half = Math.min(width, height) / 2;
      cx = width / 2;
      cy = height / 2;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (pointer.tx < 0 || pointer.ty < 0) {
        pointer.tx = width * 0.64;
        pointer.ty = height * 0.38;
        px = pointer.tx;
        py = pointer.ty;
      }

      initialized = false;
    };

    const computeTarget = (node: FieldNode, now: number) => {
      const angle = node.angle + time * node.spin;
      const breathing = Math.sin(time * 0.55 + node.phase) * 0.02;
      const radial = (node.radius + breathing) * half * 0.88;
      const baseX = cx + Math.cos(angle) * radial;
      const baseY = cy + Math.sin(angle) * radial;

      const nx = (px - cx) / half;
      const ny = (py - cy) / half;
      const depth = 0.45 + node.radius * 0.55;
      let targetX = baseX + nx * 11 * depth;
      let targetY = baseY + ny * 11 * depth;

      const reach = half * REACH_FACTOR;
      const dx = px - baseX;
      const dy = py - baseY;
      const distance = Math.hypot(dx, dy) || 1;
      let glow = 0;

      if (distance < reach) {
        const falloff = 1 - distance / reach;
        glow = falloff * falloff * strength;
        targetX += dx * falloff * 0.34 * strength;
        targetY += dy * falloff * 0.34 * strength;
        targetX += (-dy / distance) * falloff * 9 * strength;
        targetY += (dx / distance) * falloff * 9 * strength;
      }

      for (const pulse of pointer.pulses) {
        const age = (now - pulse.start) / 1000;
        if (age < 0 || age > 1.1) continue;
        const waveRadius = age * half * 1.35;
        const pulseDx = baseX - pulse.x;
        const pulseDy = baseY - pulse.y;
        const pulseDistance = Math.hypot(pulseDx, pulseDy) || 1;
        const ringDistance = pulseDistance - waveRadius;
        const band = half * 0.12;
        const wave = Math.exp(-(ringDistance * ringDistance) / (2 * band * band)) * (1 - age / 1.1);
        if (wave > 0.01) {
          const push = wave * 24;
          targetX += (pulseDx / pulseDistance) * push;
          targetY += (pulseDy / pulseDistance) * push;
        }
      }

      return { targetX, targetY, glow };
    };

    const advance = (dtScale: number, now: number) => {
      time += (dtScale * 16.6667) / 1000;
      pointer.pulses = pointer.pulses.filter((pulse) => now - pulse.start < 1100);

      const targetStrength = pointer.active ? 1 : 0.2;
      const smoothing = Math.min(1, 0.11 * dtScale);
      px += (pointer.tx - px) * smoothing;
      py += (pointer.ty - py) * smoothing;
      strength += (targetStrength - strength) * Math.min(1, 0.08 * dtScale);

      for (const node of nodes) {
        const { targetX, targetY, glow } = computeTarget(node, now);
        node.glow += (glow - node.glow) * Math.min(1, 0.18 * dtScale);

        if (!initialized) {
          node.x = targetX;
          node.y = targetY;
          node.vx = 0;
          node.vy = 0;
          continue;
        }

        node.vx += (targetX - node.x) * 0.055 * dtScale;
        node.vy += (targetY - node.y) * 0.055 * dtScale;
        const damp = Math.pow(0.84, dtScale);
        node.vx *= damp;
        node.vy *= damp;
        node.x += node.vx * dtScale;
        node.y += node.vy * dtScale;
      }

      initialized = true;
    };

    const render = (now: number) => {
      context.clearRect(0, 0, width, height);

      const spotlight = 0.35 + strength * 0.65;
      const glowGradient = context.createRadialGradient(px, py, 0, px, py, half * 0.95);
      glowGradient.addColorStop(0, `rgba(242, 201, 76, ${0.1 * strength + 0.02})`);
      glowGradient.addColorStop(0.5, `rgba(110, 171, 93, ${0.07 * spotlight})`);
      glowGradient.addColorStop(1, "rgba(20, 53, 30, 0)");
      context.fillStyle = glowGradient;
      context.fillRect(0, 0, width, height);

      context.save();
      context.translate(cx, cy);
      [0.44, 0.33, 0.21].forEach((ringRadius, index) => {
        context.save();
        context.rotate(time * (index % 2 === 0 ? 0.055 : -0.075));
        context.beginPath();
        context.arc(0, 0, half * ringRadius, 0, Math.PI * 2);
        context.setLineDash(index === 0 ? [1, 9] : index === 1 ? [3, 12] : [1, 7]);
        context.lineWidth = 1;
        context.strokeStyle = `rgba(251, 250, 246, ${0.12 - index * 0.02})`;
        context.stroke();
        context.restore();
      });
      context.restore();

      if (strength > 0.03) {
        context.save();
        context.translate(px, py);
        context.beginPath();
        context.arc(0, 0, 14, 0, Math.PI * 2);
        context.strokeStyle = `rgba(251, 250, 246, ${0.14 * strength})`;
        context.lineWidth = 1;
        context.stroke();
        context.rotate(time * 0.7);
        context.beginPath();
        context.arc(0, 0, 23, 0, Math.PI * 2);
        context.setLineDash([1.5, 7]);
        context.strokeStyle = `rgba(242, 201, 76, ${0.38 * strength})`;
        context.stroke();
        context.setLineDash([]);
        context.beginPath();
        context.arc(23, 0, 1.7, 0, Math.PI * 2);
        context.fillStyle = `rgba(242, 201, 76, ${0.85 * strength})`;
        context.fill();
        context.restore();
      }

      const linkDistance = half * LINK_FACTOR;
      const linkDistanceSq = linkDistance * linkDistance;

      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const distanceSq = dx * dx + dy * dy;
          if (distanceSq > linkDistanceSq) continue;

          const proximity = 1 - Math.sqrt(distanceSq) / linkDistance;
          const glow = Math.max(a.glow, b.glow);
          const alpha = proximity * (0.07 + glow * 0.45);
          const mixT = Math.min(1, Math.max(0, (glow - 0.12) * 1.4));
          const [r, g, bl] = mixColor(PAPER, LIME, mixT);

          context.strokeStyle = `rgba(${r}, ${g}, ${bl}, ${alpha})`;
          context.lineWidth = blendWidth(glow);
          context.beginPath();
          context.moveTo(a.x, a.y);
          context.lineTo(b.x, b.y);
          context.stroke();
        }
      }

      for (const node of nodes) {
        if (node.glow > 0.1) {
          context.beginPath();
          context.arc(node.x, node.y, 3 + node.glow * 8, 0, Math.PI * 2);
          context.fillStyle = `rgba(242, 201, 76, ${0.13 * node.glow})`;
          context.fill();
        }

        const mixT = Math.min(1, Math.max(0, (node.glow - 0.2) / 0.5));
        const [r, g, bl] = mixColor(PAPER, LIME, mixT);
        const alpha = 0.42 + mixT * 0.55;
        context.beginPath();
        context.arc(node.x, node.y, node.size * (1 + node.glow * 0.8), 0, Math.PI * 2);
        context.fillStyle = `rgba(${r}, ${g}, ${bl}, ${alpha})`;
        context.fill();
      }

      context.beginPath();
      context.arc(cx, cy, 4, 0, Math.PI * 2);
      context.strokeStyle = "rgba(251, 250, 246, 0.18)";
      context.lineWidth = 1;
      context.stroke();
      context.beginPath();
      context.arc(cx, cy, 2, 0, Math.PI * 2);
      context.fillStyle = "rgba(242, 201, 76, 0.9)";
      context.fill();

      for (const pulse of pointer.pulses) {
        const age = (now - pulse.start) / 1000;
        if (age > 1.1) continue;
        const progress = Math.min(1, Math.max(0, age / 1.1));
        const radius = Math.max(0, progress * half * 1.35);
        context.beginPath();
        context.arc(pulse.x, pulse.y, radius, 0, Math.PI * 2);
        context.strokeStyle = `rgba(242, 201, 76, ${(1 - progress) * 0.38})`;
        context.lineWidth = 1;
        context.stroke();
      }
    };

    const drawStatic = () => {
      time = 0;
      strength = 0;
      px = pointer.tx;
      py = pointer.ty;
      for (const node of nodes) {
        const { targetX, targetY } = computeTarget(node, 0);
        node.x = targetX;
        node.y = targetY;
        node.vx = 0;
        node.vy = 0;
        node.glow = 0;
      }
      initialized = true;
      render(0);
    };

    const loop = (now: number) => {
      if (disposed) return;
      const delta = Math.min(40, Math.max(4, now - lastFrame));
      lastFrame = now;
      advance(delta / 16.6667, now);
      render(now);
      frameId = requestAnimationFrame(loop);
    };

    const start = () => {
      if (reduce || frameId || disposed || document.hidden || !inView) return;
      lastFrame = performance.now();
      frameId = requestAnimationFrame(loop);
    };

    const stop = () => {
      if (!frameId) return;
      cancelAnimationFrame(frameId);
      frameId = 0;
    };

    const observer = new ResizeObserver(() => {
      resize();
      if (reduce) {
        drawStatic();
      } else if (!frameId) {
        start();
      }
    });
    observer.observe(container);

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) start();
        else stop();
      },
      { threshold: 0.05 },
    );
    intersectionObserver.observe(container);

    const onVisibilityChange = () => {
      if (document.hidden) stop();
      else start();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    resize();
    if (reduce) {
      drawStatic();
    } else {
      start();
    }

    return () => {
      disposed = true;
      stop();
      observer.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [reduce]);

  const updatePointer = (clientX: number, clientY: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;
    pointerRef.current.tx = clientX - rect.left;
    pointerRef.current.ty = clientY - rect.top;
  };

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label="Red interactiva de nodos y conexiones que responde al movimiento del cursor"
      onPointerMove={(event) => {
        updatePointer(event.clientX, event.clientY);
        pointerRef.current.active = true;
      }}
      onPointerLeave={() => {
        const rect = containerRef.current?.getBoundingClientRect();
        pointerRef.current.active = false;
        if (rect) {
          pointerRef.current.tx = rect.width * 0.64;
          pointerRef.current.ty = rect.height * 0.38;
        }
      }}
      onPointerDown={(event) => {
        updatePointer(event.clientX, event.clientY);
        pointerRef.current.active = true;
        pointerRef.current.pulses = [
          ...pointerRef.current.pulses.slice(-3),
          {
            x: pointerRef.current.tx,
            y: pointerRef.current.ty,
            start: performance.now(),
          },
        ];
      }}
      className="relative mx-auto aspect-square w-full max-w-[31rem] cursor-crosshair touch-pan-y overflow-hidden rounded-[2rem] border border-forest/10 bg-forest-deep shadow-soft select-none"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 30% 20%, rgba(110, 171, 93, 0.16), transparent 58%)",
        }}
      />
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 size-full" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[2rem] shadow-[inset_0_0_80px_rgba(20,53,30,0.55)]"
      />

      <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between p-5 text-paper sm:p-6">
        <div className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.2em] text-paper/55 uppercase">
          <span className="size-1.5 rounded-full bg-lime" />
          Rally Sustentable
        </div>
        <div className="flex items-end justify-between gap-4">
          <span className="text-[10px] font-medium tracking-[0.16em] text-paper/40 uppercase">
            <span className="sm:hidden">Toca para pulsar</span>
            <span className="hidden sm:inline">Mueve el cursor · Toca para pulsar</span>
          </span>
          <span className="font-display text-xl leading-none text-paper/50 italic">
            2027
          </span>
        </div>
      </div>
    </div>
  );
}

function blendWidth(glow: number) {
  return 0.75 + Math.min(1, glow) * 0.45;
}
