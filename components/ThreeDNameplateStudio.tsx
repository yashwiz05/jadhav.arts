'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ChevronDown, ChevronUp, RotateCcw } from 'lucide-react';
import { useLanguage } from '@/components/LanguageProvider';

export type FinishKey = 'obsidian-brass' | 'emerald-gold' | 'sapphire-pearl';

interface ThreeDNameplateStudioProps {
  primaryText: string;
  secondaryText: string;
  finish: FinishKey;
  backlit: boolean;
}

interface FinishPalette {
  plateColor: number;
  plateHex: string;
  trimColor: number;
  trimHex: string;
  textHex: string;
  subTextHex: string;
  haloColor: number;
  roughness: number;
  metalness: number;
}

const FINISH_PALETTES: Record<FinishKey, FinishPalette> = {
  'obsidian-brass': {
    plateColor: 0x13161f,
    plateHex: '#13161f',
    trimColor: 0xd4af37,
    trimHex: '#d4af37',
    textHex: '#f8f5ef',
    subTextHex: '#e6c875',
    haloColor: 0xffb347,
    roughness: 0.28,
    metalness: 0.45,
  },
  'emerald-gold': {
    plateColor: 0x0b2b22,
    plateHex: '#0b2b22',
    trimColor: 0xe0b95b,
    trimHex: '#e0b95b',
    textHex: '#faf7f0',
    subTextHex: '#ebd083',
    haloColor: 0xffc864,
    roughness: 0.26,
    metalness: 0.38,
  },
  'sapphire-pearl': {
    plateColor: 0x101c36,
    plateHex: '#101c36',
    trimColor: 0xdce3f0,
    trimHex: '#dce3f0',
    textHex: '#ffffff',
    subTextHex: '#cbd5e1',
    haloColor: 0xff924c,
    roughness: 0.24,
    metalness: 0.42,
  },
};

type CameraPreset = 'front' | 'angle' | 'side';

const CAMERA_PRESETS: Record<
  CameraPreset,
  { pos: [number, number, number]; target: [number, number, number] }
> = {
  front: { pos: [0, 0.05, 5.1], target: [0, 0, 0] },
  angle: { pos: [2.4, 0.85, 4.4], target: [0, 0, 0] },
  side: { pos: [4.2, 0.35, 2.2], target: [0, 0, 0.05] },
};

function createStoneWallTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#14161C';
    ctx.fillRect(0, 0, 512, 512);

    // Subtle stone blocks
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.45)';
    ctx.lineWidth = 3;
    for (let y = 0; y < 512; y += 64) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y);
      ctx.stroke();

      const offset = (y / 64) % 2 === 0 ? 0 : 64;
      for (let x = offset; x < 512; x += 128) {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x, y + 64);
        ctx.stroke();
      }
    }

    // Fine mineral speckle
    for (let i = 0; i < 2200; i++) {
      const x = (i * 73) % 512;
      const y = (i * 137) % 512;
      const bright = i % 3 === 0 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.22)';
      ctx.fillStyle = bright;
      ctx.fillRect(x, y, 2, 2);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 1.5);
  return tex;
}

