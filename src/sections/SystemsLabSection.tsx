import { useEffect, useRef, useState } from 'react';
import { RotateCcw, Send } from 'lucide-react';
import { SystemsLabGeometryCanvas } from '../scenes/SystemsLabGeometryCanvas';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

type LabExperiment = 'geometry' | 'neural' | 'thermal';

export function SystemsLabSection() {
  const [activeLab, setActiveLab] = useState<LabExperiment>('geometry');

  // 01. Computational Geometry state
  const [detailLevel, setDetailLevel] = useState<number>(1);
  const [expansion, setExpansion] = useState<number>(0.25);
  const [wireframeMode, setWireframeMode] = useState<boolean>(false);

  // 02. Neural Network state
  const [pulseSpeed, setPulseSpeed] = useState<number>(1.2);
  const [pulseTrigger, setPulseTrigger] = useState<number>(0);

  // 03. Thermal Field state
  const [insulationWall, setInsulationWall] = useState<boolean>(true);
  const [thermalResetKey, setThermalResetKey] = useState<number>(0);

  return (
    <section
      id="systems-lab"
      className="relative border-t border-[#B8C1CC]/10 bg-[#101318] py-24 text-[#F4F6F8] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Experiment Switcher */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#B8C1CC]/12 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono-tabular text-xs font-medium tracking-[0.14em] text-[#69DFFF]">
              The Systems Lab
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#F4F6F8] sm:text-5xl">
              Exploring Systems. Visualizing Ideas.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Interactive systems lab experiments"
            className="flex flex-wrap items-center gap-1.5 rounded-lg border border-[#B8C1CC]/12 bg-[#080A0E] p-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeLab === 'geometry'}
              onClick={() => setActiveLab('geometry')}
              className={`min-h-[44px] sm:min-h-[38px] rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                activeLab === 'geometry'
                  ? 'bg-[#387BFF] text-[#F4F6F8]'
                  : 'text-[#B8C1CC] hover:text-[#F4F6F8]'
              }`}
            >
              01. Geometry
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeLab === 'neural'}
              onClick={() => setActiveLab('neural')}
              className={`min-h-[44px] sm:min-h-[38px] rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                activeLab === 'neural'
                  ? 'bg-[#387BFF] text-[#F4F6F8]'
                  : 'text-[#B8C1CC] hover:text-[#F4F6F8]'
              }`}
            >
              02. Neural Flow
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeLab === 'thermal'}
              onClick={() => setActiveLab('thermal')}
              className={`min-h-[44px] sm:min-h-[38px] rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                activeLab === 'thermal'
                  ? 'bg-[#387BFF] text-[#F4F6F8]'
                  : 'text-[#B8C1CC] hover:text-[#F4F6F8]'
              }`}
            >
              03. Thermal Field
            </button>
          </div>
        </div>

        {/* Asymmetric Lab Console */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Parameter Controls Column */}
          <div className="flex flex-col justify-between rounded-lg border border-[#B8C1CC]/14 bg-[#080A0E] p-6 lg:col-span-4">
            {activeLab === 'geometry' && (
              <div>
                <div className="font-mono-tabular text-xs text-[#69DFFF]">
                  01 · Computational Geometry
                </div>
                <h3 className="mt-2 font-heading text-xl font-bold text-[#F4F6F8]">
                  Parametric Geodesic Lattice
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#B8C1CC]">
                  Adjust polyhedral subdivision frequency and radial vertex displacement. Drag the
                  viewport to inspect the structure from any angle.
                </p>

                <div className="mt-6 space-y-5 border-t border-[#B8C1CC]/12 pt-5">
                  <div>
                    <div className="flex items-center justify-between font-mono-tabular text-xs">
                      <label htmlFor="geo-detail" className="text-[#B8C1CC]">
                        Subdivision Order
                      </label>
                      <span className="text-[#69DFFF]">Order {detailLevel}</span>
                    </div>
                    <input
                      id="geo-detail"
                      type="range"
                      min={0}
                      max={2}
                      step={1}
                      value={detailLevel}
                      onChange={(e) => setDetailLevel(Number(e.target.value))}
                      className="mt-2 w-full accent-[#387BFF]"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between font-mono-tabular text-xs">
                      <label htmlFor="geo-exp" className="text-[#B8C1CC]">
                        Radial Expansion
                      </label>
                      <span className="text-[#69DFFF]">{Math.round(expansion * 100)}%</span>
                    </div>
                    <input
                      id="geo-exp"
                      type="range"
                      min={0}
                      max={1}
                      step={0.05}
                      value={expansion}
                      onChange={(e) => setExpansion(Number(e.target.value))}
                      className="mt-2 w-full accent-[#387BFF]"
                    />
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <span className="font-mono-tabular text-xs text-[#B8C1CC]">Surface Mode</span>
                    <button
                      type="button"
                      onClick={() => setWireframeMode((w) => !w)}
                      className="min-h-[44px] sm:min-h-[38px] rounded border border-[#B8C1CC]/20 bg-[#101318] px-3 py-1.5 font-mono-tabular text-xs text-[#F4F6F8] hover:border-[#387BFF]"
                    >
                      {wireframeMode ? 'Wireframe Focus' : 'Shaded PBR'}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeLab === 'neural' && (
              <div>
                <div className="font-mono-tabular text-xs text-[#69DFFF]">
                  02 · Neural Network Visualization
                </div>
                <h3 className="mt-2 font-heading text-xl font-bold text-[#F4F6F8]">
                  Synaptic Signal Propagation
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#B8C1CC]">
                  Interactive layered graph visualizing forward-pass activations across weighted
                  connections. Move your cursor across nodes or trigger a signal pulse.
                </p>

                <div className="mt-6 space-y-5 border-t border-[#B8C1CC]/12 pt-5">
                  <div>
                    <div className="flex items-center justify-between font-mono-tabular text-xs">
                      <label htmlFor="nn-speed" className="text-[#B8C1CC]">
                        Propagation Velocity
                      </label>
                      <span className="text-[#69DFFF]">{pulseSpeed.toFixed(1)}×</span>
                    </div>
                    <input
                      id="nn-speed"
                      type="range"
                      min={0.4}
                      max={2.4}
                      step={0.2}
                      value={pulseSpeed}
                      onChange={(e) => setPulseSpeed(Number(e.target.value))}
                      className="mt-2 w-full accent-[#387BFF]"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => setPulseTrigger((p) => p + 1)}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#387BFF] px-4 py-2.5 text-xs font-semibold text-[#F4F6F8] transition-colors hover:bg-[#2968E6]"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>Trigger Forward Pass</span>
                  </button>
                </div>
              </div>
            )}

            {activeLab === 'thermal' && (
              <div>
                <div className="font-mono-tabular text-xs text-[#D9A65B]">
                  03 · Thermal Simulation Visualization
                </div>
                <h3 className="mt-2 font-heading text-xl font-bold text-[#F4F6F8]">
                  2D Heat Diffusion Solver
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#B8C1CC]">
                  Real-time finite-difference diffusion grid. Click or drag inside the thermal field
                  to inject localized heat and observe barrier retention.
                </p>

                <div className="mt-6 space-y-4 border-t border-[#B8C1CC]/12 pt-5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tabular text-xs text-[#B8C1CC]">
                      Insulated Shell Barrier
                    </span>
                    <button
                      type="button"
                      onClick={() => setInsulationWall((w) => !w)}
                      className={`min-h-[44px] sm:min-h-[38px] rounded border px-3 py-1.5 font-mono-tabular text-xs transition-colors ${
                        insulationWall
                          ? 'border-[#D9A65B]/50 bg-[#D9A65B]/15 text-[#D9A65B]'
                          : 'border-[#B8C1CC]/20 bg-[#101318] text-[#B8C1CC]'
                      }`}
                    >
                      {insulationWall ? 'Enabled' : 'Disabled'}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setThermalResetKey((k) => k + 1)}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md border border-[#B8C1CC]/20 bg-[#101318] px-4 py-2.5 text-xs font-semibold text-[#F4F6F8] transition-colors hover:border-[#387BFF]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Reset Thermal Field</span>
                  </button>
                </div>
              </div>
            )}

            <div className="mt-8 border-t border-[#B8C1CC]/10 pt-4 font-mono-tabular text-[11px] text-[#858F9C]">
              Interactive Engineering Sandbox
            </div>
          </div>

          {/* Main Interactive Viewport */}
          <div className="overflow-hidden rounded-lg border border-[#B8C1CC]/14 bg-[#080A0E] lg:col-span-8">
            <div className="h-[290px] w-full sm:h-[380px] lg:h-[440px]">
              {activeLab === 'geometry' && (
                <SystemsLabGeometryCanvas
                  detailLevel={detailLevel}
                  expansion={expansion}
                  wireframeMode={wireframeMode}
                />
              )}
              {activeLab === 'neural' && (
                <NeuralNetworkCanvas pulseSpeed={pulseSpeed} pulseTrigger={pulseTrigger} />
              )}
              {activeLab === 'thermal' && (
                <ThermalDiffusionCanvas
                  insulationWall={insulationWall}
                  resetKey={thermalResetKey}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * 02. Neural Network Canvas (Canvas 2D)
 * ============================================================================ */
function NeuralNetworkCanvas({
  pulseSpeed,
  pulseTrigger,
}: {
  pulseSpeed: number;
  pulseTrigger: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const speedRef = useRef(pulseSpeed);
  speedRef.current = pulseSpeed;
  const triggerRef = useRef(pulseTrigger);
  triggerRef.current = pulseTrigger;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const layerCounts = [4, 6, 5, 3];
    const pointer = { x: -999, y: -999 };
    let pulseOffset = 0;
    let lastTrigger = triggerRef.current;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = parent.clientWidth * dpr;
      canvas.height = parent.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };
    const onPointerLeave = () => {
      pointer.x = -999;
      pointer.y = -999;
    };

    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('resize', resize);
    const resizeObs = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    if (canvas.parentElement) resizeObs?.observe(canvas.parentElement);

    let rafId = 0;
    let lastTime = performance.now();

    const draw = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      if (triggerRef.current !== lastTrigger) {
        lastTrigger = triggerRef.current;
        pulseOffset = 0;
      }
      if (!prefersReducedMotion) {
        pulseOffset = (pulseOffset + dt * 0.45 * speedRef.current) % 1;
      } else {
        pulseOffset = 0.5;
      }

      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      // Compute node positions
      const layers: { x: number; y: number }[][] = layerCounts.map((count, lIdx) => {
        const lx = w * 0.14 + (lIdx / (layerCounts.length - 1)) * (w * 0.72);
        return Array.from({ length: count }, (_, nIdx) => {
          const ly =
            h * 0.18 + ((nIdx + 0.5) / count) * (h * 0.64);
          return { x: lx, y: ly };
        });
      });

      // Draw edges & traveling signal pulses
      for (let l = 0; l < layers.length - 1; l++) {
        const curr = layers[l];
        const next = layers[l + 1];
        const layerStart = l / (layers.length - 1);
        const layerEnd = (l + 1) / (layers.length - 1);

        for (let i = 0; i < curr.length; i++) {
          for (let j = 0; j < next.length; j++) {
            const a = curr[i];
            const b = next[j];
            const distPointer = Math.min(
              Math.hypot(a.x - pointer.x, a.y - pointer.y),
              Math.hypot(b.x - pointer.x, b.y - pointer.y),
            );
            const nearCursor = distPointer < 68;

            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = nearCursor
              ? 'rgba(105, 223, 255, 0.55)'
              : 'rgba(184, 193, 204, 0.12)';
            ctx.lineWidth = nearCursor ? 1.4 : 0.85;
            ctx.stroke();

            if (pulseOffset >= layerStart && pulseOffset <= layerEnd && (i + j) % 2 === 0) {
              const localT = (pulseOffset - layerStart) / (layerEnd - layerStart);
              const px = a.x + (b.x - a.x) * localT;
              const py = a.y + (b.y - a.y) * localT;
              ctx.beginPath();
              ctx.arc(px, py, 2.4, 0, Math.PI * 2);
              ctx.fillStyle = '#69DFFF';
              ctx.fill();
            }
          }
        }
      }

      // Draw nodes
      layers.forEach((layer, lIdx) => {
        layer.forEach((node) => {
          const dist = Math.hypot(node.x - pointer.x, node.y - pointer.y);
          const hovered = dist < 40;
          ctx.beginPath();
          ctx.arc(node.x, node.y, hovered ? 8.5 : 6.5, 0, Math.PI * 2);
          ctx.fillStyle = lIdx === layers.length - 1 ? '#D9A65B' : hovered ? '#69DFFF' : '#101318';
          ctx.fill();
          ctx.lineWidth = 1.6;
          ctx.strokeStyle =
            lIdx === layers.length - 1 ? '#D9A65B' : hovered ? '#F4F6F8' : '#387BFF';
          ctx.stroke();
        });
      });

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', resize);
      resizeObs?.disconnect();
    };
  }, [prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Interactive neural network visualization"
      className="h-full w-full cursor-crosshair bg-[#080A0E]"
    />
  );
}

