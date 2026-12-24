"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { useHydrationSafeReducedMotion } from "@/lib/use-reduced-motion";
import { animate } from "motion";
import {
  cancelFrame,
  frame,
  hover,
  motionValue,
  press,
  transformValue,
} from "motion-dom";
import { threeEffect } from "motion/three";
import * as THREE from "three/webgpu";
import {
  attribute,
  cos,
  mix,
  positionLocal,
  sin,
  time,
  uniform,
  vec3,
} from "three/tsl";

const LOGO_URL = "/brand/cas-logo.png";
const COLUMNS = 190;

type SampledPixel = {
  column: number;
  row: number;
  colour: [number, number, number];
};

function highResolutionMix(globeAmount: number) {
  const amount = Math.max(globeAmount, 0);
  const start = 0.005;
  const end = 0.035;
  const t = Math.min(1, Math.max(0, (amount - start) / (end - start)));
  return 1 - t * t * (3 - 2 * t);
}

function loadLogo(url: string) {
  return new Promise<{
    width: number;
    height: number;
    pixels: Uint8ClampedArray;
    map: THREE.Texture;
  }>((resolve, reject) => {
    const image = new window.Image();

    image.onload = () => {
      const source = document.createElement("canvas");
      source.width = image.naturalWidth;
      source.height = image.naturalHeight;

      const context = source.getContext("2d", { willReadFrequently: true });
      if (!context) {
        reject(new Error("No 2D context"));
        return;
      }

      context.drawImage(image, 0, 0);

      const map = new THREE.Texture(image);
      map.colorSpace = THREE.SRGBColorSpace;
      map.needsUpdate = true;

      resolve({
        width: source.width,
        height: source.height,
        pixels: context.getImageData(0, 0, source.width, source.height).data,
        map,
      });
    };

    image.onerror = () => reject(new Error("Could not load the logo"));
    image.src = url;
  });
}

function createParticles(photo: Awaited<ReturnType<typeof loadLogo>>) {
  const imageAspect = photo.width / photo.height;
  const rows = Math.round(COLUMNS / imageAspect);
  const colour = new THREE.Color();
  const samples: SampledPixel[] = [];

  // Keep only visible pixels so the transparent logo background
  // does not turn into a solid particle rectangle.
  for (let row = 0; row < rows; row += 1) {
    for (let column = 0; column < COLUMNS; column += 1) {
      const sampleX = Math.min(
        photo.width - 1,
        Math.floor(((column + 0.5) / COLUMNS) * photo.width),
      );
      const sampleY = Math.min(
        photo.height - 1,
        Math.floor(((row + 0.5) / rows) * photo.height),
      );
      const pixel = (sampleY * photo.width + sampleX) * 4;

      if (photo.pixels[pixel + 3] < 32) continue;

      colour.setRGB(
        photo.pixels[pixel] / 255,
        photo.pixels[pixel + 1] / 255,
        photo.pixels[pixel + 2] / 255,
        THREE.SRGBColorSpace,
      );

      samples.push({
        column,
        row,
        colour: [colour.r, colour.g, colour.b],
      });
    }
  }

  const count = samples.length;
  const imagePositions = new Float32Array(count * 3);
  const globePositions = new Float32Array(count * 3);
  const colours = new Float32Array(count * 3);
  const imageCoordinates = new Float32Array(count * 2);
  const phases = new Float32Array(count);
  const speeds = new Float32Array(count);

  for (let index = 0; index < count; index += 1) {
    const sample = samples[index];
    const offset = index * 3;

    colours[offset] = sample.colour[0];
    colours[offset + 1] = sample.colour[1];
    colours[offset + 2] = sample.colour[2];
    phases[index] = Math.random() * Math.PI * 2;
    speeds[index] = 0.7 + Math.random() * 0.35;

    const gridX = (sample.column + 0.5) / COLUMNS;
    const gridY = (sample.row + 0.5) / rows;
    imageCoordinates[index * 2] = gridX;
    imageCoordinates[index * 2 + 1] = 1 - gridY;
    imagePositions[offset] = gridX;
    imagePositions[offset + 1] = 1 - gridY;
    imagePositions[offset + 2] = 0;
  }

  const geometry = new THREE.InstancedBufferGeometry().copy(
    new THREE.PlaneGeometry(1, 1) as unknown as THREE.InstancedBufferGeometry,
  );
  geometry.instanceCount = count;
  geometry.setAttribute(
    "imagePosition",
    new THREE.InstancedBufferAttribute(imagePositions, 3),
  );
  geometry.setAttribute(
    "globePosition",
    new THREE.InstancedBufferAttribute(globePositions, 3),
  );
  geometry.setAttribute("colour", new THREE.InstancedBufferAttribute(colours, 3));
  geometry.setAttribute("phase", new THREE.InstancedBufferAttribute(phases, 1));
  geometry.setAttribute("speed", new THREE.InstancedBufferAttribute(speeds, 1));

  const imagePosition = attribute("imagePosition") as any;
  const spherePosition = attribute("globePosition") as any;
  const phase = attribute("phase") as any;
  const speed = attribute("speed") as any;
  const particleSize = uniform(new THREE.Vector2(0.01, 0.01));
  const turbulence = vec3(
    sin(time.mul(speed.add(0.6)).add(phase)).mul(0.045) as any,
    cos(time.mul(speed.add(0.37)).add(phase.mul(1.71))).mul(0.035) as any,
    sin(time.mul(speed.add(0.22)).add(phase.mul(2.13))).mul(0.045) as any,
  );
  const material = new THREE.MeshBasicNodeMaterial({ toneMapped: false });

  material.colorNode = attribute("colour") as any;
  const globe = uniform(1);
  const particleCenter = mix(
    imagePosition,
    spherePosition.add(turbulence),
    globe,
  );
  material.positionNode = particleCenter.add(
    vec3((positionLocal as any).xy.mul(particleSize), 0),
  ) as any;

  return {
    imageAspect,
    columns: COLUMNS,
    rows,
    particleSize,
    globe,
    imageCoordinates,
    object: new THREE.Mesh(geometry, material),
  };
}

