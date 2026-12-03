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

export function ThermoForgeCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [cutaway, setCutaway] = useState<boolean>(true);
  const [ambientMode, setAmbientMode] = useState<'extreme' | 'moderate'>('extreme');
  const [webglOk, setWebglOk] = useState<boolean>(true);
  const [isTouchDevice, setIsTouchDevice] = useState<boolean>(false);
  const [touchOrbitEnabled, setTouchOrbitEnabled] = useState<boolean>(false);

  const cutawayRef = useRef<boolean>(cutaway);
  const ambientRef = useRef<'extreme' | 'moderate'>(ambientMode);
  const touchOrbitRef = useRef<boolean>(touchOrbitEnabled);
  cutawayRef.current = cutaway;
  ambientRef.current = ambientMode;
  touchOrbitRef.current = touchOrbitEnabled;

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
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.touchAction = coarse ? 'pan-y' : 'none';
    container.innerHTML = '';
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b0e14);
    scene.fog = new THREE.FogExp2(0x0b0e14, 0.06);

    const w = container.clientWidth || 640;
    const h = container.clientHeight || 420;
    const camera = new THREE.PerspectiveCamera(38, w / h, 0.1, 60);
    camera.position.set(3.8, 2.5, 4.4);

    const envTex = applyStudioEnvironment(renderer, scene);

    const hemi = new THREE.HemisphereLight(0x69dfff, 0x101318, 0.85);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff1dc, 1.9);
    keyLight.position.set(4, 6, 4);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const coreGlowLight = new THREE.PointLight(0xd9a65b, 2.2, 6, 2);
    coreGlowLight.position.set(0, 0.45, 0);
    scene.add(coreGlowLight);

    const controls = new OrbitControls(camera, canvas);
    controls.enabled = !coarse;
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.autoRotate = !isSoftwareGl && !prefersReducedMotion;
    controls.autoRotateSpeed = 0.65;
    controls.minPolarAngle = 0.35;
    controls.maxPolarAngle = Math.PI * 0.48;

    // -------------------------------------------------------------------------
    // Composite Passive Thermal Shelter Assembly (THREE.Group)
    // -------------------------------------------------------------------------
    const shelterGroup = new THREE.Group();
    scene.add(shelterGroup);

    // 1. Environmental ground thermal field plane with vertex color gradient
    const groundGeo = new THREE.PlaneGeometry(8, 8, 28, 28);
    groundGeo.rotateX(-Math.PI / 2);
    const posAttr = groundGeo.attributes.position;
    const colors = new Float32Array(posAttr.count * 3);
    const cWarm = new THREE.Color(0xd9a65b);
    const cMid = new THREE.Color(0x387bff);
    const cCold = new THREE.Color(0x102244);
    const cTemp = new THREE.Color();

    for (let i = 0; i < posAttr.count; i++) {
      const gx = posAttr.getX(i);
      const gz = posAttr.getZ(i);
      const dist = Math.hypot(gx, gz);
      const t = THREE.MathUtils.clamp(1 - dist / 3.4, 0, 1);
      if (t > 0.55) {
        cTemp.copy(cMid).lerp(cWarm, (t - 0.55) / 0.45);
      } else {
        cTemp.copy(cCold).lerp(cMid, t / 0.55);
      }
      colors[i * 3] = cTemp.r;
      colors[i * 3 + 1] = cTemp.g;
      colors[i * 3 + 2] = cTemp.b;
    }
    groundGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const groundMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.85,
      metalness: 0.1,
    });
    const groundMesh = new THREE.Mesh(groundGeo, groundMat);
    groundMesh.receiveShadow = !isSoftwareGl;
    shelterGroup.add(groundMesh);

    const gridHelper = new THREE.GridHelper(8, 16, 0x387bff, 0x1c222b);
    gridHelper.position.y = 0.01;
    const gMats = Array.isArray(gridHelper.material) ? gridHelper.material : [gridHelper.material];
    gMats.forEach((m) => {
      m.transparent = true;
      m.opacity = 0.28;
    });
    shelterGroup.add(gridHelper);

    // 2. Foundation Insulated Plinth (ExtrudeGeometry)
    const plinthShape = new THREE.Shape();
    const sides = 6;
    const rOuter = 1.48;
    for (let i = 0; i < sides; i++) {
      const a = (i / sides) * Math.PI * 2;
      const px = Math.cos(a) * rOuter;
      const py = Math.sin(a) * rOuter;
      if (i === 0) plinthShape.moveTo(px, py);
      else plinthShape.lineTo(px, py);
    }
    plinthShape.closePath();

    const plinthGeo = new THREE.ExtrudeGeometry(plinthShape, {
      depth: 0.14,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.03,
      bevelSegments: 2,
    });
    plinthGeo.rotateX(-Math.PI / 2);
    const plinthMat = new THREE.MeshStandardMaterial({
      color: 0x1c222b,
      metalness: 0.7,
      roughness: 0.35,
    });
    const plinthMesh = new THREE.Mesh(plinthGeo, plinthMat);
    plinthMesh.position.y = 0.02;
    plinthMesh.castShadow = !isSoftwareGl;
    plinthMesh.receiveShadow = !isSoftwareGl;
    shelterGroup.add(plinthMesh);

    // 3. Outer Aerodynamic Geodesic Shell (Half / Full cutaway)
    const shellGeo = new THREE.CylinderGeometry(0.65, 1.38, 1.25, 6, 1, false);
    const shellMat = new THREE.MeshPhysicalMaterial({
      color: 0x69dfff,
      metalness: 0.15,
      roughness: 0.2,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
      side: THREE.DoubleSide,
      clearcoat: 0.8,
    });
    const shellMesh = new THREE.Mesh(shellGeo, shellMat);
    shellMesh.position.y = 0.78;
    shellMesh.renderOrder = 3;
    shelterGroup.add(shellMesh);

    // Structural frame ribs over shell
    const shellWireGeo = new THREE.EdgesGeometry(shellGeo, 1);
    const shellWireMat = new THREE.LineBasicMaterial({
      color: 0x69dfff,
      transparent: true,
      opacity: 0.85,
    });
    const shellWire = new THREE.LineSegments(shellWireGeo, shellWireMat);
    shellWire.position.copy(shellMesh.position);
    shelterGroup.add(shellWire);

    // 4. Inner Passive Thermal Mass Core
    const thermalCoreGeo = new THREE.CylinderGeometry(0.42, 0.88, 0.86, 6);
    const thermalCoreMat = new THREE.MeshStandardMaterial({
      color: 0xd9a65b,
      emissive: 0xd9a65b,
      emissiveIntensity: 0.55,
      roughness: 0.35,
      metalness: 0.45,
    });
    const thermalCoreMesh = new THREE.Mesh(thermalCoreGeo, thermalCoreMat);
    thermalCoreMesh.position.y = 0.58;
    thermalCoreMesh.castShadow = !isSoftwareGl;
    shelterGroup.add(thermalCoreMesh);

    // 5. Heat-Transfer Flow Paths (3 curved convection tubes)
    const flowPaths: THREE.Mesh[] = [];
    for (let i = 0; i < 3; i++) {
      const angle = (i / 3) * Math.PI * 2;
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(Math.cos(angle) * 0.32, 0.25, Math.sin(angle) * 0.32),
        new THREE.Vector3(Math.cos(angle) * 0.62, 0.75, Math.sin(angle) * 0.62),
        new THREE.Vector3(Math.cos(angle) * 0.28, 1.22, Math.sin(angle) * 0.28),
      ]);
      const tubeGeo = new THREE.TubeGeometry(curve, 24, 0.022, 8, false);
      const tubeMat = new THREE.MeshStandardMaterial({
        color: 0xd9a65b,
        emissive: 0xd9a65b,
        emissiveIntensity: 0.8,
        roughness: 0.25,
      });
      const tube = new THREE.Mesh(tubeGeo, tubeMat);
      shelterGroup.add(tube);
      flowPaths.push(tube);
    }

    // 6. Instanced Environmental Cold-Air Deflection Particles
    const particleCount = 42;
    const particleGeo = new THREE.BoxGeometry(0.08, 0.018, 0.018);
    const particleMat = new THREE.MeshBasicMaterial({
      color: 0x69dfff,
      transparent: true,
      opacity: 0.7,
    });
    const windParticles = new THREE.InstancedMesh(particleGeo, particleMat, particleCount);
    const windDummy = new THREE.Object3D();
    const windSeeds = Array.from({ length: particleCount }, (_, idx) => ({
      offset: (idx / particleCount) * Math.PI * 2,
      z: ((idx % 7) - 3) * 0.55,
      y: 0.25 + ((idx % 5) * 0.28),
      speed: 0.9 + (idx % 4) * 0.25,
    }));
    windParticles.frustumCulled = false;
    shelterGroup.add(windParticles);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const onResize = () => {
      if (!container) return;
      const nw = container.clientWidth || 640;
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

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      const targetOpacity = cutawayRef.current ? 0.26 : 0.74;
      shellMat.opacity = THREE.MathUtils.damp(shellMat.opacity, targetOpacity, 6, delta);

      const targetEmissive = ambientRef.current === 'extreme' ? 0.72 : 0.42;
      thermalCoreMat.emissiveIntensity = THREE.MathUtils.damp(
        thermalCoreMat.emissiveIntensity,
        targetEmissive,
        5,
        delta,
      );
      coreGlowLight.intensity = THREE.MathUtils.damp(
        coreGlowLight.intensity,
        ambientRef.current === 'extreme' ? 2.6 : 1.5,
        5,
        delta,
      );

      // Animate cold wind boundary deflection around shelter
      for (let i = 0; i < particleCount; i++) {
        const s = windSeeds[i];
        const xProg = (((elapsed * s.speed + s.offset) % 6) - 3);
        const distCenter = Math.hypot(xProg, s.z);
        const deflectY = distCenter < 1.65 ? (1.65 - distCenter) * 0.52 : 0;
        windDummy.position.set(xProg, s.y + deflectY, s.z);
        windDummy.rotation.set(0, 0, distCenter < 1.65 ? (xProg < 0 ? 0.35 : -0.35) : 0);
        windDummy.updateMatrix();
        windParticles.setMatrixAt(i, windDummy.matrix);
      }
      windParticles.instanceMatrix.needsUpdate = true;

      if (coarse) {
        const allowTouchOrbit = touchOrbitRef.current;
        controls.enabled = allowTouchOrbit;
        canvas.style.touchAction = allowTouchOrbit ? 'none' : 'pan-y';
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
      controls.dispose();
      envTex.dispose();
      disposeSceneResources(scene);
      renderer.dispose();
    };
  }, [prefersReducedMotion]);

  return (
    <div className="relative flex flex-col overflow-hidden rounded-lg border border-[#B8C1CC]/15 bg-[#0B0E14]">
      {/* Top Annotation Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#B8C1CC]/12 bg-[#101318] px-4 py-2.5 font-mono-tabular text-[11px] text-[#B8C1CC]">
        <span>3D Thermal Shelter Model · SIH26051</span>
        <span className="text-[#D9A65B]">
          {ambientMode === 'extreme' ? 'Boundary: Sub-Zero Extreme' : 'Boundary: Cold Moderate'}
        </span>
      </div>

      {/* 3D Viewport */}
      <div className="relative h-[280px] w-full sm:h-[360px]">
        {webglOk ? (
          <div
            ref={mountRef}
            aria-label="Interactive 3D passive thermal shelter visualization"
            className="h-full w-full cursor-grab active:cursor-grabbing"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-[#0B0E14] text-xs font-mono-tabular text-[#858F9C]">
            Passive Thermal Shelter 3D Viewport
          </div>
        )}
      </div>

      {/* Compact Control Dock */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-[#B8C1CC]/12 bg-[#101318] px-4 py-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setCutaway(true)}
            className={`min-h-[40px] sm:min-h-[36px] rounded px-3 py-1.5 font-mono-tabular text-xs font-medium whitespace-nowrap transition-colors ${
              cutaway
                ? 'bg-[#387BFF] text-[#F4F6F8]'
                : 'bg-[#1C222B] text-[#B8C1CC] hover:text-[#F4F6F8]'
            }`}
          >
            Cutaway Core
          </button>
          <button
            type="button"
            onClick={() => setCutaway(false)}
            className={`min-h-[40px] sm:min-h-[36px] rounded px-3 py-1.5 font-mono-tabular text-xs font-medium whitespace-nowrap transition-colors ${
              !cutaway
                ? 'bg-[#387BFF] text-[#F4F6F8]'
                : 'bg-[#1C222B] text-[#B8C1CC] hover:text-[#F4F6F8]'
            }`}
          >
            Shell Envelope
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {isTouchDevice && (
            <button
              type="button"
              onClick={() => setTouchOrbitEnabled((v) => !v)}
              aria-pressed={touchOrbitEnabled}
              className={`min-h-[40px] rounded border px-3 py-1.5 font-mono-tabular text-xs whitespace-nowrap transition-colors ${
                touchOrbitEnabled
                  ? 'border-[#69DFFF] bg-[#387BFF]/20 text-[#69DFFF]'
                  : 'border-[#B8C1CC]/25 bg-[#1C222B] text-[#B8C1CC]'
              }`}
            >
              {touchOrbitEnabled ? 'Touch Orbit: On' : 'Touch Orbit: Off'}
            </button>
          )}
          <button
            type="button"
            onClick={() => setAmbientMode((m) => (m === 'extreme' ? 'moderate' : 'extreme'))}
            className="min-h-[40px] sm:min-h-[36px] rounded border border-[#D9A65B]/40 bg-[#1C222B] px-3 py-1.5 font-mono-tabular text-xs text-[#D9A65B] whitespace-nowrap transition-colors hover:bg-[#D9A65B]/15"
          >
            Toggle Ambient Load
          </button>
        </div>
      </div>
    </div>
  );
}
