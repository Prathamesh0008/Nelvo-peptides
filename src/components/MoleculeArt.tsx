'use client';
 
import React, { useEffect, useRef } from 'react';
 
export interface MoleculeArtProps {

  /** Video path inside /public */

  videoSrc?: string;

  /** Playback speed multiplier (1.0 = normal, 0.75 = slower, 1.25–1.5 = faster) */

  playbackRate?: number;

  /** Smoke vapor strength (0 = off, 1 = balanced, 1.5 = richer) */

  smokeIntensity?: number;

  /** DNA height relative to hero section (1 = exact fit, 1.18 = slightly bigger) */

  dnaScale?: number;

  /** Extra zoom inside the video frame to hide thin baked-in black border lines */

  videoZoomCrop?: number;

  /** Horizontal offset from the right edge (e.g. "-2%", "0px", "6%") */

  dnaRightOffset?: string;

  /** Set false to compare raw video edges without blending/masks */

  blendEnabled?: boolean;

}
 
interface Particle {

  x: number;

  y: number;

  r: number;

  vx: number;

  vy: number;

  alpha: number;

  baseAlpha: number;

  phase: number;

  twinkleSpeed: number;

  kind: 'blue' | 'cyan' | 'white' | 'orange';

  isBokeh: boolean;

}
 
interface SmokePlume {

  x: number;

  y: number;

  scaleX: number;

  scaleY: number;

  vx: number;

  vy: number;

  angle: number;

  vAngle: number;

  alpha: number;

  baseAlpha: number;

  phase: number;

  pulseSpeed: number;

  spriteIndex: number;

}
 
const PARTICLE_COLORS: Record<Particle['kind'], [number, number, number]> = {

  blue: [34, 132, 255],

  cyan: [105, 204, 255],

  white: [220, 240, 255],

  orange: [255, 152, 68],

};
 
const SMOKE_PALETTES: Array<Array<[number, number, number, number]>> = [

  [

    [16, 98, 210, 0.28],

    [8, 52, 132, 0.16],

    [2, 18, 52, 0],

  ],

  [

    [32, 134, 238, 0.26],

    [12, 66, 154, 0.14],

    [3, 20, 56, 0],

  ],

  [

    [10, 74, 176, 0.3],

    [26, 118, 224, 0.15],

    [2, 16, 48, 0],

  ],

];
 
function mulberry32(seed: number) {

  let a = seed;

  return () => {

    a |= 0;

    a = (a + 0x6d2b79f5) | 0;

    let t = Math.imul(a ^ (a >>> 15), 1 | a);

    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;

    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;

  };

}
 
function createSmokeSprites(): HTMLCanvasElement[] {

  const size = 420;

  const center = size / 2;
 
  return SMOKE_PALETTES.map((stops, idx) => {

    const rand = mulberry32(1337 + idx * 7919);

    const offscreen = document.createElement('canvas');

    offscreen.width = size;

    offscreen.height = size;

    const octx = offscreen.getContext('2d');

    if (!octx) return offscreen;
 
    for (let s = 0; s < 3; s++) {

      const baseAngle = (s / 3) * Math.PI * 2 + rand() * 0.7;

      for (let i = 0; i < 14; i++) {

        const t = i / 13 - 0.5;

        const spread = size * (0.28 + rand() * 0.08);

        const curve = Math.sin(t * Math.PI * 2 + s) * size * 0.09;

        const px =

          center +

          Math.cos(baseAngle) * t * spread +

          Math.cos(baseAngle + Math.PI / 2) * curve +

          (rand() - 0.5) * size * 0.14;

        const py =

          center +

          Math.sin(baseAngle) * t * spread +

          Math.sin(baseAngle + Math.PI / 2) * curve +

          (rand() - 0.5) * size * 0.14;
 
        const dist = Math.hypot(px - center, py - center);

        const radius = Math.min(Math.max(24, center - dist - 8), size * (0.14 + rand() * 0.16));
 
        const grad = octx.createRadialGradient(px, py, 0, px, py, radius);

        const w = 0.65 + rand() * 0.55;

        grad.addColorStop(0, `rgba(${stops[0][0]},${stops[0][1]},${stops[0][2]},${(stops[0][3] * w).toFixed(3)})`);

        grad.addColorStop(0.48, `rgba(${stops[1][0]},${stops[1][1]},${stops[1][2]},${(stops[1][3] * w).toFixed(3)})`);

        grad.addColorStop(1, `rgba(${stops[2][0]},${stops[2][1]},${stops[2][2]},0)`);
 
        octx.fillStyle = grad;

        octx.beginPath();

        octx.arc(px, py, radius, 0, Math.PI * 2);

        octx.fill();

      }

    }

    return offscreen;

  });

}
 
