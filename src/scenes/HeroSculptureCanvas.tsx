import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import {
  afterDraw,
  applyStudioEnvironment,
  createConfiguredRenderer,
  detectSoftwareWebGL,
  disposeSceneResources,
  isWebGLAvailable,
} from '../utils/threeHelpers';

export type HeroViewMode = 'orbital' | 'exploded' | 'blueprint';

const _vec2Target = new THREE.Vector2();

function createBrushedMetalTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#9aa3b0';
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 2) {
      const lum = 138 + Math.round(Math.sin(y * 0.7) * 18 + ((y * 17) % 19));
      ctx.fillStyle = `rgb(${lum}, ${lum + 3}, ${lum + 8})`;
      ctx.fillRect(0, y, 256, 1);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 2);
  tex.anisotropy = maxAnisotropy;
  return tex;
}

export function HeroSculptureCanvas({ viewMode = 'orbital' }: { viewMode?: HeroViewMode }) {
  const mountRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [webglReady, setWebglReady] = useState<boolean>(true);
  const [contextLost, setContextLost] = useState<boolean>(false);

  const viewModeRef = useRef<HeroViewMode>(viewMode);
  viewModeRef.current = viewMode;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    if (!isWebGLAvailable()) {
      setWebglReady(false);
      return;
    }

    const isSoftwareGl = detectSoftwareWebGL();
    const isCoarsePointer =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(pointer: coarse)').matches;
    const renderer = createConfiguredRenderer(container, isSoftwareGl, false);
    const canvas = renderer.domElement;
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.touchAction = 'pan-y';
    container.innerHTML = '';
    container.appendChild(canvas);

    const onLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const onRestored = () => {
      setContextLost(false);
    };
    canvas.addEventListener('webglcontextlost', onLost);
    canvas.addEventListener('webglcontextrestored', onRestored);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x080a0e);
    scene.fog = new THREE.FogExp2(0x080a0e, 0.052);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0.6, 1.35, 7.2);

    const envTexture = applyStudioEnvironment(renderer, scene);
    const brushedTex = createBrushedMetalTexture(renderer.capabilities.getMaxAnisotropy());

    // 3-point studio lighting + optional RectAreaLight
    const hemiLight = new THREE.HemisphereLight(0x88b4ff, 0x101318, 0.8);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1dc, 2.25);
    keyLight.position.set(5, 6, 5);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 20;
    keyLight.shadow.camera.left = -4;
    keyLight.shadow.camera.right = 4;
    keyLight.shadow.camera.top = 4;
    keyLight.shadow.camera.bottom = -4;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x387bff, 2.5);
    rimLight.position.set(-5, 3, -4);
    scene.add(rimLight);

    const accentLight = new THREE.PointLight(0x69dfff, 1.8, 14, 2);
    accentLight.position.set(2.4, -1.2, 2.2);
    scene.add(accentLight);

    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const softbox = new THREE.RectAreaLight(0x69dfff, 3.4, 4, 2);
      softbox.position.set(3.5, 2.5, 3.5);
      softbox.lookAt(0, 0, 0);
      scene.add(softbox);
    }

    const controls = new OrbitControls(camera, canvas);
    controls.enabled = !isCoarsePointer;
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.05;
    controls.autoRotate = !isSoftwareGl && !prefersReducedMotion;
    controls.autoRotateSpeed = 0.45;
    controls.minPolarAngle = Math.PI * 0.25;
    controls.maxPolarAngle = Math.PI * 0.68;

    const rootOffset = new THREE.Group();
    const updateSculptureOffset = () => {
      const w = container.clientWidth || window.innerWidth;
      rootOffset.position.set(
        w >= 1024 ? 1.55 : 0,
        w >= 1024 ? 0.12 : w < 640 ? 0.35 : 0.05,
        0,
      );
      const scale = w < 640 ? 0.65 : w < 1024 ? 0.82 : 1.0;
      rootOffset.scale.setScalar(scale);
    };
    updateSculptureOffset();
    scene.add(rootOffset);

    // -------------------------------------------------------------------------
    // Composite 9-Part Procedural Computational Sculpture (THREE.Group)
    // -------------------------------------------------------------------------
    const sculpture = new THREE.Group();
    rootOffset.add(sculpture);

    // Part 1: Inner faceted refractive optical core
    const coreGeo = new THREE.IcosahedronGeometry(0.86, 0);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x2a68e8,
      metalness: 0.05,
      roughness: 0.08,
      transmission: isSoftwareGl ? 0 : 0.9,
      transparent: true,
      opacity: isSoftwareGl ? 0.44 : 1,
      ior: 1.65,
      thickness: 1.5,
      attenuationColor: new THREE.Color(0x387bff),
      attenuationDistance: 1.2,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreMesh.castShadow = !isSoftwareGl;
    coreMesh.renderOrder = 2;
    sculpture.add(coreMesh);

    const coreEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(coreGeo, 1),
      new THREE.LineBasicMaterial({ color: 0x69dfff, transparent: true, opacity: 0.35 }),
    );
    coreMesh.add(coreEdges);

    // Part 2: Precision inner luminous octahedron kernel
    const kernelGeo = new THREE.OctahedronGeometry(0.4, 0);
    const kernelMat = new THREE.MeshStandardMaterial({
      color: 0x69dfff,
      emissive: 0x387bff,
      emissiveIntensity: 0.95,
      metalness: 0.7,
      roughness: 0.2,
    });
    const kernelMesh = new THREE.Mesh(kernelGeo, kernelMat);
    sculpture.add(kernelMesh);

    // Part 3: Geodesic Ice Cyan computational wireframe cage
    const cageGeo = new THREE.IcosahedronGeometry(1.18, 1);
    const cageEdges = new THREE.EdgesGeometry(cageGeo, 1);
    cageGeo.dispose();
    const cageMat = new THREE.LineBasicMaterial({
      color: 0x69dfff,
      transparent: true,
      opacity: 0.48,
    });
    const cageWire = new THREE.LineSegments(cageEdges, cageMat);
    sculpture.add(cageWire);

    // Part 4: Primary Brushed Titanium Gimbal Ring (procedural anisotropic roughness map)
    const titaniumMat = new THREE.MeshPhysicalMaterial({
      color: 0xb8c1cc,
      metalness: 0.92,
      roughness: 0.2,
      roughnessMap: brushedTex,
      anisotropy: 0.85,
      clearcoat: 0.35,
    });
    const outerRingGeo = new THREE.TorusGeometry(1.64, 0.046, 24, 96);
    const outerRing = new THREE.Mesh(outerRingGeo, titaniumMat);
    outerRing.rotation.x = Math.PI * 0.32;
    outerRing.castShadow = !isSoftwareGl;
    sculpture.add(outerRing);

    const outerRingWire = new THREE.LineSegments(
      new THREE.EdgesGeometry(outerRingGeo, 22),
      new THREE.LineBasicMaterial({ color: 0x69dfff, transparent: true, opacity: 0 }),
    );
    outerRing.add(outerRingWire);

    // Part 5: Secondary Carbon-Graphite Structural Ring
    const graphiteMat = new THREE.MeshStandardMaterial({
      color: 0x1c222b,
      metalness: 0.84,
      roughness: 0.4,
    });
    const midRingGeo = new THREE.TorusGeometry(1.36, 0.036, 20, 84);
    const midRing = new THREE.Mesh(midRingGeo, graphiteMat);
    midRing.rotation.y = Math.PI * 0.28;
    midRing.rotation.x = -Math.PI * 0.18;
    midRing.castShadow = !isSoftwareGl;
    sculpture.add(midRing);

    // Part 6: Tertiary Controlled Amber Calibration Ring
    const amberMat = new THREE.MeshStandardMaterial({
      color: 0xd9a65b,
      metalness: 0.9,
      roughness: 0.22,
    });
    const innerRingGeo = new THREE.TorusGeometry(1.08, 0.022, 16, 72);
    const innerRing = new THREE.Mesh(innerRingGeo, amberMat);
    innerRing.rotation.z = Math.PI * 0.25;
    sculpture.add(innerRing);

    // Part 7: Parametric Bevelled Architectural Struts (ExtrudeGeometry)
    const strutShape = new THREE.Shape();
    strutShape.moveTo(-0.04, -0.34);
    strutShape.lineTo(0.04, -0.34);
    strutShape.lineTo(0.025, 0.34);
    strutShape.lineTo(-0.025, 0.34);
    strutShape.closePath();

    const strutGeo = new THREE.ExtrudeGeometry(strutShape, {
      steps: 1,
      depth: 0.08,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.01,
      bevelSegments: 2,
    });
    strutGeo.center();

    const strutMeshes: { mesh: THREE.Mesh; dir: THREE.Vector3 }[] = [];
    const strutCount = 6;
    for (let i = 0; i < strutCount; i++) {
      const angle = (i / strutCount) * Math.PI * 2;
      const dir = new THREE.Vector3(Math.cos(angle), 0, Math.sin(angle));
      const strutMesh = new THREE.Mesh(strutGeo, i % 2 === 0 ? titaniumMat : graphiteMat);
      strutMesh.position.copy(dir).multiplyScalar(1.64);
      strutMesh.lookAt(0, 0, 0);
      strutMesh.castShadow = !isSoftwareGl;
      outerRing.add(strutMesh);
      strutMeshes.push({ mesh: strutMesh, dir });
    }

    // Part 8: Instanced Orbital Calibration Nodes (InstancedMesh)
    const nodeCount = 36;
    const nodeGeo = new THREE.OctahedronGeometry(0.032, 0);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0xf4f6f8,
      emissive: 0x387bff,
      emissiveIntensity: 0.6,
      metalness: 0.85,
      roughness: 0.2,
    });
    const instancedNodes = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
    const nodeVectors: THREE.Vector3[] = [];
    const dummy = new THREE.Object3D();
    for (let i = 0; i < nodeCount; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / nodeCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const v = new THREE.Vector3(
        Math.sin(phi) * Math.cos(theta),
        Math.cos(phi),
        Math.sin(phi) * Math.sin(theta),
      );
      nodeVectors.push(v);
      dummy.position.copy(v).multiplyScalar(1.94);
      dummy.rotation.set(phi, theta, 0);
      dummy.scale.setScalar(0.85 + (i % 4) * 0.12);
      dummy.updateMatrix();
      instancedNodes.setMatrixAt(i, dummy.matrix);
    }
    instancedNodes.instanceMatrix.needsUpdate = true;
    instancedNodes.computeBoundingSphere();
    sculpture.add(instancedNodes);

    // Part 9: Signal Filament Curve + Traveling Data Pulses
    const filamentPoints: THREE.Vector3[] = [];
    for (let i = 0; i <= 64; i++) {
      const t = (i / 64) * Math.PI * 2;
      filamentPoints.push(
        new THREE.Vector3(
          Math.cos(t) * 1.85,
          Math.sin(t * 2) * 0.52,
          Math.sin(t) * 1.85,
        ),
      );
    }
    const filamentCurve = new THREE.CatmullRomCurve3(filamentPoints, true);
    const filamentGeo = new THREE.TubeGeometry(filamentCurve, 96, 0.006, 6, true);
    const filamentMat = new THREE.MeshBasicMaterial({
      color: 0x387bff,
      transparent: true,
      opacity: 0.35,
    });
    const filamentMesh = new THREE.Mesh(filamentGeo, filamentMat);
    sculpture.add(filamentMesh);

    const pulseCount = 8;
    const pulseGeo = new THREE.SphereGeometry(0.028, 10, 10);
    const pulseMat = new THREE.MeshBasicMaterial({ color: 0x69dfff });
    const pulseInst = new THREE.InstancedMesh(pulseGeo, pulseMat, pulseCount);
    pulseInst.frustumCulled = false;
    sculpture.add(pulseInst);
    const _pulsePos = new THREE.Vector3();

    // Grounded precision lab reference plane & architectural grid
    const gridPlane = new THREE.GridHelper(16, 24, 0x387bff, 0x1c222b);
    gridPlane.position.y = -2.2;
    const gridMaterials = Array.isArray(gridPlane.material)
      ? gridPlane.material
      : [gridPlane.material];
    gridMaterials.forEach((m) => {
      m.transparent = true;
      m.opacity = 0.3;
    });
    scene.add(gridPlane);

    const shadowPlaneGeo = new THREE.CircleGeometry(3.2, 48);
    const shadowPlaneMat = new THREE.MeshStandardMaterial({
      color: 0x05070a,
      roughness: 0.95,
      metalness: 0.05,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
    });
    const shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(rootOffset.position.x, -2.18, 0);
    shadowPlane.receiveShadow = !isSoftwareGl;
    scene.add(shadowPlane);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      _vec2Target.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      _vec2Target.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let scrollRatio = 0;
    const onScroll = () => {
      const heroH = Math.max(window.innerHeight, 600);
      scrollRatio = THREE.MathUtils.clamp(window.scrollY / heroH, 0, 1);
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      updateSculptureOffset();
      shadowPlane.position.x = rootOffset.position.x;
    };
    window.addEventListener('resize', onResize);
    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(onResize) : null;
    resizeObserver?.observe(container);

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;
    let explodeAlpha = 0;
    let blueprintAlpha = 0;

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      const mode = viewModeRef.current;
      const targetExplode = mode === 'exploded' ? 1 : 0;
      const targetBlueprint = mode === 'blueprint' ? 1 : 0;

      explodeAlpha = THREE.MathUtils.damp(explodeAlpha, targetExplode, 5.5, delta);
      blueprintAlpha = THREE.MathUtils.damp(blueprintAlpha, targetBlueprint, 6.0, delta);

      if (!prefersReducedMotion) {
        coreMesh.rotation.y += delta * 0.24;
        coreMesh.rotation.x = Math.sin(elapsed * 0.35) * 0.14;
        kernelMesh.rotation.y -= delta * 0.52;
        kernelMesh.rotation.z += delta * 0.3;
        cageWire.rotation.y -= delta * 0.14;

        outerRing.rotation.z += delta * 0.18;
        midRing.rotation.y += delta * 0.22;
        innerRing.rotation.x += delta * 0.28;
        instancedNodes.rotation.y += delta * 0.08;
        filamentMesh.rotation.y -= delta * 0.1;
        pulseInst.rotation.y = filamentMesh.rotation.y;
      }

      // Exploded view radial separation
      outerRing.scale.setScalar(1 + explodeAlpha * 0.24 + scrollRatio * 0.08);
      midRing.scale.setScalar(1 + explodeAlpha * 0.14);
      cageWire.scale.setScalar(1 + explodeAlpha * 0.32 + scrollRatio * 0.12);
      strutMeshes.forEach(({ mesh, dir }) => {
        mesh.position.copy(dir).multiplyScalar(1.64 + explodeAlpha * 0.52);
      });
      if (explodeAlpha > 0.002) {
        for (let i = 0; i < nodeCount; i++) {
          dummy.position.copy(nodeVectors[i]).multiplyScalar(1.94 + explodeAlpha * 0.45);
          dummy.scale.setScalar(0.85 + (i % 4) * 0.12);
          dummy.updateMatrix();
          instancedNodes.setMatrixAt(i, dummy.matrix);
        }
        instancedNodes.instanceMatrix.needsUpdate = true;
      }

      // Blueprint CAD wireframe transition
      titaniumMat.wireframe = blueprintAlpha > 0.5;
      graphiteMat.wireframe = blueprintAlpha > 0.5;
      amberMat.wireframe = blueprintAlpha > 0.5;
      (outerRingWire.material as THREE.LineBasicMaterial).opacity = blueprintAlpha * 0.75;
      (coreEdges.material as THREE.LineBasicMaterial).opacity = 0.35 + blueprintAlpha * 0.65;
      cageMat.opacity = 0.48 + blueprintAlpha * 0.45;

      // Update filament pulses
      for (let i = 0; i < pulseCount; i++) {
        const u = ((elapsed * 0.14) + i / pulseCount) % 1;
        filamentCurve.getPointAt(u, _pulsePos);
        dummy.position.copy(_pulsePos);
        dummy.scale.setScalar(1);
        dummy.updateMatrix();
        pulseInst.setMatrixAt(i, dummy.matrix);
      }
      pulseInst.instanceMatrix.needsUpdate = true;

      // Smooth damped pointer parallax + scroll transformation
      const targetRotY = _vec2Target.x * 0.28 + scrollRatio * 0.65;
      const targetRotX = _vec2Target.y * 0.18 - scrollRatio * 0.3;
      sculpture.rotation.y = THREE.MathUtils.damp(sculpture.rotation.y, targetRotY, 4.5, delta);
      sculpture.rotation.x = THREE.MathUtils.damp(sculpture.rotation.x, targetRotX, 4.5, delta);
      sculpture.position.y = THREE.MathUtils.damp(
        sculpture.position.y,
        scrollRatio * -0.42,
        4.5,
        delta,
      );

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
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      resizeObserver?.disconnect();
      canvas.removeEventListener('webglcontextlost', onLost);
      canvas.removeEventListener('webglcontextrestored', onRestored);
      controls.dispose();
      brushedTex.dispose();
      envTexture.dispose();
      disposeSceneResources(scene);
      renderer.dispose();
    };
  }, [prefersReducedMotion]);

  if (!webglReady || contextLost) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#080A0E] bg-architectural-grid-dark">
        <svg viewBox="0 0 400 400" className="h-72 w-72 opacity-60" aria-hidden="true">
          <polygon
            points="200,40 340,120 340,280 200,360 60,280 60,120"
            fill="none"
            stroke="#387BFF"
            strokeWidth="1.5"
          />
          <circle cx="200" cy="200" r="110" fill="none" stroke="#69DFFF" strokeOpacity="0.45" />
          <circle cx="200" cy="200" r="56" fill="none" stroke="#D9A65B" strokeOpacity="0.65" />
        </svg>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      aria-label="Interactive 3D computational architecture sculpture"
      className="h-full w-full cursor-grab active:cursor-grabbing"
    />
  );
}
