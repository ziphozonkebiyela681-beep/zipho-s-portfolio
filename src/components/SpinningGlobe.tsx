import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';

interface SpinningGlobeProps {
  initialPhase?: number;
  label?: string;
}

const GLOBE_SRC = '/assets/aistudio/globe_isolated.png';
const TEX_SIZE = 256;
const RENDER_SIZE = 112;
const AXIAL_TILT = (16 * Math.PI) / 180;
const COS_TILT = Math.cos(AXIAL_TILT);
const SIN_TILT = Math.sin(AXIAL_TILT);

interface GlobeTexture {
  data: Uint8ClampedArray;
  size: number;
}

let cachedTexturePromise: Promise<GlobeTexture> | null = null;

function loadGlobeTexture(): Promise<GlobeTexture> {
  if (cachedTexturePromise) return cachedTexturePromise;

  cachedTexturePromise = new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.referrerPolicy = 'no-referrer';
    img.onload = () => {
      const offscreen = document.createElement('canvas');
      offscreen.width = TEX_SIZE;
      offscreen.height = TEX_SIZE;
      const ctx = offscreen.getContext('2d');
      if (!ctx) {
        reject(new Error('2D context unavailable'));
        return;
      }
      ctx.drawImage(img, 0, 0, TEX_SIZE, TEX_SIZE);
      const imgData = ctx.getImageData(0, 0, TEX_SIZE, TEX_SIZE);
      resolve({ data: imgData.data, size: TEX_SIZE });
    };
    img.onerror = () => reject(new Error('Failed to load globe texture'));
    img.src = GLOBE_SRC;
  });

  return cachedTexturePromise;
}

