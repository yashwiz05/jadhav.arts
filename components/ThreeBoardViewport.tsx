'use client';

import {
  useEffect,
  useRef,
  useState,
  type MutableRefObject,
  type PointerEvent,
} from 'react';
import * as THREE from 'three';

export interface BoardViewportConfig {
  formatId: 'shop-led' | 'nameplate' | 'vehicle-plate' | 'canvas-frame' | 'radium-decal';
  mainText: string;
  subText: string;
  fontFamily: string;
  textColor: string;
  subColor: string;
  bgColorTop: string;
  bgColorBottom: string;
  borderColor: string;
  widthVal: number;
  heightVal: number;
  ledOn: boolean;
  glowHex: string;
  viewAngle: 'front' | 'angle' | 'side';
}

export interface BoardViewportHandle {
  exportPng: () => string | null;
}

function paintBoardTexture(cfg: BoardViewportConfig): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = 1280;
  const ratio = Math.max(0.32, Math.min(1.15, cfg.heightVal / Math.max(1, cfg.widthVal)));
  canvas.height = Math.round(1280 * ratio);
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  const w = canvas.width;
  const h = canvas.height;

  // Background gradient
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, cfg.bgColorTop);
  grad.addColorStop(1, cfg.bgColorBottom);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Subtle surface grain
  if (cfg.formatId === 'canvas-frame') {
    ctx.strokeStyle = 'rgba(255,255,255,0.035)';
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 12) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += 12) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
  }

  // Vehicle plate left IND strip
  let textCenterX = w / 2;
  let availWidth = w * 0.82;
  if (cfg.formatId === 'vehicle-plate') {
    const stripW = Math.round(w * 0.11);
    const sGrad = ctx.createLinearGradient(0, 0, 0, h);
    sGrad.addColorStop(0, '#0E43A0');
    sGrad.addColorStop(1, '#092B68');
    ctx.fillStyle = sGrad;
    ctx.fillRect(0, 0, stripW, h);

    ctx.strokeStyle = 'rgba(255,255,255,0.65)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(stripW / 2, h * 0.24, Math.min(stripW, h) * 0.14, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 34px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('IND', stripW / 2, h * 0.56);

    ctx.fillStyle = '#D4B475';
    ctx.fillRect(stripW * 0.24, h * 0.78, stripW * 0.52, Math.max(8, h * 0.04));

    textCenterX = stripW + (w - stripW) / 2;
    availWidth = (w - stripW) * 0.84;

    // Screw caps
    ctx.fillStyle = '#B8B5AC';
    ctx.beginPath();
    ctx.arc(stripW + 40, 38, 11, 0, Math.PI * 2);
    ctx.arc(w - 40, 38, 11, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Inner architectural border
    ctx.strokeStyle = cfg.borderColor;
    ctx.globalAlpha = 0.55;
    ctx.lineWidth = cfg.formatId === 'canvas-frame' ? 6 : 3;
    const inset = cfg.formatId === 'radium-decal' ? 28 : 34;
    ctx.strokeRect(inset, inset, w - inset * 2, h - inset * 2);
    ctx.globalAlpha = 1;
  }

  // Nameplate standoff circles
  if (cfg.formatId === 'nameplate') {
    const pad = 54;
    const corners = [
      [pad, pad],
      [w - pad, pad],
      [pad, h - pad],
      [w - pad, h - pad],
    ];
    corners.forEach(([cx, cy]) => {
      const rg = ctx.createRadialGradient(cx - 5, cy - 5, 2, cx, cy, 18);
      rg.addColorStop(0, '#FFFFFF');
      rg.addColorStop(0.6, '#C8C5BC');
      rg.addColorStop(1, '#4C505A');
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.arc(cx, cy, 16, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  // Dynamic font fitting for main text
  const main = (cfg.mainText || 'JADHAV ARTS').trim();
  const baseFontSize = Math.round(h * (cfg.formatId === 'vehicle-plate' ? 0.34 : 0.25));
  let fontSize = Math.max(40, Math.min(132, baseFontSize));
  ctx.font = `800 ${fontSize}px ${cfg.fontFamily}`;
  let measured = ctx.measureText(main).width;
  while (measured > availWidth && fontSize > 32) {
    fontSize -= 4;
    ctx.font = `800 ${fontSize}px ${cfg.fontFamily}`;
    measured = ctx.measureText(main).width;
  }

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // LED glow halo around text
  if (cfg.ledOn && cfg.formatId !== 'vehicle-plate' && cfg.formatId !== 'canvas-frame') {
    ctx.shadowColor = cfg.glowHex;
    ctx.shadowBlur = 32;
  } else {
    ctx.shadowColor = 'rgba(0,0,0,0.4)';
    ctx.shadowBlur = 6;
    ctx.shadowOffsetY = 3;
  }

  ctx.fillStyle = cfg.textColor;
  const mainY = cfg.subText.trim() ? h * 0.44 : h * 0.5;
  ctx.fillText(main, textCenterX, mainY);

  // Reset shadow
  ctx.shadowColor = 'transparent';
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;

  // Accent bar + subtitle
  if (cfg.subText.trim()) {
    const barW = Math.min(180, w * 0.16);
    ctx.fillStyle =
      cfg.ledOn && cfg.formatId !== 'vehicle-plate' && cfg.formatId !== 'canvas-frame'
        ? cfg.glowHex
        : cfg.borderColor;
    ctx.fillRect(textCenterX - barW / 2, h * 0.61, barW, 4);

    const subSize = Math.max(18, Math.min(34, Math.round(h * 0.068)));
    ctx.font = `700 ${subSize}px "JetBrains Mono", monospace`;
    ctx.fillStyle = cfg.subColor;
    ctx.fillText(cfg.subText.trim().slice(0, 48), textCenterX, h * 0.72, availWidth);
  }

  return canvas;
}

export default function ThreeBoardViewport({
  config,
  exportFnRef,
}: {
  config: BoardViewportConfig;
  exportFnRef: MutableRefObject<(() => string | null) | null>;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const groupRef = useRef<THREE.Group | null>(null);
  const frontMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const rimMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const haloLightRef = useRef<THREE.PointLight | null>(null);
  const haloPlaneMatRef = useRef<THREE.MeshBasicMaterial | null>(null);
  const targetRotRef = useRef({ x: -0.06, y: 0.24 });
  const dragRef = useRef<{ active: boolean; x: number; y: number }>({
    active: false,
    x: 0,
    y: 0,
  });
  const [webglSupported] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    try {
      const testCanvas = document.createElement('canvas');
      return Boolean(
        testCanvas.getContext('webgl2') || testCanvas.getContext('webgl')
      );
    } catch {
      return false;
    }
  });

  useEffect(() => {
    exportFnRef.current = () => {
      if (rendererRef.current) {
        return rendererRef.current.domElement.toDataURL('image/png');
      }
      return paintBoardTexture(config).toDataURL('image/png');
    };
    return () => {
      exportFnRef.current = null;
    };
  }, [config, exportFnRef]);

    // Update angle preset smoothly
    useEffect(() => {
      if (config.viewAngle === 'front') {
        targetRotRef.current = { x: 0, y: 0 };
      } else if (config.viewAngle === 'side') {
        targetRotRef.current = { x: -0.04, y: -0.58 };
      } else {
        targetRotRef.current = { x: -0.08, y: 0.28 };
      }
    }, [config.viewAngle]);

    // Initialize Three.js scene once
    useEffect(() => {
      if (!webglSupported) return;
      const container = containerRef.current;
      if (!container) return;

      let renderer: THREE.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          preserveDrawingBuffer: true,
        });
      } catch {
        return;
      }

      rendererRef.current = renderer;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(container.clientWidth || 640, container.clientHeight || 420);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.08;
      container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        34,
        (container.clientWidth || 640) / (container.clientHeight || 420),
        0.1,
        100
      );
      camera.position.set(0, 0.1, 6.2);

      // Studio lighting
      const ambient = new THREE.AmbientLight(0xffffff, 0.85);
      scene.add(ambient);

      const keyLight = new THREE.DirectionalLight(0xfff5e4, 1.45);
      keyLight.position.set(4, 5, 6);
      scene.add(keyLight);

      const fillLight = new THREE.DirectionalLight(0xcbd5e1, 0.55);
      fillLight.position.set(-5, -2, 3);
      scene.add(fillLight);

      const haloLight = new THREE.PointLight(0xff5a00, 6, 8);
      haloLight.position.set(0, 0, -0.55);
      scene.add(haloLight);
      haloLightRef.current = haloLight;

      const boardGroup = new THREE.Group();
      scene.add(boardGroup);
      groupRef.current = boardGroup;

      // Backlit wall glow plane
      const haloPlaneMat = new THREE.MeshBasicMaterial({
        color: 0xff5a00,
        transparent: true,
        opacity: 0.24,
      });
      haloPlaneMatRef.current = haloPlaneMat;
      const haloPlane = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 2.5), haloPlaneMat);
      haloPlane.position.z = -0.32;
      boardGroup.add(haloPlane);

      // Signboard body slab
      const rimMat = new THREE.MeshStandardMaterial({
        color: 0xd4b475,
        metalness: 0.65,
        roughness: 0.3,
      });
      rimMatRef.current = rimMat;

      const frontMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        metalness: 0.12,
        roughness: 0.36,
      });
      frontMatRef.current = frontMat;

      const slabGeo = new THREE.BoxGeometry(3.8, 1.9, 0.22);
      const slab = new THREE.Mesh(slabGeo, [
        rimMat,
        rimMat,
        rimMat,
        rimMat,
        frontMat,
        rimMat,
      ]);
      slab.name = 'slab';
      boardGroup.add(slab);

      const handleResize = () => {
        if (!container) return;
        const w = container.clientWidth || 640;
        const h = container.clientHeight || 420;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      const resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(container);

      let animId = 0;
      const animate = () => {
        animId = requestAnimationFrame(animate);
        if (groupRef.current) {
          groupRef.current.rotation.x +=
            (targetRotRef.current.x - groupRef.current.rotation.x) * 0.08;
          groupRef.current.rotation.y +=
            (targetRotRef.current.y - groupRef.current.rotation.y) * 0.08;
        }
        renderer.render(scene, camera);
      };
      animate();

      return () => {
        cancelAnimationFrame(animId);
        resizeObserver.disconnect();
        slabGeo.dispose();
        frontMat.map?.dispose();
        frontMat.dispose();
        rimMat.dispose();
        haloPlaneMat.dispose();
        haloPlane.geometry.dispose();
        renderer.dispose();
        if (container.contains(renderer.domElement)) {
          container.removeChild(renderer.domElement);
        }
        rendererRef.current = null;
      };
    }, [webglSupported]);

    // Update texture, proportions & lighting whenever user adjusts customiser
    useEffect(() => {
      const group = groupRef.current;
      const frontMat = frontMatRef.current;
      const rimMat = rimMatRef.current;
      const haloLight = haloLightRef.current;
      const haloPlaneMat = haloPlaneMatRef.current;
      if (!group || !frontMat || !rimMat || !haloLight || !haloPlaneMat) return;

      const canvas = paintBoardTexture(config);
      const texture = new THREE.CanvasTexture(canvas);
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = 4;

      frontMat.map?.dispose();
      frontMat.map = texture;
      frontMat.emissive = new THREE.Color(
        config.ledOn && config.formatId !== 'vehicle-plate' && config.formatId !== 'canvas-frame'
          ? config.glowHex
          : '#000000'
      );
      frontMat.emissiveIntensity = config.ledOn ? 0.08 : 0;
      frontMat.needsUpdate = true;

      rimMat.color = new THREE.Color(config.borderColor);
      rimMat.roughness = config.formatId === 'canvas-frame' ? 0.65 : 0.28;
      rimMat.metalness = config.formatId === 'canvas-frame' ? 0.15 : 0.68;

      const ratio = Math.max(0.32, Math.min(1.1, config.heightVal / Math.max(1, config.widthVal)));
      const slab = group.getObjectByName('slab') as THREE.Mesh | undefined;
      if (slab) {
        slab.scale.set(1, ratio / 0.5, config.formatId === 'radium-decal' ? 0.25 : 1);
      }

      const showGlow =
        config.ledOn && config.formatId !== 'vehicle-plate' && config.formatId !== 'canvas-frame';
      haloLight.color = new THREE.Color(config.glowHex);
      haloLight.intensity = showGlow ? 10 : 0;
      haloPlaneMat.color = new THREE.Color(config.glowHex);
      haloPlaneMat.opacity = showGlow ? 0.26 : 0;
    }, [config]);

    const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
      dragRef.current = { active: true, x: e.clientX, y: e.clientY };
      e.currentTarget.setPointerCapture(e.pointerId);
    };
    const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
      if (!dragRef.current.active) return;
      const dx = e.clientX - dragRef.current.x;
      const dy = e.clientY - dragRef.current.y;
      dragRef.current.x = e.clientX;
      dragRef.current.y = e.clientY;
      targetRotRef.current = {
        x: Math.max(-0.65, Math.min(0.65, targetRotRef.current.x + dy * 0.008)),
        y: Math.max(-1.0, Math.min(1.0, targetRotRef.current.y + dx * 0.01)),
      };
    };
    const onPointerUp = () => {
      dragRef.current.active = false;
    };

    if (!webglSupported) {
      return (
        <div
          className="flex h-full min-h-[300px] w-full items-center justify-center p-6"
          style={{ perspective: '1100px' }}
        >
          <div
            className="w-full max-w-[520px] rounded-2xl border-4 px-8 py-12 text-center shadow-2xl"
            style={{
              background: `linear-gradient(145deg, ${config.bgColorTop}, ${config.bgColorBottom})`,
              borderColor: config.borderColor,
              boxShadow:
                config.ledOn && config.formatId !== 'vehicle-plate'
                  ? `0 0 42px -6px ${config.glowHex}, 0 28px 56px -18px rgba(0,0,0,0.85)`
                  : '0 28px 56px -18px rgba(0,0,0,0.85)',
              transform:
                config.viewAngle === 'side'
                  ? 'rotateY(-24deg)'
                  : config.viewAngle === 'angle'
                    ? 'rotateX(-5deg) rotateY(14deg)'
                    : 'none',
              transition: 'transform 360ms ease',
            }}
          >
            <p
              className="font-extrabold tracking-wide break-words"
              style={{
                fontFamily: config.fontFamily,
                fontSize: 'clamp(1.75rem, 4vw, 3rem)',
                color: config.textColor,
              }}
            >
              {config.mainText}
            </p>
            {config.subText && (
              <p
                className="mt-3 font-mono text-xs font-bold uppercase tracking-[0.2em]"
                style={{ color: config.subColor }}
              >
                {config.subText}
              </p>
            )}
          </div>
        </div>
      );
    }

  return (
    <div
      ref={containerRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onPointerLeave={onPointerUp}
      aria-label="Interactive 3D product preview canvas. Drag to rotate."
      className="h-[320px] w-full cursor-grab touch-none active:cursor-grabbing sm:h-[400px]"
    />
  );
}