function createBokehSprites(): Record<Particle['kind'], HTMLCanvasElement> {

  const size = 64;

  const half = size / 2;

  const sprites = {} as Record<Particle['kind'], HTMLCanvasElement>;
 
  (Object.keys(PARTICLE_COLORS) as Particle['kind'][]).forEach((kind) => {

    const [r, g, b] = PARTICLE_COLORS[kind];

    const offscreen = document.createElement('canvas');

    offscreen.width = size;

    offscreen.height = size;

    const octx = offscreen.getContext('2d');

    if (octx) {

      const grad = octx.createRadialGradient(half, half, 0, half, half, half);

      grad.addColorStop(0, `rgba(${r},${g},${b},0.95)`);

      grad.addColorStop(0.45, `rgba(${r},${g},${b},0.45)`);

      grad.addColorStop(1, `rgba(${r},${g},${b},0)`);

      octx.fillStyle = grad;

      octx.beginPath();

      octx.arc(half, half, half, 0, Math.PI * 2);

      octx.fill();

    }

    sprites[kind] = offscreen;

  });
 
  return sprites;

}
 
function createSmokePlumes(width: number, height: number, spriteCount: number): SmokePlume[] {

  const count = 9;

  return Array.from({ length: count }, (_, i) => {

    const baseSize = Math.max(width, height) * (0.42 + Math.random() * 0.28);

    const baseAlpha = 0.28 + Math.random() * 0.24;

    return {

      x: ((i + 0.5) / count) * width + (Math.random() - 0.5) * width * 0.14,

      y: height * (0.12 + Math.random() * 0.78),

      scaleX: baseSize * (1 + Math.random() * 0.55),

      scaleY: baseSize * (0.72 + Math.random() * 0.38),

      vx: (i % 2 === 0 ? 1 : -1) * (0.14 + Math.random() * 0.18),

      vy: (Math.random() - 0.5) * 0.14,

      angle: Math.random() * Math.PI * 2,

      vAngle: (i % 2 === 0 ? 1 : -1) * (0.0005 + Math.random() * 0.0008),

      alpha: baseAlpha,

      baseAlpha,

      phase: Math.random() * Math.PI * 2,

      pulseSpeed: 0.004 + Math.random() * 0.005,

      spriteIndex: i % spriteCount,

    };

  });

}
 
function createParticle(width: number, height: number): Particle {

  const roll = Math.random();

  let kind: Particle['kind'] = 'blue';

  if (roll > 0.87) kind = 'orange';

  else if (roll > 0.68) kind = 'white';

  else if (roll > 0.36) kind = 'cyan';
 
  const isBokeh = Math.random() > 0.62;

  const r = isBokeh ? 4 + Math.random() * 14 : 0.9 + Math.random() * 2.2;

  const baseAlpha = isBokeh ? 0.14 + Math.random() * 0.28 : 0.32 + Math.random() * 0.52;
 
  return {

    x: width * (Math.random() * 0.96),

    y: Math.random() * height,

    r,

    vx: (Math.random() - 0.5) * (isBokeh ? 0.15 : 0.2),

    vy: -0.08 - Math.random() * (isBokeh ? 0.16 : 0.24),

    alpha: baseAlpha,

    baseAlpha,

    phase: Math.random() * Math.PI * 2,

    twinkleSpeed: 0.01 + Math.random() * 0.02,

    kind,

    isBokeh,

  };

}
 