function drawPlaqueFaceCanvas(
  canvas: HTMLCanvasElement,
  primary: string,
  secondary: string,
  palette: FinishPalette
) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const w = canvas.width;
  const h = canvas.height;

  // Base metallic gradient
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, palette.plateHex);
  grad.addColorStop(0.5, palette.plateHex);
  grad.addColorStop(1, '#090b10');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Subtle brushed metal lines
  ctx.fillStyle = 'rgba(255, 255, 255, 0.018)';
  for (let y = 0; y < h; y += 3) {
    ctx.fillRect(0, y, w, 1);
  }

  // Primary raised lettering shadow + main fill
  const cleanPrimary = (primary || 'JADHAV ARTS').toUpperCase();
  const cleanSecondary = secondary.toUpperCase();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const mainY = cleanSecondary ? h * 0.4 : h * 0.5;
  const fontSize = cleanPrimary.length > 10 ? 112 : 144;
  ctx.font = `700 ${fontSize}px "Outfit", "Noto Sans Devanagari", sans-serif`;

  // Crisp shadow for 3D embossed depth
  ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
  ctx.fillText(cleanPrimary, w / 2 + 4, mainY + 6);

  // Lettering fill
  ctx.fillStyle = palette.textHex;
  ctx.fillText(cleanPrimary, w / 2, mainY);

  if (cleanSecondary) {
    // Divider line
    const lineWidth = Math.min(w * 0.48, 520);
    ctx.fillStyle = palette.trimHex;
    ctx.fillRect(w / 2 - lineWidth / 2, h * 0.58, lineWidth, 4);

    // Subtitle
    ctx.font = `600 50px "Outfit", "Noto Sans Devanagari", sans-serif`;
    ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
    ctx.fillText(cleanSecondary, w / 2 + 2, h * 0.72 + 3);
    ctx.fillStyle = palette.subTextHex;
    ctx.fillText(cleanSecondary, w / 2, h * 0.72);
  }
}

