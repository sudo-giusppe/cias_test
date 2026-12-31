"use client";

import { useEffect, useRef } from "react";
import { useHydrationSafeReducedMotion } from "@/lib/use-reduced-motion";

type DotKind = "back" | "belly" | "fin" | "tail" | "eye";

type WhaleDot = {
  x: number;
  y: number;
  kind: DotKind;
  size: number;
  phase: number;
};

type Pulse = {
  x: number;
  y: number;
  spawned?: boolean;
};

type Bubble = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  gravity: number;
  radius: number;
  life: number;
  maxLife: number;
  tone: "forest" | "moss" | "leaf";
};

const GRID_STEP = 0.058;
const WHALE_SCALE_FACTOR = 0.52;

const COLORS: Record<DotKind, [number, number, number]> = {
  back: [30, 77, 43],
  belly: [110, 171, 93],
  fin: [47, 107, 59],
  tail: [30, 77, 43],
  eye: [20, 53, 30],
};

const BASE_ALPHA: Record<DotKind, number> = {
  back: 0.82,
  belly: 0.92,
  fin: 0.88,
  tail: 0.78,
  eye: 1,
};

const LEAF: [number, number, number] = [110, 171, 93];

function mixColor(from: [number, number, number], to: [number, number, number], t: number) {
  return [
    Math.round(from[0] + (to[0] - from[0]) * t),
    Math.round(from[1] + (to[1] - from[1]) * t),
    Math.round(from[2] + (to[2] - from[2]) * t),
  ] as const;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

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

function insideCapsule(
  x: number,
  y: number,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  startRadius: number,
  endRadius: number,
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const t = clamp(((x - x1) * dx + (y - y1) * dy) / (dx * dx + dy * dy), 0, 1);
  const nearestX = x1 + dx * t;
  const nearestY = y1 + dy * t;
  const radius = startRadius + (endRadius - startRadius) * t;
  return (x - nearestX) ** 2 + (y - nearestY) ** 2 <= radius * radius;
}

function classifyWhalePoint(x: number, y: number): DotKind | null {
  const body = ((x - 0.12) / 0.7) ** 2 + ((y + 0.01) / 0.4) ** 2 <= 1;
  const head = ((x - 0.44) / 0.4) ** 2 + ((y + 0.02) / 0.36) ** 2 <= 1;

  const stock = insideCapsule(x, y, -0.34, 0, -0.88, 0, 0.2, 0.035);
  const flukeUp = insideCapsule(x, y, -0.82, -0.015, -1.15, -0.45, 0.065, 0.045);
  const flukeDown = insideCapsule(x, y, -0.82, 0.015, -1.15, 0.45, 0.065, 0.045);
  const fin = insideCapsule(x, y, 0.22, 0.3, -0.06, 0.54, 0.1, 0.045);

  const eye = (x - 0.58) ** 2 + (y + 0.02) ** 2 <= 0.036 ** 2;
  if (eye) return "eye";

  let mouth = false;
  if (x >= 0.42 && x <= 0.84) {
    const mouthY = 0.1 + 0.07 * Math.pow((0.84 - x) / 0.42, 1.6);
    mouth = Math.abs(y - mouthY) < 0.024;
  }

  const tail = stock || flukeUp || flukeDown;
  const solid = (body || head || tail || fin) && !mouth;
  if (!solid) return null;

  if (fin) return "fin";
  if (tail) return "tail";
  if (y > 0.12) return "belly";
  return "back";
}

function createWhaleDots(): WhaleDot[] {
  const random = createRandom(2027);
  const dots: WhaleDot[] = [];

  for (let x = -1.24; x <= 0.9; x += GRID_STEP) {
    for (let y = -0.58; y <= 0.62; y += GRID_STEP) {
      const kind = classifyWhalePoint(x, y);
      if (!kind) continue;

      const baseSize =
        kind === "eye" ? 0.024 : kind === "belly" ? 0.0155 : kind === "tail" ? 0.0165 : 0.0175;

      dots.push({
        x,
        y,
        kind,
        size: baseSize * (0.9 + random() * 0.2),
        phase: random() * Math.PI * 2,
      });
    }
  }

  return dots;
}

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

    const dots = createWhaleDots();
    const pointer = pointerRef.current;
    const random = createRandom(7);

    let width = 0;
    let height = 0;
    let half = 0;
    let cx = 0;
    let cy = 0;
    let scale = 0;
    let placed = false;
    let disposed = false;
    let frameId = 0;
    let lastFrame = 0;
    let inView = true;

    let whaleX = 0;
    let whaleY = 0;
    let velocityX = 0;
    let velocityY = 0;
    let facing = 1;
    let facingTarget = 1;
    let pitch = 0;
    let wavePhase = 0;
    let bubbleTimer = 0;
    const bubbles: Bubble[] = [];

    const resize = () => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      width = rect.width;
      height = rect.height;
      half = Math.min(width, height) / 2;
      cx = width / 2;
      cy = height / 2;
      scale = half * WHALE_SCALE_FACTOR;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (pointer.tx < 0 || pointer.ty < 0) {
        pointer.tx = width * 0.64;
        pointer.ty = height * 0.38;
      }

      if (!placed) {
        whaleX = cx;
        whaleY = cy;
        placed = true;
      }
    };

    const localToWorld = (localX: number, localY: number) => {
      const flippedX = localX * facing;
      const cosPitch = Math.cos(pitch);
      const sinPitch = Math.sin(pitch);
      return {
        x: whaleX + (flippedX * cosPitch - localY * sinPitch) * scale,
        y: whaleY + (flippedX * sinPitch + localY * cosPitch) * scale,
      };
    };

    const spawnSpout = () => {
      const origin = localToWorld(0.12, -0.42);
      for (let i = 0; i < 18; i += 1) {
        const spread = (random() - 0.5) * 120;
        const lift = 65 + random() * 105;
        bubbles.push({
          x: origin.x + (random() - 0.5) * 12,
          y: origin.y + (random() - 0.5) * 8,
          vx: spread,
          vy: -lift,
          gravity: 130,
          radius: 1.2 + random() * 1.7,
          life: 0,
          maxLife: 0.8 + random() * 0.7,
          tone: random() > 0.35 ? "leaf" : "moss",
        });
      }
      if (bubbles.length > 70) bubbles.splice(0, bubbles.length - 70);
    };

    const advance = (dt: number) => {
      const dxPointer = pointer.tx - whaleX;
      const dyPointer = pointer.ty - whaleY;

      if (Math.abs(dxPointer) > 14) {
        facingTarget = dxPointer > 0 ? 1 : -1;
      }
      facing += (facingTarget - facing) * clamp(5 * dt, 0, 1);

      let targetX: number;
      let targetY: number;
      if (pointer.active) {
        targetX = pointer.tx;
        targetY = pointer.ty;
      } else {
        targetX = cx + Math.cos(wavePhase * 0.12) * half * 0.34;
        targetY = cy + Math.sin(wavePhase * 0.18) * half * 0.2;
      }

      const marginX = scale * 1.22;
      const marginY = scale * 0.62;
      targetX = clamp(targetX, marginX, width - marginX);
      targetY = clamp(targetY, marginY, height - marginY);

      const targetDx = targetX - whaleX;
      const targetDy = targetY - whaleY;

      velocityX += targetDx * 12 * dt;
      velocityY += targetDy * 12 * dt;
      const damping = Math.exp(-5.8 * dt);
      velocityX *= damping;
      velocityY *= damping;

      const speed = Math.hypot(velocityX, velocityY);
      const maxSpeed = half * 1.25;
      if (speed > maxSpeed) {
        velocityX = (velocityX / speed) * maxSpeed;
        velocityY = (velocityY / speed) * maxSpeed;
      }

      whaleX = clamp(whaleX + velocityX * dt, marginX, width - marginX);
      whaleY = clamp(whaleY + velocityY * dt, marginY, height - marginY);

      const pitchTarget = clamp(
        Math.atan2(targetDy * facingTarget, Math.abs(targetDx) + half * 0.22) * 0.72,
        -0.45,
        0.45,
      );
      pitch += (pitchTarget - pitch) * clamp(5 * dt, 0, 1);

      const speedFactor = clamp(speed / (half * 0.9), 0, 1.4);
      wavePhase += dt * (3.1 + speedFactor * 2.4);

      for (const pulse of pointer.pulses) {
        if (!pulse.spawned) {
          pulse.spawned = true;
          spawnSpout();
        }
      }
      pointer.pulses = pointer.pulses.filter((pulse) => !pulse.spawned);

      bubbleTimer -= dt;
      if (bubbleTimer <= 0) {
        bubbleTimer = 0.16 + random() * 0.16;
        if (bubbles.length < 46) {
          const behind = scale * (0.65 + random() * 0.45);
          bubbles.push({
            x: whaleX - facing * behind + (random() - 0.5) * scale * 0.35,
            y: whaleY + (random() - 0.5) * scale * 0.55,
            vx: -velocityX * 0.08 + (random() - 0.5) * 9,
            vy: -8 - random() * 12,
            gravity: -6,
            radius: 0.8 + random() * 1.1,
            life: 0,
            maxLife: 1.2 + random() * 0.9,
            tone: random() > 0.5 ? "forest" : "moss",
          });
        }
      }

      for (let index = bubbles.length - 1; index >= 0; index -= 1) {
        const bubble = bubbles[index];
        bubble.life += dt;
        if (bubble.life >= bubble.maxLife) {
          bubbles.splice(index, 1);
          continue;
        }
        bubble.vy += bubble.gravity * dt;
        bubble.vx *= Math.exp(-1.1 * dt);
        bubble.x += bubble.vx * dt;
        bubble.y += bubble.vy * dt;
      }
    };

    const render = () => {
      context.clearRect(0, 0, width, height);

      const cosPitch = Math.cos(pitch);
      const sinPitch = Math.sin(pitch);

      for (const bubble of bubbles) {
        const remaining = 1 - bubble.life / bubble.maxLife;
        const alpha = Math.sin(Math.min(1, remaining * 1.6) * Math.PI * 0.5) * 0.42;
        const color =
          bubble.tone === "leaf"
            ? "110, 171, 93"
            : bubble.tone === "moss"
              ? "47, 107, 59"
              : "30, 77, 43";
        context.beginPath();
        context.arc(bubble.x, bubble.y, bubble.radius, 0, Math.PI * 2);
        context.fillStyle = `rgba(${color}, ${alpha})`;
        context.fill();
      }

      const finAngle = Math.sin(wavePhase * 1.35) * 0.16;
      const cosFin = Math.cos(finAngle);
      const sinFin = Math.sin(finAngle);

      for (const dot of dots) {
        let localX = dot.x;
        let localY = dot.y;

        if (dot.kind === "fin") {
          const pivotX = 0.18;
          const pivotY = 0.28;
          const finX = dot.x - pivotX;
          const finY = dot.y - pivotY;
          localX = pivotX + finX * cosFin - finY * sinFin;
          localY = pivotY + finX * sinFin + finY * cosFin;
        }

        const tailWeight = Math.pow(Math.max(0, (-dot.x - 0.05) / 1.15), 1.6);
        const tailWave = tailWeight * 0.115 * Math.sin(wavePhase - dot.x * 2.4);
        const bodyWave = Math.sin(wavePhase * 0.7 + dot.x * 1.3) * 0.012 * (1 - tailWeight * 0.5);
        localY += tailWave + bodyWave;

        const flippedX = localX * facing;
        const worldX = whaleX + (flippedX * cosPitch - localY * sinPitch) * scale;
        const worldY = whaleY + (flippedX * sinPitch + localY * cosPitch) * scale;

        let highlight = 0;
        if (pointer.active) {
          const dx = worldX - pointer.tx;
          const dy = worldY - pointer.ty;
          const distance = Math.hypot(dx, dy);
          const reach = half * 0.55;
          if (distance < reach) {
            const falloff = 1 - distance / reach;
            highlight = falloff * falloff;
          }
        }

        const baseColor = COLORS[dot.kind];
        const [r, g, bl] = mixColor(baseColor, LEAF, highlight * 0.85);
        const twinkle = Math.sin(wavePhase * 1.2 + dot.phase) * 0.035;
        const alpha = clamp(BASE_ALPHA[dot.kind] + twinkle + highlight * 0.15, 0, 1);
        const radius = dot.size * scale * (1 + highlight * 0.4);

        context.beginPath();
        context.arc(worldX, worldY, radius, 0, Math.PI * 2);
        context.fillStyle = `rgba(${r}, ${g}, ${bl}, ${alpha})`;
        context.fill();
      }
    };

    const drawStatic = () => {
      whaleX = cx;
      whaleY = cy;
      velocityX = 0;
      velocityY = 0;
      facing = 1;
      facingTarget = 1;
      pitch = 0;
      wavePhase = 0.8;
      bubbles.length = 0;
      render();
    };

    const loop = (now: number) => {
      if (disposed) return;
      const delta = Math.min(40, Math.max(4, now - lastFrame)) / 1000;
      lastFrame = now;
      advance(delta);
      render();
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
      aria-label="Ballena hecha de puntos que sigue el movimiento del cursor"
      onPointerMove={(event) => {
        updatePointer(event.clientX, event.clientY);
        pointerRef.current.active = true;
      }}
      onPointerLeave={() => {
        pointerRef.current.active = false;
      }}
      onPointerDown={(event) => {
        updatePointer(event.clientX, event.clientY);
        pointerRef.current.active = true;
        pointerRef.current.pulses = [
          ...pointerRef.current.pulses.slice(-2),
          { x: pointerRef.current.tx, y: pointerRef.current.ty },
        ];
      }}
      className="relative mx-auto aspect-square w-full max-w-[31rem] cursor-crosshair touch-pan-y overflow-hidden select-none"
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 size-full"
        style={{
          maskImage: "radial-gradient(circle at 50% 50%, black 62%, transparent 98%)",
          WebkitMaskImage: "radial-gradient(circle at 50% 50%, black 62%, transparent 98%)",
        }}
      />
    </div>
  );
}