function createLogoOverlay(photo: Awaited<ReturnType<typeof loadLogo>>) {
  const material = new THREE.MeshBasicMaterial({
    map: photo.map,
    toneMapped: false,
    transparent: true,
    depthWrite: false,
    depthTest: false,
    opacity: 0,
  });

  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), material);
  mesh.renderOrder = 1;
  return mesh;
}

function layoutParticles(
  particles: ReturnType<typeof createParticles>,
  logoMesh: THREE.Mesh,
  aspect: number,
) {
  const { columns, imageAspect, imageCoordinates, object, particleSize, rows } =
    particles;
  const imageHalfHeight = Math.min(0.72, (0.86 * aspect) / imageAspect);
  const imageHalfWidth = imageHalfHeight * imageAspect;
  const globeRadius = Math.min(0.73, aspect * 0.84);
  const position = object.geometry.getAttribute("imagePosition");
  const sphere = object.geometry.getAttribute("globePosition");
  const yaw = 2.2;
  const yawCos = Math.cos(yaw);
  const yawSin = Math.sin(yaw);
  const tilt = -0.28;

  for (let index = 0; index < position.count; index += 1) {
    const imageX = imageCoordinates[index * 2];
    const imageY = imageCoordinates[index * 2 + 1];
    const sphereY = 1 - (index / Math.max(position.count - 1, 1)) * 2;
    const ringRadius = Math.sqrt(Math.max(0, 1 - sphereY * sphereY));
    const angle = index * 2.39996323;
    const sphereX = Math.cos(angle) * ringRadius;
    const sphereZ = Math.sin(angle) * ringRadius;
    const spunX = sphereX * yawCos + sphereZ * yawSin;
    const spunZ = -sphereX * yawSin + sphereZ * yawCos;

    position.setXYZ(
      index,
      (imageX - 0.5) * imageHalfWidth * 2,
      (imageY - 0.5) * imageHalfHeight * 2,
      0,
    );
    sphere.setXYZ(
      index,
      spunX * globeRadius,
      (sphereY * Math.cos(tilt) - spunZ * Math.sin(tilt)) * globeRadius,
      (sphereY * Math.sin(tilt) + spunZ * Math.cos(tilt)) * globeRadius,
    );
  }

  position.needsUpdate = true;
  sphere.needsUpdate = true;
  particleSize.value.set(
    ((imageHalfWidth * 2) / columns) * 1.02,
    ((imageHalfHeight * 2) / rows) * 1.02,
  );
  logoMesh.scale.set(imageHalfWidth * 2, imageHalfHeight * 2, 1);
}