export function SpinningGlobe({
  initialPhase = 0,
  label = 'Roderick and Ellen rotating globe',
}: SpinningGlobeProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [fallbackImage, setFallbackImage] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      setFallbackImage(true);
      return;
    }

    let cancelled = false;
    let rafId = 0;
    let angle = initialPhase;
    let lastTime = performance.now();

    const frame = ctx.createImageData(RENDER_SIZE, RENDER_SIZE);
    const out = frame.data;
    const half = RENDER_SIZE / 2;
    const radius = half - 2;

    // Precompute sphere geometry per pixel once for fast 60fps updates
    const count = RENDER_SIZE * RENDER_SIZE;
    const insideMask = new Uint8Array(count);
    const alphaMask = new Uint8ClampedArray(count);
    const nxArr = new Float32Array(count);
    const nyArr = new Float32Array(count);
    const nzArr = new Float32Array(count);
    const latArr = new Float32Array(count);
    const cosLatArr = new Float32Array(count);
    const baseLonArr = new Float32Array(count);
    const shadeArr = new Float32Array(count);

    for (let py = 0; py < RENDER_SIZE; py++) {
      for (let px = 0; px < RENDER_SIZE; px++) {
        const idx = py * RENDER_SIZE + px;
        const dx = (px + 0.5 - half) / radius;
        const dy = (py + 0.5 - half) / radius;
        const r2 = dx * dx + dy * dy;

        if (r2 > 1.03) continue;

        const dist = Math.sqrt(r2);
        const edgeAlpha =
          dist <= 0.97 ? 255 : Math.max(0, Math.min(255, Math.round((1.015 - dist) / 0.045 * 255)));
        if (edgeAlpha <= 0) continue;

        const clampedR2 = Math.min(0.9999, r2);
        const dz = Math.sqrt(1 - clampedR2);

        // Apply subtle Earth axial tilt
        const tx = dx * COS_TILT - dy * SIN_TILT;
        const ty = dx * SIN_TILT + dy * COS_TILT;
        const tz = dz;

        const lat = Math.asin(Math.max(-1, Math.min(1, ty)));
        const cosLat = Math.cos(lat);
        const baseLon = Math.atan2(tx, tz);

        // Soft 3D spherical lighting from upper-left-front
        const lambert = Math.max(0.28, -0.35 * dx - 0.38 * dy + 0.85 * dz);
        const rim = Math.pow(1 - dz, 2.2) * 0.16;

        insideMask[idx] = 1;
        alphaMask[idx] = edgeAlpha;
        nxArr[idx] = dx;
        nyArr[idx] = dy;
        nzArr[idx] = dz;
        latArr[idx] = lat;
        cosLatArr[idx] = cosLat;
        baseLonArr[idx] = baseLon;
        shadeArr[idx] = Math.min(1.18, 0.72 + lambert * 0.42 + rim);
      }
    }

    loadGlobeTexture()
      .then((tex) => {
        if (cancelled) return;
        const src = tex.data;
        const texSize = tex.size;
        const texHalf = texSize * 0.5;
        const texScale = texSize * 0.455;
        const PI = Math.PI;
        const TWO_PI = PI * 2;
        const HALF_PI = PI * 0.5;

        const renderFrame = (currentAngle: number) => {
          for (let i = 0; i < count; i++) {
            if (!insideMask[i]) continue;

            // Wrap longitude cleanly across front and back hemispheres
            let lon = (baseLonArr[i] - currentAngle) % TWO_PI;
            if (lon < -PI) lon += TWO_PI;
            if (lon > PI) lon -= TWO_PI;

            let mappedLon = lon;
            if (mappedLon > HALF_PI) {
              mappedLon = mappedLon - PI;
            } else if (mappedLon < -HALF_PI) {
              mappedLon = mappedLon + PI;
            }

            // Gently blend near the 90-degree horizon seam
            const u = 0.5 + 0.455 * cosLatArr[i] * Math.sin(mappedLon);
            const v = 0.5 + 0.455 * Math.sin(latArr[i]);

            const sx = Math.max(0, Math.min(texSize - 1, Math.round(u * texSize)));
            const sy = Math.max(0, Math.min(texSize - 1, Math.round(v * texSize)));

            // Normalize original baked-in rim shading from source image
            const sdx = (sx - texHalf) / texScale;
            const sdy = (sy - texHalf) / texScale;
            const sr2 = Math.min(0.92, sdx * sdx + sdy * sdy);
            const unshade = 1 / Math.max(0.55, Math.sqrt(1 - 0.5 * sr2));

            const srcIdx = (sy * texSize + sx) * 4;
            const dstIdx = i * 4;
            const light = shadeArr[i] * unshade * 0.88;

            out[dstIdx] = Math.min(255, src[srcIdx] * light);
            out[dstIdx + 1] = Math.min(255, src[srcIdx + 1] * light);
            out[dstIdx + 2] = Math.min(255, src[srcIdx + 2] * light);
            out[dstIdx + 3] = alphaMask[i];
          }

          ctx.putImageData(frame, 0, 0);
        };

        renderFrame(angle);

        if (prefersReducedMotion) return;

        const tick = (now: number) => {
          if (cancelled) return;
          const dt = Math.min(0.05, (now - lastTime) / 1000);
          lastTime = now;
          angle = (angle + dt * 0.85) % (Math.PI * 2);
          renderFrame(angle);
          rafId = window.requestAnimationFrame(tick);
        };

        rafId = window.requestAnimationFrame(tick);
      })
      .catch(() => {
        if (!cancelled) {
          setFallbackImage(true);
        }
      });

    return () => {
      cancelled = true;
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [initialPhase, prefersReducedMotion]);

  if (fallbackImage) {
    return (
      <img
        src={GLOBE_SRC}
        alt={label}
        referrerPolicy="no-referrer"
        className="w-11 h-11 sm:w-14 sm:h-14 rounded-full object-contain shrink-0 drop-shadow-[0_6px_14px_rgba(0,0,0,0.75)]"
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      width={RENDER_SIZE}
      height={RENDER_SIZE}
      aria-label={label}
      role="img"
      className="w-11 h-11 sm:w-14 sm:h-14 shrink-0 drop-shadow-[0_6px_14px_rgba(0,0,0,0.75)]"
    />
  );
}