export default function MoleculeArt({

  videoSrc = '/videos/dna-helix.mp4',

  playbackRate = 1.0,

  smokeIntensity = 1.0,

  dnaScale = 1.18,

  videoZoomCrop = 1.0,

  dnaRightOffset = '-2%',

  blendEnabled = true,

  

}: MoleculeArtProps) {

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);

  const fgSmokeARef = useRef<HTMLDivElement | null>(null);

  const fgSmokeBRef = useRef<HTMLDivElement | null>(null);

  const smokeRef = useRef(smokeIntensity);
 
  useEffect(() => {

    smokeRef.current = smokeIntensity;

  }, [smokeIntensity]);
 
  useEffect(() => {

    const video = videoRef.current;

    if (!video) return;

    video.muted = true;

    video.defaultPlaybackRate = playbackRate;

    video.playbackRate = playbackRate;

    const p = video.play();

    if (p && typeof p.catch === 'function') p.catch(() => {});

  }, [videoSrc]);
 
  useEffect(() => {

    const video = videoRef.current;

    if (!video) return;

    video.defaultPlaybackRate = playbackRate;

    video.playbackRate = playbackRate;

  }, [playbackRate]);
 
  useEffect(() => {

    const canvas = canvasRef.current;

    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });

    if (!ctx) return;
 
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const smokeSprites = createSmokeSprites();

    const bokehSprites = createBokehSprites();
 
    if (fgSmokeARef.current && smokeSprites[0]) {

      fgSmokeARef.current.style.backgroundImage = `url(${smokeSprites[0].toDataURL('image/png')})`;

    }

    if (fgSmokeBRef.current && smokeSprites[1]) {

      fgSmokeBRef.current.style.backgroundImage = `url(${smokeSprites[1].toDataURL('image/png')})`;

    }
 
    let width = 0;

    let height = 0;

    let particles: Particle[] = [];

    let plumes: SmokePlume[] = [];

    let rafId = 0;

    let running = true;
 
    const resize = () => {

      const parent = canvas.parentElement;

      if (!parent) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      width = parent.clientWidth;

      height = parent.clientHeight;

      canvas.width = Math.max(1, Math.floor(width * dpr));

      canvas.height = Math.max(1, Math.floor(height * dpr));

      canvas.style.width = `${width}px`;

      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
 
      const count = Math.min(72, Math.max(32, Math.floor((width * height) / 22000)));

      particles = Array.from({ length: count }, () => createParticle(width, height));

      plumes = createSmokePlumes(width, height, smokeSprites.length);

    };
 
    const drawFrame = () => {

      if (!running) return;

      ctx.clearRect(0, 0, width, height);
 
      const smokeAmt = Math.max(0, smokeRef.current);

      if (smokeAmt > 0.01) {

        ctx.globalCompositeOperation = 'screen';

        for (let i = 0; i < plumes.length; i++) {

          const s = plumes[i];

          if (!reducedMotion) {

            s.x += s.vx;

            s.y += s.vy;

            s.angle += s.vAngle;

            s.phase += s.pulseSpeed;

            s.alpha = s.baseAlpha * (0.72 + 0.28 * Math.sin(s.phase));
 
            const wx = s.scaleX * 0.55;

            const wy = s.scaleY * 0.55;

            if (s.x > width + wx) s.x = -wx;

            if (s.x < -wx) s.x = width + wx;

            if (s.y > height + wy) s.y = -wy;

            if (s.y < -wy) s.y = height + wy;

          }
 
          ctx.save();

          ctx.globalAlpha = Math.min(0.85, s.alpha * smokeAmt);

          ctx.translate(s.x, s.y);

          ctx.rotate(s.angle);

          ctx.drawImage(smokeSprites[s.spriteIndex], -s.scaleX / 2, -s.scaleY / 2, s.scaleX, s.scaleY);

          ctx.restore();

        }

        ctx.globalCompositeOperation = 'source-over';

      }
 
      for (let i = 0; i < particles.length; i++) {

        const p = particles[i];

        if (!reducedMotion) {

          p.x += p.vx;

          p.y += p.vy;

          p.phase += p.twinkleSpeed;

          p.alpha = p.baseAlpha * (0.65 + 0.35 * Math.sin(p.phase));

          if (p.y < -p.r * 2) { p.y = height + p.r * 2; p.x = Math.random() * width; }

          if (p.x < -p.r * 2) p.x = width + p.r * 2;

          if (p.x > width + p.r * 2) p.x = -p.r * 2;

        }

        ctx.globalAlpha = p.alpha;

        if (p.isBokeh) {

          const d = p.r * 2;

          ctx.drawImage(bokehSprites[p.kind], p.x - p.r, p.y - p.r, d, d);

        } else {

          const [r, g, b] = PARTICLE_COLORS[p.kind];

          ctx.fillStyle = `rgb(${r},${g},${b})`;

          ctx.beginPath();

          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);

          ctx.fill();

        }

      }

      ctx.globalAlpha = 1;
 
      if (!reducedMotion && !document.hidden) rafId = requestAnimationFrame(drawFrame);

    };
 
    const onVis = () => {

      cancelAnimationFrame(rafId);

      if (!document.hidden && !reducedMotion && running) rafId = requestAnimationFrame(drawFrame);

    };
 
    resize();

    drawFrame();
 
    const ro = new ResizeObserver(() => {

      resize();

      if (reducedMotion || document.hidden) drawFrame();

    });

    if (canvas.parentElement) ro.observe(canvas.parentElement);

    document.addEventListener('visibilitychange', onVis);
 
    return () => {

      running = false;

      cancelAnimationFrame(rafId);

      ro.disconnect();

      document.removeEventListener('visibilitychange', onVis);

    };

  }, []);
 
  const edgeMask =

    'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 16%, black 34%, black 66%, rgba(0,0,0,0.45) 84%, transparent 100%)';

  const verticalMask =

    'linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)';
 
  return (
<div className="dna-bg-root" aria-hidden="true">

      {/* Base midnight blue glow */}
<div className="dna-bg-base" />
<div className="dna-bg-haze dna-haze-a" />
<div className="dna-bg-haze dna-haze-b" />
 
      {/* Full-width smoke vapor plumes + bokeh particles */}
<canvas ref={canvasRef} className="dna-bg-canvas" />
 
      {/* DNA video pinned right; mix-blend-mode lives on the masked wrapper */}
<div

        className="dna-video-wrap"

        style={{

          left:'75%',

          right: 'auto',

          transform:'translate(-50%, -50%)',

          height: `${Math.round(dnaScale * 100)}%`,

          mixBlendMode: blendEnabled ? 'screen' : 'normal',

          WebkitMaskImage: blendEnabled ? `${edgeMask}, ${verticalMask}` : 'none',

          WebkitMaskComposite: blendEnabled ? 'source-in' : undefined,

          maskImage: blendEnabled ? `${edgeMask}, ${verticalMask}` : 'none',

          maskComposite: blendEnabled ? 'intersect' : undefined,

        }}
>
<video

          ref={videoRef}

          src={videoSrc}

          autoPlay

          muted

          loop

          playsInline

          preload="auto"

          className="dna-video-el"

          style={{ transform: videoZoomCrop !== 1 ? `scale(${videoZoomCrop})` : undefined }}

        />
</div>
 
      {/* Foreground smoke wisps wrapping in front of the DNA & transition seam */}
<div

        ref={fgSmokeARef}

        className="dna-smoke-fg dna-smoke-fg-a"

        style={{ opacity: Math.min(0.65, 0.34 * Math.max(0, smokeIntensity)) }}

      />
<div

        ref={fgSmokeBRef}

        className="dna-smoke-fg dna-smoke-fg-b"

        style={{ opacity: Math.min(0.55, 0.26 * Math.max(0, smokeIntensity)) }}

      />
 
      {/* Soft left readability scrim */}
<div className="dna-left-scrim" />
 
      <style>{`

        .dna-bg-root {

          position: absolute;

          inset: 0;

          overflow: hidden;

          background: #010308;

          pointer-events: none;

          isolation: isolate;

        }

        .dna-bg-base {

          position: absolute;

          inset: 0;

          background: radial-gradient(

            ellipse 68% 85% at 80% 50%,

            rgba(12, 66, 148, 0.42) 0%,

            rgba(4, 24, 64, 0.24) 42%,

            rgba(1, 3, 8, 0.96) 80%

          );

        }

        .dna-bg-haze {

          position: absolute;

          inset: -10%;

          will-change: transform, opacity;

        }

        .dna-haze-a {

          background:

            radial-gradient(ellipse 46% 52% at 22% 38%, rgba(10, 62, 138, 0.26) 0%, rgba(5, 28, 70, 0.12) 45%, transparent 74%),

            radial-gradient(ellipse 40% 48% at 54% 72%, rgba(18, 92, 186, 0.22) 0%, transparent 70%);

          animation: dna-haze-drift 18s ease-in-out infinite, dna-haze-pulse 9s ease-in-out infinite;

        }

        .dna-haze-b {

          background:

            radial-gradient(ellipse 38% 45% at 72% 28%, rgba(28, 128, 224, 0.22) 0%, transparent 68%),

            radial-gradient(ellipse 30% 34% at 36% 80%, rgba(251, 146, 60, 0.05) 0%, transparent 70%);

          animation: dna-haze-drift 24s ease-in-out infinite reverse, dna-haze-pulse 11s ease-in-out infinite;

        }

        .dna-bg-canvas {

          position: absolute;

          inset: 0;

          z-index: 1;

        }

        .dna-video-wrap {

          position: absolute;

          top: 50%;

          transform: translateY(-50%);

          z-index: 2;

          aspect-ratio: 9 / 16;

          overflow: hidden;

        }

        .dna-video-el {

          width: 100%;

          height: 100%;

          object-fit: cover;

          display: block;

        }

        .dna-smoke-fg {

          position: absolute;

          z-index: 3;

          background-size: contain;

          background-position: center;

          background-repeat: no-repeat;

          mix-blend-mode: screen;

          will-change: transform;

        }

        .dna-smoke-fg-a {

          top: 8%;

          left: 22%;

          width: 70%;

          height: 88%;

          animation: dna-smoke-wrap-a 26s ease-in-out infinite;

        }

        .dna-smoke-fg-b {

          bottom: -10%;

          left: 4%;

          width: 64%;

          height: 84%;

          animation: dna-smoke-wrap-b 32s ease-in-out infinite;

        }

        .dna-left-scrim {

          position: absolute;

          inset: 0;

          z-index: 4;

          background: linear-gradient(

            to right,

            rgba(1, 3, 8, 0.44) 0%,

            rgba(1, 3, 8, 0.16) 38%,

            transparent 66%

          );

        }

        @keyframes dna-haze-drift {

          0%   { transform: translate3d(0%, 0%, 0) scale(1); }

          50%  { transform: translate3d(-2.5%, 2%, 0) scale(1.06); }

          100% { transform: translate3d(0%, 0%, 0) scale(1); }

        }

        @keyframes dna-haze-pulse {

          0%, 100% { opacity: 0.72; }

          50%      { opacity: 0.96; }

        }

        @keyframes dna-smoke-wrap-a {

          0%   { transform: translate3d(-6%, 4%, 0) rotate(0deg) scale(1); }

          50%  { transform: translate3d(8%, -5%, 0) rotate(14deg) scale(1.12); }

          100% { transform: translate3d(-6%, 4%, 0) rotate(0deg) scale(1); }

        }

        @keyframes dna-smoke-wrap-b {

          0%   { transform: translate3d(6%, -4%, 0) rotate(0deg) scale(1.08); }

          50%  { transform: translate3d(-7%, 6%, 0) rotate(-12deg) scale(0.96); }

          100% { transform: translate3d(6%, -4%, 0) rotate(0deg) scale(1.08); }

        }

        @media (max-width: 768px) {

          .dna-video-wrap { opacity: 0.55; }

        }

        @media (prefers-reduced-motion: reduce) {

          .dna-haze-a, .dna-haze-b, .dna-smoke-fg-a, .dna-smoke-fg-b {

            animation: none;

            will-change: auto;

          }

        }

      `}</style>
</div>

  );

}
 