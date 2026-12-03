import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import {
  afterDraw,
  applyStudioEnvironment,
  createConfiguredRenderer,
  detectSoftwareWebGL,
  disposeSceneResources,
  isWebGLAvailable,
} from '../utils/threeHelpers';

interface GeometryProps {
  detailLevel: number;
  expansion: number;
  wireframeMode: boolean;
}

export function SystemsLabGeometryCanvas({
  detailLevel,
  expansion,
  wireframeMode,
}: GeometryProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [webglOk, setWebglOk] = useState<boolean>(true);
  const [isTouchDevice, setIsTouchDevice] = useState<boolean>(false);
  const [touchOrbitEnabled, setTouchOrbitEnabled] = useState<boolean>(false);
  const controlsRef = useRef<OrbitControls | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const expansionRef = useRef(expansion);
  expansionRef.current = expansion;
  const wireframeRef = useRef(wireframeMode);
  wireframeRef.current = wireframeMode;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    if (!isWebGLAvailable()) {
      setWebglOk(false);
      return;
    }

    const isSoftwareGl = detectSoftwareWebGL();
    const coarse =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(pointer: coarse)').matches;
    setIsTouchDevice(Boolean(coarse));
    const renderer = createConfiguredRenderer(container, isSoftwareGl, false);
    const canvas = renderer.domElement;
    canvasRef.current = canvas;
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.touchAction = coarse ? 'pan-y' : 'none';
    container.innerHTML = '';
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x080a0e);
    scene.fog = new THREE.FogExp2(0x080a0e, 0.065);

    const w = container.clientWidth || 720;
    const h = container.clientHeight || 420;
    const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 60);
    camera.position.set(3.1, 2.1, 4.1);

    const envTex = applyStudioEnvironment(renderer, scene);

    const hemi = new THREE.HemisphereLight(0x88b4ff, 0x101318, 0.8);
    scene.add(hemi);

    const key = new THREE.DirectionalLight(0xf4f6f8, 2.0);
    key.position.set(4, 5, 4);
    scene.add(key);

    const rim = new THREE.DirectionalLight(0x387bff, 1.8);
    rim.position.set(-4, -2, -4);
    scene.add(rim);

    const controls = new OrbitControls(camera, canvas);
    controlsRef.current = controls;
    controls.enabled = !coarse;
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = !isSoftwareGl;
    controls.autoRotate = !isSoftwareGl && !prefersReducedMotion;
    controls.autoRotateSpeed = 0.7;

    const assembly = new THREE.Group();
    scene.add(assembly);

    const icoGeo = new THREE.IcosahedronGeometry(1.15, detailLevel);
    const solidMat = new THREE.MeshPhysicalMaterial({
      color: 0x387bff,
      metalness: 0.35,
      roughness: 0.22,
      clearcoat: 0.9,
      flatShading: true,
      transparent: true,
      opacity: 0.85,
    });
    const solidMesh = new THREE.Mesh(icoGeo, solidMat);
    assembly.add(solidMesh);

    const edgeGeo = new THREE.EdgesGeometry(icoGeo, 1);
    const edgeMat = new THREE.LineBasicMaterial({
      color: 0x69dfff,
      transparent: true,
      opacity: 0.85,
    });
    const edgeLines = new THREE.LineSegments(edgeGeo, edgeMat);
    assembly.add(edgeLines);

    // Outer orbital vertices via InstancedMesh
    const posAttr = icoGeo.attributes.position;
    const uniqueVerts: THREE.Vector3[] = [];
    const seen = new Set<string>();
    for (let i = 0; i < posAttr.count; i++) {
      const vx = posAttr.getX(i);
      const vy = posAttr.getY(i);
      const vz = posAttr.getZ(i);
      const keyStr = `${vx.toFixed(2)},${vy.toFixed(2)},${vz.toFixed(2)}`;
      if (!seen.has(keyStr)) {
        seen.add(keyStr);
        uniqueVerts.push(new THREE.Vector3(vx, vy, vz));
      }
    }

    const nodeGeo = new THREE.BoxGeometry(0.055, 0.055, 0.055);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0xd9a65b,
      metalness: 0.8,
      roughness: 0.2,
    });
    const nodeInst = new THREE.InstancedMesh(nodeGeo, nodeMat, uniqueVerts.length);
    nodeInst.frustumCulled = false;
    assembly.add(nodeInst);

    const dummy = new THREE.Object3D();
    const updateNodes = (exp: number) => {
      for (let i = 0; i < uniqueVerts.length; i++) {
        const v = uniqueVerts[i];
        dummy.position.copy(v).multiplyScalar(1 + exp * 0.48);
        dummy.lookAt(0, 0, 0);
        dummy.updateMatrix();
        nodeInst.setMatrixAt(i, dummy.matrix);
      }
      nodeInst.instanceMatrix.needsUpdate = true;
    };

    const grid = new THREE.GridHelper(10, 20, 0x387bff, 0x1c222b);
    grid.position.y = -1.8;
    const gMats = Array.isArray(grid.material) ? grid.material : [grid.material];
    gMats.forEach((m) => {
      m.transparent = true;
      m.opacity = 0.28;
    });
    scene.add(grid);

    const onResize = () => {
      if (!container) return;
      const nw = container.clientWidth || 720;
      const nh = container.clientHeight || 420;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener('resize', onResize);
    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(onResize) : null;
    resizeObserver?.observe(container);

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;
    let smoothedExp = expansionRef.current;

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      smoothedExp = THREE.MathUtils.damp(smoothedExp, expansionRef.current, 6, delta);

      solidMat.opacity = wireframeRef.current ? 0.08 : 0.86;
      edgeLines.scale.setScalar(1 + smoothedExp * 0.25);
      updateNodes(smoothedExp);

      if (!prefersReducedMotion) {
        assembly.rotation.y += delta * 0.22;
      }

      controls.update();
      renderer.render(scene, camera);

      if (prefersReducedMotion) return;
      frameId = afterDraw(renderer, isSoftwareGl, tick);
    };

    if (prefersReducedMotion) {
      controls.addEventListener('change', () => renderer.render(scene, camera));
    }

    tick();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.removeEventListener('resize', onResize);
      resizeObserver?.disconnect();
      controlsRef.current = null;
      canvasRef.current = null;
      controls.dispose();
      envTex.dispose();
      disposeSceneResources(scene);
      renderer.dispose();
    };
  }, [detailLevel, prefersReducedMotion]);

  useEffect(() => {
    if (!isTouchDevice) return;
    if (controlsRef.current) {
      controlsRef.current.enabled = touchOrbitEnabled;
    }
    if (canvasRef.current) {
      canvasRef.current.style.touchAction = touchOrbitEnabled ? 'none' : 'pan-y';
    }
  }, [isTouchDevice, touchOrbitEnabled]);

  if (!webglOk) {
    return (
      <div className="flex h-full items-center justify-center bg-[#080A0E] font-mono-tabular text-xs text-[#858F9C]">
        WebGL computational viewport unavailable on this device.
      </div>
    );
  }

  return (
    <div className="relative h-full w-full">
      <div
        ref={mountRef}
        aria-label="Interactive computational geometry 3D viewport"
        className="h-full w-full cursor-grab active:cursor-grabbing"
      />
      {isTouchDevice && (
        <button
          type="button"
          onClick={() => setTouchOrbitEnabled((v) => !v)}
          className={`absolute right-3 bottom-3 min-h-[44px] rounded border px-3 py-2 font-mono-tabular text-xs font-medium transition-colors ${
            touchOrbitEnabled
              ? 'border-[#387BFF] bg-[#387BFF] text-[#F4F6F8]'
              : 'border-[#B8C1CC]/25 bg-[#101318]/90 text-[#F4F6F8]'
          }`}
        >
          {touchOrbitEnabled ? 'Touch Orbit: On' : 'Touch Orbit: Off'}
        </button>
      )}
    </div>
  );
}