export function ThreeTslLogo() {
  const reduceMotion = useHydrationSafeReducedMotion();
  const [failed, setFailed] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = canvas?.parentElement;
    if (!canvas || !stage) return;

    const canvasEl = canvas;
    const stageEl = stage;
    let disposed = false;
    let stopHover: (() => void) | undefined;
    let stopPress: (() => void) | undefined;
    let renderProcess: ((data: { timestamp: number }) => void) | undefined;

    async function start() {
      const renderer = new THREE.WebGPURenderer({
        canvas: canvasEl,
        antialias: true,
        alpha: true,
        forceWebGL: true,
      });
      await renderer.init();
      if (disposed) return;

      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.setClearColor(0x000000, 0);

      const photo = await loadLogo(LOGO_URL);
      if (disposed) return;

      const particles = createParticles(photo);
      const logoMesh = createLogoOverlay(photo);
      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);

      scene.background = null;
      camera.position.z = 4;
      scene.add(particles.object);
      scene.add(logoMesh);


      const resize = () => {
        const width = Math.max(stageEl.clientWidth, 1);
        const height = Math.max(stageEl.clientHeight, 1);
        const aspect = width / height;

        renderer.setSize(width, height, false);
        camera.left = -aspect;
        camera.right = aspect;
        camera.top = 1;
        camera.bottom = -1;
        camera.updateProjectionMatrix();
        layoutParticles(particles, logoMesh, aspect);
      };

      const observer = new ResizeObserver(resize);
      observer.observe(stageEl);
      resize();

      const globeValue = motionValue(reduceMotion ? 0 : 1);
      const overlayMaterial = logoMesh.material as THREE.MeshBasicMaterial;

      threeEffect(particles.globe, { value: globeValue });
      threeEffect(overlayMaterial, {
        opacity: transformValue(() => highResolutionMix(globeValue.get())),
      });

      if (!reduceMotion) {
        stopHover = hover(canvasEl, () => {
          animate(globeValue, 0, {
            type: "spring",
            stiffness: 110,
            damping: 18,
            mass: 0.9,
          });

          return () => {
            animate(globeValue, 1, {
              type: "spring",
              stiffness: 70,
              damping: 16,
              mass: 1,
            });
          };
        });

        stopPress = press(canvasEl, () => {
          animate(globeValue, 0, {
            type: "spring",
            stiffness: 120,
            damping: 18,
            mass: 0.9,
          });

          return () => {
            animate(globeValue, 1, {
              type: "spring",
              stiffness: 70,
              damping: 16,
              mass: 1,
            });
          };
        });
      }

      const render = () => {
        if (disposed) return;
        renderer.render(scene, camera);
      };
      renderProcess = render;
      frame.render(render, true);

      canvasEl.dataset.ready = "true";

      return () => {
        observer.disconnect();
        stopHover?.();
        stopPress?.();
        if (renderProcess) cancelFrame(renderProcess);
        renderer.dispose();
      };
    }

    const cleanupPromise = start().catch((error) => {
      console.error(error);
      if (!disposed) setFailed(true);
    });

    return () => {
      disposed = true;
      void cleanupPromise.then((cleanup) => cleanup?.());
    };
  }, [reduceMotion]);

  return (
    <div className="mx-auto w-full max-w-[34rem]">
      <div className="relative mx-auto aspect-square w-full">
        <div
          className="pointer-events-none absolute inset-[8%] rounded-full bg-[radial-gradient(circle,rgba(242,201,76,0.18),rgba(110,171,93,0.08)_45%,transparent_70%)] blur-2xl"
          aria-hidden="true"
        />

        {failed ? (
          <div className="absolute inset-[10%] grid place-items-center rounded-full border border-line bg-paper/80">
            <Image
              src={LOGO_URL}
              alt="América Sustentable"
              width={272}
              height={267}
              className="w-3/4"
            />
          </div>
        ) : (
          <motion.div
            className="relative z-10 size-full"
            animate={reduceMotion ? undefined : { y: [0, -10, 0] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <canvas
              ref={canvasRef}
              role="button"
              tabIndex={0}
              aria-label="Pasa el cursor para formar el logo de América Sustentable"
              className="block size-full cursor-pointer touch-none"
            />
          </motion.div>
        )}
      </div>

      <div className="mt-4 flex flex-col items-center gap-2 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-line bg-paper/80 px-4 py-2 text-2xs font-semibold tracking-[0.14em] text-forest uppercase shadow-sm">
          <span className="size-1.5 rounded-full bg-lime-deep" />
          VII CIAS · 20—21 octubre 2027
        </span>
        <span className="hidden text-2xs text-muted sm:block">
          Pasa el cursor para formar el logo
        </span>
        <span className="text-2xs text-muted sm:hidden">
          Mantén presionado para formar el logo
        </span>
      </div>
    </div>
  );
}