/* ============================================================================
 * 03. Thermal Diffusion Field Canvas (2D Finite-Difference Heat Solver)
 * ============================================================================ */
function ThermalDiffusionCanvas({
  insulationWall,
  resetKey,
}: {
  insulationWall: boolean;
  resetKey: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const wallRef = useRef(insulationWall);
  wallRef.current = insulationWall;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cols = 48;
    const rows = 28;
    let grid = new Float32Array(cols * rows);
    let nextGrid = new Float32Array(cols * rows);

    const seedCore = () => {
      grid.fill(0);
      const cx = Math.floor(cols / 2);
      const cy = Math.floor(rows / 2);
      for (let y = cy - 2; y <= cy + 2; y++) {
        for (let x = cx - 3; x <= cx + 3; x++) {
          grid[y * cols + x] = 1.0;
        }
      }
    };
    seedCore();

    const isBarrierCell = (x: number, y: number) => {
      if (!wallRef.current) return false;
      const cx = Math.floor(cols / 2);
      const cy = Math.floor(rows / 2);
      const dx = x - cx;
      const dy = y - cy;
      const boxDist = Math.max(Math.abs(dx / 8), Math.abs(dy / 6));
      return boxDist >= 0.88 && boxDist <= 1.04 && !(dy > 3 && Math.abs(dx) < 2);
    };

    const injectHeat = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      const gx = Math.floor(((clientX - rect.left) / rect.width) * cols);
      const gy = Math.floor(((clientY - rect.top) / rect.height) * rows);
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const nx = gx + dx;
          const ny = gy + dy;
          if (nx > 0 && nx < cols - 1 && ny > 0 && ny < rows - 1 && !isBarrierCell(nx, ny)) {
            grid[ny * cols + nx] = 1.0;
          }
        }
      }
    };

    let dragging = false;
    const onDown = (e: PointerEvent) => {
      dragging = true;
      injectHeat(e.clientX, e.clientY);
    };
    const onMove = (e: PointerEvent) => {
      if (dragging) injectHeat(e.clientX, e.clientY);
    };
    const onUp = () => {
      dragging = false;
    };

    canvas.addEventListener('pointerdown', onDown);
    canvas.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = parent.clientWidth * dpr;
      canvas.height = parent.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);
    const resizeObs = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    if (canvas.parentElement) resizeObs?.observe(canvas.parentElement);

    let rafId = 0;

    const stepAndRender = () => {
      // Keep steady-state core heat source
      const cx = Math.floor(cols / 2);
      const cy = Math.floor(rows / 2);
      grid[cy * cols + cx] = Math.max(grid[cy * cols + cx], 0.92);

      // Finite-difference diffusion step
      for (let y = 1; y < rows - 1; y++) {
        for (let x = 1; x < cols - 1; x++) {
          const idx = y * cols + x;
          if (isBarrierCell(x, y)) {
            nextGrid[idx] = grid[idx] * 0.25;
            continue;
          }
          const avg =
            (grid[idx - 1] + grid[idx + 1] + grid[idx - cols] + grid[idx + cols]) * 0.25;
          nextGrid[idx] = (grid[idx] + (avg - grid[idx]) * 0.28) * 0.992;
        }
      }
      const temp = grid;
      grid = nextGrid;
      nextGrid = temp;

      // Render cells
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const cellW = w / cols;
      const cellH = h / rows;

      ctx.fillStyle = '#080A0E';
      ctx.fillRect(0, 0, w, h);

      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          if (isBarrierCell(x, y)) {
            ctx.fillStyle = '#B8C1CC';
            ctx.fillRect(x * cellW + 0.5, y * cellH + 0.5, cellW - 1, cellH - 1);
            continue;
          }
          const val = Math.min(1, Math.max(0, grid[y * cols + x]));
          if (val < 0.02) continue;

          let r = 8;
          let g = 16;
          let b = 40;
          if (val < 0.4) {
            const t = val / 0.4;
            r = Math.round(16 + t * 40);
            g = Math.round(32 + t * 91);
            b = Math.round(80 + t * 175);
          } else if (val < 0.75) {
            const t = (val - 0.4) / 0.35;
            r = Math.round(56 + t * 49);
            g = Math.round(123 + t * 100);
            b = Math.round(255 - t * 30);
          } else {
            const t = (val - 0.75) / 0.25;
            r = Math.round(105 + t * 112);
            g = Math.round(223 - t * 57);
            b = Math.round(225 - t * 134);
          }

          ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
          ctx.fillRect(x * cellW, y * cellH, cellW + 0.4, cellH + 0.4);
        }
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(stepAndRender);
      }
    };

    rafId = requestAnimationFrame(stepAndRender);

    return () => {
      cancelAnimationFrame(rafId);
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('resize', resize);
      resizeObs?.disconnect();
    };
  }, [prefersReducedMotion, resetKey]);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Interactive thermal diffusion simulation canvas"
      style={{ touchAction: 'pan-y' }}
      className="h-full w-full cursor-crosshair bg-[#080A0E]"
    />
  );
}