export default function ThreeDNameplateStudio({
  primaryText,
  secondaryText,
  finish,
  backlit,
}: ThreeDNameplateStudioProps) {
  const { t } = useLanguage();
  const mountRef = useRef<HTMLDivElement>(null);
  const [explodeFactor, setExplodeFactor] = useState(0);
  const [controlsOpen, setControlsOpen] = useState(true);
  const [activePreset, setActivePreset] = useState<CameraPreset>('angle');
  const [webglError, setWebglError] = useState(false);

  const explodeRef = useRef(0);
  const presetTargetRef = useRef<{
    pos: THREE.Vector3;
    target: THREE.Vector3;
    active: boolean;
  }>({
    pos: new THREE.Vector3(...CAMERA_PRESETS.angle.pos),
    target: new THREE.Vector3(...CAMERA_PRESETS.angle.target),
    active: false,
  });

  const sceneRefs = useRef<{
    faceCanvas: HTMLCanvasElement | null;
    faceTexture: THREE.CanvasTexture | null;
    plateMat: THREE.MeshPhysicalMaterial | null;
    trimMat: THREE.MeshPhysicalMaterial | null;
    haloMat: THREE.MeshStandardMaterial | null;
    haloLight: THREE.PointLight | null;
    requestRender: (() => void) | null;
  }>({
    faceCanvas: null,
    faceTexture: null,
    plateMat: null,
    trimMat: null,
    haloMat: null,
    haloLight: null,
    requestRender: null,
  });

  useEffect(() => {
    explodeRef.current = explodeFactor / 100;
    sceneRefs.current.requestRender?.();
  }, [explodeFactor]);

  // Update dynamic nameplate texture, finish materials & halo state without rebuilding scene
  useEffect(() => {
    const { faceCanvas, faceTexture, plateMat, trimMat, haloMat, haloLight, requestRender } =
      sceneRefs.current;
    const palette = FINISH_PALETTES[finish];

    if (faceCanvas && faceTexture) {
      drawPlaqueFaceCanvas(faceCanvas, primaryText, secondaryText, palette);
      faceTexture.needsUpdate = true;
    }
    if (plateMat) {
      plateMat.color.setHex(palette.plateColor);
      plateMat.roughness = palette.roughness;
      plateMat.metalness = palette.metalness;
    }
    if (trimMat) {
      trimMat.color.setHex(palette.trimColor);
    }
    if (haloMat) {
      haloMat.color.setHex(palette.haloColor);
      haloMat.emissive.setHex(palette.haloColor);
      haloMat.emissiveIntensity = backlit ? 2.4 : 0.05;
    }
    if (haloLight) {
      haloLight.color.setHex(palette.haloColor);
      haloLight.intensity = backlit ? 4.5 : 0;
    }
    requestRender?.();
  }, [primaryText, secondaryText, finish, backlit]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) return true;
        const ext = probe.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param));
        probe.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      queueMicrotask(() => setWebglError(true));
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0b0f);
    scene.fog = new THREE.FogExp2(0x0a0b0f, 0.042);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTex = pmremGenerator.fromScene(roomEnv, 0.04).texture;
    scene.environment = envTex;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(
      38,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      50
    );
    camera.position.set(...CAMERA_PRESETS.angle.pos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.minDistance = 2.8;
    controls.maxDistance = 8;
    controls.minPolarAngle = Math.PI * 0.25;
    controls.maxPolarAngle = Math.PI * 0.72;
    controls.minAzimuthAngle = -Math.PI * 0.44;
    controls.maxAzimuthAngle = Math.PI * 0.44;
    controls.enablePan = false;
    controls.target.set(0, 0, 0);

    // Lighting Rig (warm key + cool hemisphere fill + rim + warm halo point light)
    const hemiLight = new THREE.HemisphereLight(0xcbd5e1, 0x161922, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1d6, 2.6);
    keyLight.position.set(3.5, 4.5, 4.2);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 0.5;
      keyLight.shadow.camera.far = 15;
      keyLight.shadow.camera.left = -3.5;
      keyLight.shadow.camera.right = 3.5;
      keyLight.shadow.camera.top = 2.5;
      keyLight.shadow.camera.bottom = -2.5;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xf97316, 1.45);
    rimLight.position.set(-4, 2, -2.5);
    scene.add(rimLight);

    const palette = FINISH_PALETTES[finish];
    const haloLight = new THREE.PointLight(
      palette.haloColor,
      backlit ? 4.5 : 0,
      7,
      1.8
    );
    haloLight.position.set(0, 0, -0.18);
    scene.add(haloLight);

    // Composite 3D Nameplate Assembly (multi-part Group)
    const assembly = new THREE.Group();
    scene.add(assembly);

    const geometriesToDispose: THREE.BufferGeometry[] = [];
    const materialsToDispose: THREE.Material[] = [];
    const texturesToDispose: THREE.Texture[] = [];

    // Part 1: Textured dark stone architectural mounting wall
    const wallTex = createStoneWallTexture();
    wallTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    texturesToDispose.push(wallTex);

    const wallGeo = new THREE.BoxGeometry(8.5, 5.2, 0.25);
    const wallMat = new THREE.MeshStandardMaterial({
      map: wallTex,
      roughness: 0.88,
      metalness: 0.08,
    });
    const wallMesh = new THREE.Mesh(wallGeo, wallMat);
    wallMesh.position.set(0, 0, -0.45);
    wallMesh.receiveShadow = true;
    assembly.add(wallMesh);
    geometriesToDispose.push(wallGeo);
    materialsToDispose.push(wallMat);

    // Part 2: Warm 2700K LED Halo diffuser frame behind plaque
    const haloGeo = new THREE.BoxGeometry(3.48, 1.88, 0.06);
    const haloMat = new THREE.MeshStandardMaterial({
      color: palette.haloColor,
      emissive: palette.haloColor,
      emissiveIntensity: backlit ? 2.4 : 0.05,
      roughness: 0.4,
      metalness: 0.1,
    });
    const haloMesh = new THREE.Mesh(haloGeo, haloMat);
    haloMesh.position.set(0, 0, -0.14);
    assembly.add(haloMesh);
    geometriesToDispose.push(haloGeo);
    materialsToDispose.push(haloMat);

    // Part 3: Extruded Chamfered Anodized Backplate
    const pw = 3.6;
    const ph = 2.0;
    const r = 0.08;
    const plateShape = new THREE.Shape();
    plateShape.moveTo(-pw / 2 + r, -ph / 2);
    plateShape.lineTo(pw / 2 - r, -ph / 2);
    plateShape.quadraticCurveTo(pw / 2, -ph / 2, pw / 2, -ph / 2 + r);
    plateShape.lineTo(pw / 2, ph / 2 - r);
    plateShape.quadraticCurveTo(pw / 2, ph / 2, pw / 2 - r, ph / 2);
    plateShape.lineTo(-pw / 2 + r, ph / 2);
    plateShape.quadraticCurveTo(-pw / 2, ph / 2, -pw / 2, ph / 2 - r);
    plateShape.lineTo(-pw / 2, -ph / 2 + r);
    plateShape.quadraticCurveTo(-pw / 2, -ph / 2, -pw / 2 + r, -ph / 2);

    const backplateGeo = new THREE.ExtrudeGeometry(plateShape, {
      depth: 0.1,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.02,
      bevelSegments: 3,
    });
    backplateGeo.center();
    const plateMat = new THREE.MeshPhysicalMaterial({
      color: palette.plateColor,
      roughness: palette.roughness,
      metalness: palette.metalness,
      clearcoat: 0.75,
      clearcoatRoughness: 0.18,
    });
    const backplateMesh = new THREE.Mesh(backplateGeo, plateMat);
    backplateMesh.castShadow = true;
    backplateMesh.receiveShadow = true;
    backplateMesh.position.set(0, 0, 0.02);
    assembly.add(backplateMesh);
    geometriesToDispose.push(backplateGeo);
    materialsToDispose.push(plateMat);

    // Part 4: Front Typography Canvas Plate
    const faceCanvas = document.createElement('canvas');
    faceCanvas.width = 1280;
    faceCanvas.height = 700;
    drawPlaqueFaceCanvas(faceCanvas, primaryText, secondaryText, palette);

    const faceTexture = new THREE.CanvasTexture(faceCanvas);
    faceTexture.colorSpace = THREE.SRGBColorSpace;
    faceTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();
    texturesToDispose.push(faceTexture);

    const faceGeo = new THREE.PlaneGeometry(3.38, 1.82);
    const faceMat = new THREE.MeshStandardMaterial({
      map: faceTexture,
      roughness: 0.3,
      metalness: 0.35,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    const faceMesh = new THREE.Mesh(faceGeo, faceMat);
    faceMesh.position.set(0, 0, 0.095);
    assembly.add(faceMesh);
    geometriesToDispose.push(faceGeo);
    materialsToDispose.push(faceMat);

    // Part 5: 4 Brushed Metal Perimeter Inlay Border Rails
    const trimGroup = new THREE.Group();
    const trimMat = new THREE.MeshPhysicalMaterial({
      color: palette.trimColor,
      roughness: 0.2,
      metalness: 0.92,
      clearcoat: 0.5,
      anisotropy: 0.75,
    });
    materialsToDispose.push(trimMat);

    const horizTrimGeo = new THREE.BoxGeometry(3.36, 0.032, 0.032);
    const vertTrimGeo = new THREE.BoxGeometry(0.032, 1.78, 0.032);
    geometriesToDispose.push(horizTrimGeo, vertTrimGeo);

    const topRail = new THREE.Mesh(horizTrimGeo, trimMat);
    topRail.position.set(0, 0.875, 0.11);
    const bottomRail = new THREE.Mesh(horizTrimGeo, trimMat);
    bottomRail.position.set(0, -0.875, 0.11);
    const leftRail = new THREE.Mesh(vertTrimGeo, trimMat);
    leftRail.position.set(-1.665, 0, 0.11);
    const rightRail = new THREE.Mesh(vertTrimGeo, trimMat);
    rightRail.position.set(1.665, 0, 0.11);

    trimGroup.add(topRail, bottomRail, leftRail, rightRail);
    assembly.add(trimGroup);

    // Part 6: 4 Turned Cylindrical Standoff Pins & Caps
    const standoffGroup = new THREE.Group();
    const stemGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.32, 20);
    stemGeo.rotateX(Math.PI / 2);
    const capGeo = new THREE.CylinderGeometry(0.068, 0.068, 0.05, 24);
    capGeo.rotateX(Math.PI / 2);
    geometriesToDispose.push(stemGeo, capGeo);

    const pinPositions: [number, number][] = [
      [-1.52, 0.74],
      [1.52, 0.74],
      [-1.52, -0.74],
      [1.52, -0.74],
    ];
    for (const [px, py] of pinPositions) {
      const stem = new THREE.Mesh(stemGeo, trimMat);
      stem.position.set(px, py, -0.14);
      const cap = new THREE.Mesh(capGeo, trimMat);
      cap.position.set(px, py, 0.125);
      cap.castShadow = true;
      standoffGroup.add(stem, cap);
    }
    assembly.add(standoffGroup);

    sceneRefs.current = {
      faceCanvas,
      faceTexture,
      plateMat,
      trimMat,
      haloMat,
      haloLight,
      requestRender: null,
    };

    // Paced on-demand + transition animation loop (respects Software WebGL!)
    let frameId = 0;
    let disposed = false;
    let renderBusy = false;
    let renderDirty = false;
    let currentExplode = 0;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (sync && state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function requestRender() {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(() => {
        if (disposed) return;
        renderDirty = false;
        const dt = Math.min(clock.getDelta(), 0.1);

        // Smooth explode interpolation
        const targetExplode = explodeRef.current;
        const explodeDelta = Math.abs(currentExplode - targetExplode);
        if (explodeDelta > 0.001) {
          currentExplode = THREE.MathUtils.damp(currentExplode, targetExplode, 9, dt);
          renderDirty = true;
        } else {
          currentExplode = targetExplode;
        }

        wallMesh.position.z = -0.45 - currentExplode * 0.45;
        haloMesh.position.z = -0.14 - currentExplode * 0.1;
        backplateMesh.position.z = 0.02 + currentExplode * 0.2;
        faceMesh.position.z = 0.095 + currentExplode * 0.42;
        trimGroup.position.z = currentExplode * 0.56;
        standoffGroup.position.z = currentExplode * 0.78;

        // Smooth camera preset transitions
        const preset = presetTargetRef.current;
        if (preset.active) {
          camera.position.lerp(preset.pos, 1 - Math.exp(-8 * dt));
          controls.target.lerp(preset.target, 1 - Math.exp(-8 * dt));
          if (
            camera.position.distanceTo(preset.pos) < 0.015 &&
            controls.target.distanceTo(preset.target) < 0.015
          ) {
            camera.position.copy(preset.pos);
            controls.target.copy(preset.target);
            preset.active = false;
          } else {
            renderDirty = true;
          }
        }

        const stillDamping = controls.update();
        if (stillDamping && !isSoftwareGl) {
          renderDirty = true;
        }

        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (renderDirty && !disposed) requestRender();
        };
        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    }

    sceneRefs.current.requestRender = requestRender;

    const onControlsStart = () => {
      presetTargetRef.current.active = false;
    };
    const onControlsChange = () => {
      requestRender();
    };
    controls.addEventListener('start', onControlsStart);
    controls.addEventListener('change', onControlsChange);

    const onResize = () => {
      if (!container || disposed) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    };
    window.addEventListener('resize', onResize);

    const canvasEl = renderer.domElement;
    const onContextLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
    };
    const onContextRestored = () => {
      requestRender();
    };
    canvasEl.addEventListener('webglcontextlost', onContextLost);
    canvasEl.addEventListener('webglcontextrestored', onContextRestored);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }
    requestRender();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', onResize);
      controls.removeEventListener('start', onControlsStart);
      controls.removeEventListener('change', onControlsChange);
      canvasEl.removeEventListener('webglcontextlost', onContextLost);
      canvasEl.removeEventListener('webglcontextrestored', onContextRestored);
      controls.dispose();
      geometriesToDispose.forEach((g) => g.dispose());
      materialsToDispose.forEach((m) => m.dispose());
      texturesToDispose.forEach((tex) => tex.dispose());
      envTex.dispose();
      renderer.dispose();
      if (canvasEl.parentNode === container) {
        container.removeChild(canvasEl);
      }
    };
    // Scene initializes once on mount; dynamic props update via the dedicated effect above.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const selectPreset = (preset: CameraPreset) => {
    setActivePreset(preset);
    presetTargetRef.current.pos.set(...CAMERA_PRESETS[preset].pos);
    presetTargetRef.current.target.set(...CAMERA_PRESETS[preset].target);
    presetTargetRef.current.active = true;
    sceneRefs.current.requestRender?.();
  };

  if (webglError) {
    return (
      <div className="w-full h-[360px] sm:h-[430px] rounded-2xl bg-[#14161C] border border-[#D4B475]/30 flex flex-col items-center justify-center p-6 text-center">
        <p className="font-display text-2xl font-bold tracking-[0.2em] text-[#F6F0E6]">
          {primaryText || 'JADHAV ARTS'}
        </p>
        {secondaryText && (
          <p className="font-display text-xs tracking-[0.35em] text-[#D4B475] mt-2">
            {secondaryText}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="relative w-full h-[380px] sm:h-[440px] rounded-2xl overflow-hidden bg-[#0A0B0F] border border-[#D4B475]/30 plinth-3d">
      {/* Isolated WebGL Canvas Container */}
      <div
        ref={mountRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        aria-label={t.showcases.nameplates.threeD.studioBadge}
      />

      {/* Top Minimal Spec Label (static, solid translucent backing — zero backdrop-blur over WebGL) */}
      <div className="pointer-events-none absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
        <span className="px-3 py-1 rounded-lg bg-[#14161C]/92 border border-[#D4B475]/35 text-[11px] font-medium text-[#D4B475]">
          {t.showcases.nameplates.threeD.studioBadge}
        </span>
        <span className="hidden sm:inline-block px-3 py-1 rounded-lg bg-[#14161C]/92 border border-[#D4B475]/20 text-[11px] text-[#C9C4BA]">
          {t.showcases.nameplates.threeD.dragHint}
        </span>
      </div>

      {/* Collapsible Bottom Control Dock (zero viewport center occlusion) */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-[calc(100%-24px)] max-w-lg flex flex-col items-center">
        <button
          type="button"
          onClick={() => setControlsOpen((prev) => !prev)}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-t-lg bg-[#14161C]/95 border border-b-0 border-[#D4B475]/35 text-[11px] font-medium text-[#C9C4BA] hover:text-[#D4B475] transition-colors"
        >
          {controlsOpen ? (
            <>
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.showcases.nameplates.threeD.hideControls}</span>
            </>
          ) : (
            <>
              <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.showcases.nameplates.threeD.showControls}</span>
            </>
          )}
        </button>

        {controlsOpen && (
          <div className="w-full bg-[#14161C]/95 border border-[#D4B475]/35 rounded-xl px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            {/* Camera Presets */}
            <div className="flex items-center gap-1.5 flex-wrap">
              {(
                [
                  { id: 'front', label: t.showcases.nameplates.threeD.cameraFront },
                  { id: 'angle', label: t.showcases.nameplates.threeD.cameraAngle },
                  { id: 'side', label: t.showcases.nameplates.threeD.cameraSide },
                ] as const
              ).map((cam) => {
                const selected = activePreset === cam.id;
                return (
                  <button
                    key={cam.id}
                    type="button"
                    onClick={() => selectPreset(cam.id)}
                    className={`px-2.5 py-1.5 min-h-[32px] rounded-md text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                      selected
                        ? 'bg-[#F97316] text-[#0A0B0F] font-semibold'
                        : 'bg-[#181A20] text-[#C9C4BA] hover:text-[#D4B475] border border-[#D4B475]/25'
                    }`}
                  >
                    {cam.label}
                  </button>
                );
              })}
              <button
                type="button"
                aria-label="Reset 3D view"
                onClick={() => {
                  setExplodeFactor(0);
                  selectPreset('angle');
                }}
                className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-[#181A20] text-[#C9C4BA] hover:text-[#F97316] border border-[#D4B475]/25 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            {/* Exploded Layer Depth Slider */}
            <div className="flex items-center gap-2.5 min-w-[155px]">
              <label
                htmlFor="explode-layers-slider"
                className="text-[11px] font-medium text-[#C9C4BA] whitespace-nowrap"
              >
                {t.showcases.nameplates.threeD.explodeLabel}
              </label>
              <input
                id="explode-layers-slider"
                type="range"
                min={0}
                max={100}
                value={explodeFactor}
                onChange={(e) => setExplodeFactor(Number(e.target.value))}
                className="w-full accent-[#F97316] cursor-pointer"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
