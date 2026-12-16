import { useEffect, useRef, type PointerEvent } from 'react';
import { useReducedMotion } from 'motion/react';

interface ParticlePortraitProps {
  profilePic: string;
  alt: string;
}

interface Particle {
  x: number;
  y: number;
  originX: number;
  originY: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  alpha: number;
  phase: number;
}

export default function ParticlePortrait({ profilePic, alt }: ParticlePortraitProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const maskLayerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const pointerRef = useRef<{
    x: number;
    y: number;
    smoothX: number;
    smoothY: number;
    active: boolean;
    intensity: number;
  }>({
    x: 0,
    y: 0,
    smoothX: 0,
    smoothY: 0,
    active: false,
    intensity: 0,
  });

  const wakeLoopRef = useRef<(() => void) | null>(null);
  const shouldReduceMotion = Boolean(useReducedMotion());

  useEffect(() => {
    if (shouldReduceMotion) return;

    const canvas = canvasRef.current;
    const container = containerRef.current;
    const maskLayer = maskLayerRef.current;
    if (!canvas || !container || !maskLayer) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let isRunning = false;
    let isDisposed = false;
    let particles: Particle[] = [];
    let viewWidth = 0;
    let viewHeight = 0;

    const img = new Image();
    img.src = profilePic;

    const clearVisualOverlay = () => {
      if (viewWidth > 0 && viewHeight > 0) {
        ctx.clearRect(0, 0, viewWidth, viewHeight);
      }
      maskLayer.style.maskImage = '';
      maskLayer.style.webkitMaskImage = '';
    };

    const buildParticles = () => {
      if (isDisposed || !img.complete || img.naturalWidth === 0) return;

      const rect = container.getBoundingClientRect();
      const width = Math.max(260, Math.round(rect.width));
      const height = Math.max(340, Math.round(rect.height));
      viewWidth = width;
      viewHeight = height;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const offscreen = document.createElement('canvas');
      offscreen.width = width;
      offscreen.height = height;
      const offCtx = offscreen.getContext('2d');
      if (!offCtx) return;

      const imgAspect = img.naturalWidth / img.naturalHeight;
      const boxAspect = width / height;
      let drawW = width;
      let drawH = height;
      let drawX = 0;
      const drawY = 0;

      if (imgAspect > boxAspect) {
        drawH = height;
        drawW = height * imgAspect;
        drawX = (width - drawW) / 2;
      } else {
        drawW = width;
        drawH = width / imgAspect;
      }

      offCtx.clearRect(0, 0, width, height);
      offCtx.drawImage(img, drawX, drawY, drawW, drawH);

      const imageData = offCtx.getImageData(0, 0, width, height).data;
      const nextParticles: Particle[] = [];
      const gap = 3;

      for (let y = 0; y < height; y += gap) {
        const yNorm = y / height;
        const bottomFade = yNorm > 0.64 ? Math.max(0, 1 - (yNorm - 0.64) / 0.35) : 1;
        if (bottomFade <= 0.04) continue;

        for (let x = 0; x < width; x += gap) {
          const idx = (y * width + x) * 4;
          const a = imageData[idx + 3];
          if (a < 38) continue;

          const xNorm = Math.abs(x / width - 0.5) * 2;
          const sideFade = xNorm > 0.7 ? Math.max(0, 1 - (xNorm - 0.7) / 0.3) : 1;
          const combinedAlpha = (a / 255) * bottomFade * sideFade;
          if (combinedAlpha <= 0.06) continue;

          const r = imageData[idx];
          const g = imageData[idx + 1];
          const b = imageData[idx + 2];

          // Start cleanly at exact photo origin — zero distortion when cursor is away
          nextParticles.push({
            x,
            y,
            originX: x,
            originY: y,
            vx: 0,
            vy: 0,
            color: `rgb(${r},${g},${b})`,
            size: 2.75,
            alpha: combinedAlpha,
            phase: Math.random() * Math.PI * 2,
          });
        }
      }

      particles = nextParticles;
      clearVisualOverlay();
    };

    img.onload = buildParticles;
    if (img.complete) buildParticles();

    const resizeObserver = new ResizeObserver(() => buildParticles());
    resizeObserver.observe(container);

    let time = 0;

    const step = () => {
      if (isDisposed) return;

      const pointer = pointerRef.current;
      const targetIntensity = pointer.active ? 1 : 0;
      pointer.intensity += (targetIntensity - pointer.intensity) * (pointer.active ? 0.22 : 0.14);

      if (pointer.active) {
        pointer.smoothX += (pointer.x - pointer.smoothX) * 0.28;
        pointer.smoothY += (pointer.y - pointer.smoothY) * 0.28;
      }

      time += 0.045;
      ctx.clearRect(0, 0, viewWidth, viewHeight);

      const activeRadius = 112;
      const activeRadiusSq = activeRadius * activeRadius;
      const revealRadius = activeRadius * Math.min(1, pointer.intensity * 1.15);
      const revealRadiusSq = revealRadius * revealRadius;

      // Localized smooth mask on the original sharp photo ONLY under/around the active cursor
      if (pointer.intensity > 0.02) {
        const holeRadius = Math.round(115 * pointer.intensity);
        const maskValue = `radial-gradient(circle ${holeRadius}px at ${pointer.smoothX.toFixed(1)}px ${pointer.smoothY.toFixed(1)}px, rgba(0,0,0,0.06) 0%, rgba(0,0,0,0.28) 42%, rgba(0,0,0,0.86) 76%, #000 100%)`;
        maskLayer.style.maskImage = maskValue;
        maskLayer.style.webkitMaskImage = maskValue;
      } else {
        maskLayer.style.maskImage = '';
        maskLayer.style.webkitMaskImage = '';
      }

      let anyMoving = false;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        const dxCursor = p.originX - pointer.smoothX;
        const dyCursor = p.originY - pointer.smoothY;
        const cursorDistSq = dxCursor * dxCursor + dyCursor * dyCursor;

        // Apply swirl + repulsion forces only while cursor is active near this particle
        if (pointer.active && cursorDistSq < activeRadiusSq) {
          const dist = Math.max(6, Math.sqrt(cursorDistSq));
          const falloff = 1 - dist / activeRadius;
          const dirX = (p.x - pointer.smoothX) / Math.max(6, Math.hypot(p.x - pointer.smoothX, p.y - pointer.smoothY));
          const dirY = (p.y - pointer.smoothY) / Math.max(6, Math.hypot(p.x - pointer.smoothX, p.y - pointer.smoothY));

          // Radial push + tangential vortex swirl + delicate organic shimmer
          const pushForce = falloff * falloff * 5.2;
          const swirlForce = falloff * 2.1;
          const jitter = Math.sin(time * 2.2 + p.phase) * falloff * 1.15;

          p.vx += dirX * pushForce - dirY * swirlForce + Math.cos(p.phase + time) * jitter;
          p.vy += dirY * pushForce + dirX * swirlForce + Math.sin(p.phase + time) * jitter;
        }

        // Elastic spring back to exact original pixel
        const springPull = pointer.active ? 0.11 : 0.17;
        const damping = pointer.active ? 0.81 : 0.78;
        p.vx += (p.originX - p.x) * springPull;
        p.vy += (p.originY - p.y) * springPull;
        p.vx *= damping;
        p.vy *= damping;

        p.x += p.vx;
        p.y += p.vy;

        const dispX = p.x - p.originX;
        const dispY = p.y - p.originY;
        const dispSq = dispX * dispX + dispY * dispY;
        const velSq = p.vx * p.vx + p.vy * p.vy;

        const inRevealZone = pointer.intensity > 0.04 && cursorDistSq < revealRadiusSq;
        const isDisplaced = dispSq > 0.14 || velSq > 0.03;

        if (isDisplaced) {
          anyMoving = true;
        } else if (!pointer.active && pointer.intensity <= 0.02) {
          // Snap cleanly to origin when settled
          p.x = p.originX;
          p.y = p.originY;
          p.vx = 0;
          p.vy = 0;
        }

        // Draw ONLY where the photo is dissolved by the cursor or while particles are in motion
        if (inRevealZone || isDisplaced) {
          const disp = isDisplaced ? Math.sqrt(dispSq) : 0;
          const boostSize = p.size + Math.min(1.4, disp * 0.035);
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.fillRect(
            p.x - boostSize * 0.5,
            p.y - boostSize * 0.5,
            boostSize,
            boostSize
          );
        }
      }

      ctx.globalAlpha = 1;

      if (pointer.active || pointer.intensity > 0.02 || anyMoving) {
        rafId = requestAnimationFrame(step);
      } else {
        isRunning = false;
        clearVisualOverlay();
      }
    };

    const ensureRunning = () => {
      if (!isRunning && !isDisposed) {
        isRunning = true;
        rafId = requestAnimationFrame(step);
      }
    };

    wakeLoopRef.current = ensureRunning;

    return () => {
      isDisposed = true;
      wakeLoopRef.current = null;
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      clearVisualOverlay();
    };
  }, [profilePic, shouldReduceMotion]);

  const updatePointer = (e: PointerEvent<HTMLDivElement>, snapSmooth = false) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    pointerRef.current.x = x;
    pointerRef.current.y = y;
    if (snapSmooth || !pointerRef.current.active) {
      pointerRef.current.smoothX = x;
      pointerRef.current.smoothY = y;
    }
    pointerRef.current.active = true;
    wakeLoopRef.current?.();
  };

  const handlePointerEnter = (e: PointerEvent<HTMLDivElement>) => {
    updatePointer(e, true);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    updatePointer(e, false);
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
    wakeLoopRef.current?.();
  };

  return (
    <div
      ref={containerRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerCancel={handlePointerLeave}
      className="relative w-full h-full select-none cursor-crosshair"
    >
      {/* Original crisp portrait: 100% sharp when cursor is away; locally masked only under active hover */}
      <div ref={maskLayerRef} className="w-full h-full pointer-events-none">
        <img
          src={profilePic}
          alt={alt}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-top hero-photo-feather pointer-events-none"
        />
      </div>

      {/* Interactive particle burst & swirl layer rendered only on hover/return */}
      {!shouldReduceMotion && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none"
        />
      )}
    </div>
  );
}
