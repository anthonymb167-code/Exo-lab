import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, StepForward } from 'lucide-react';
import type {
  MechanismData,
  SimulationOutcome,
  SimulatorParams,
  SpaceRegime,
} from '../types/science';

interface InteractiveStageProps {
  mechanism: MechanismData;
  regime: SpaceRegime;
  params: SimulatorParams;
  outcome: SimulationOutcome;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  phase: number;
  kind: 'primary' | 'stress' | 'ai';
}

export const InteractiveStage: React.FC<InteractiveStageProps> = ({
  mechanism,
  regime,
  params,
  outcome,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [stepTick, setStepTick] = useState(0);
  const [probeCoords, setProbeCoords] = useState<{ x: number; y: number } | null>(
    null
  );
  const stateRef = useRef({
    params,
    outcome,
    visualMode: mechanism.simulationProfile.visualMode,
    isPlaying,
    tick: 0,
  });

  stateRef.current = {
    params,
    outcome,
    visualMode: mechanism.simulationProfile.visualMode,
    isPlaying,
    tick: stateRef.current.tick,
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const particles: Particle[] = Array.from({ length: 42 }, (_, idx) => ({
      x: ((idx * 37) % 100) / 100,
      y: ((idx * 61) % 100) / 100,
      vx: ((idx % 5) - 2) * 0.002,
      vy: ((idx % 3) - 1) * 0.002,
      phase: idx * 0.45,
      kind: idx % 7 === 0 ? 'ai' : idx % 3 === 0 ? 'stress' : 'primary',
    }));

    let rafId = 0;
    let lastDraw = 0;

    const renderFrame = (timestamp: number, forceStep = false) => {
      const width = canvas.width;
      const height = canvas.height;
      const { params: p, outcome: out, visualMode, isPlaying: playing } =
        stateRef.current;

      if (playing) {
        if (timestamp - lastDraw < 33) {
          rafId = requestAnimationFrame(renderFrame);
          return;
        }
        lastDraw = timestamp;
      }

      if (playing || forceStep) {
        stateRef.current.tick += 0.05;
      }
      const t = stateRef.current.tick;

      // Deep space precision background
      ctx.fillStyle = '#0B1120';
      ctx.fillRect(0, 0, width, height);

      // Subtle calibration coordinate grid
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.10)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < width; gx += 48) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
        ctx.stroke();
      }
      for (let gy = 0; gy < height; gy += 48) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(width, gy);
        ctx.stroke();
      }

      // Draw boundary membrane / reactor / tank wall depending on mode
      const midY = height * 0.52;
      const radDensity = p.radiationFlux / 100;
      const varianceAmp = (p.batchVariance / 100) * 18;
      const gravSettling = p.gravityG;

      // Radiation flux diagonal streaks
      if (radDensity > 0.12) {
        const rayCount = Math.floor(radDensity * 10) + 1;
        ctx.strokeStyle = `rgba(245, 158, 11, ${0.15 + radDensity * 0.25})`;
        ctx.lineWidth = 1.2;
        for (let r = 0; r < rayCount; r++) {
          const rx = ((r * 130 + t * 55) % (width + 120)) - 60;
          ctx.beginPath();
          ctx.moveTo(rx, 0);
          ctx.lineTo(rx - 75, height);
          ctx.stroke();
        }
      }

      if (visualMode === 'wave_propellant') {
        // Free-surface fluid wave modulated by gravity vs capillary surface tension
        const amp = 8 + (1 - Math.min(1, gravSettling)) * 28 + (p.mechanicalLoad / 100) * 16;
        ctx.beginPath();
        ctx.moveTo(0, height);
        for (let x = 0; x <= width; x += 8) {
          const waveY =
            midY +
            Math.sin(x * 0.018 + t * 2.1) * amp +
            Math.cos(x * 0.035 - t * 1.4) * (amp * 0.35 + varianceAmp * 0.4);
          ctx.lineTo(x, waveY);
        }
        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fillStyle = 'rgba(14, 165, 233, 0.20)';
        ctx.fill();

        ctx.beginPath();
        for (let x = 0; x <= width; x += 8) {
          const waveY =
            midY +
            Math.sin(x * 0.018 + t * 2.1) * amp +
            Math.cos(x * 0.035 - t * 1.4) * (amp * 0.35 + varianceAmp * 0.4);
          if (x === 0) ctx.moveTo(x, waveY);
          else ctx.lineTo(x, waveY);
        }
        ctx.strokeStyle = '#38BDF8';
        ctx.lineWidth = 2.2;
        ctx.stroke();

        // AI phase-cancellation counter-envelope dashed curve
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        for (let x = 0; x <= width; x += 10) {
          const aiY = midY - Math.sin(x * 0.018 + t * 2.1) * (amp * 0.55);
          if (x === 0) ctx.moveTo(x, aiY);
          else ctx.lineTo(x, aiY);
        }
        ctx.strokeStyle = '#10B981';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.setLineDash([]);
      } else {
        // Barrier / Membrane / Continuous Flow Channel
        const channelHalf = 36 + (1 - Math.min(1, gravSettling)) * 14;
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(24, midY - channelHalf);
        ctx.lineTo(width - 24, midY - channelHalf);
        ctx.moveTo(24, midY + channelHalf);
        ctx.lineTo(width - 24, midY + channelHalf);
        ctx.stroke();

        // Central gradient / AI envelope curve
        ctx.beginPath();
        for (let x = 24; x <= width - 24; x += 8) {
          const normX = (x - 24) / (width - 48);
          const y =
            midY +
            Math.sin(normX * Math.PI * 3 + t * 1.6) *
              (12 + varianceAmp * 0.8 + (p.mechanicalLoad / 100) * 14);
          if (x === 24) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = out.overallState === 'critical' ? '#F43F5E' : '#38BDF8';
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      // Animate particles (molecules / haptens / crystals / AI probes)
      for (const pt of particles) {
        if (playing || forceStep) {
          const speedMult = 0.6 + (p.mechanicalLoad / 100) * 1.1;
          pt.x += (0.0045 + Math.abs(pt.vx)) * speedMult;
          pt.y +=
            (gravSettling * 0.0022 - 0.001 + Math.sin(t * 2 + pt.phase) * 0.0035) *
            (1 + (p.batchVariance / 100) * 0.9);
          if (pt.x > 1) pt.x = 0.02;
          if (pt.y > 0.9) pt.y = 0.12;
          if (pt.y < 0.1) pt.y = 0.88;
        }

        const px = pt.x * width;
        const py = pt.y * height;

        ctx.beginPath();
        ctx.arc(px, py, pt.kind === 'ai' ? 4.5 : 3.2, 0, Math.PI * 2);
        ctx.fillStyle =
          pt.kind === 'ai'
            ? '#10B981'
            : pt.kind === 'stress'
            ? '#F59E0B'
            : '#38BDF8';
        ctx.fill();
      }

      // Crosshair probe reticle if hovered
      if (probeCoords) {
        ctx.strokeStyle = 'rgba(226, 232, 240, 0.35)';
        ctx.lineWidth = 1;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(probeCoords.x, 0);
        ctx.lineTo(probeCoords.x, height);
        ctx.moveTo(0, probeCoords.y);
        ctx.lineTo(width, probeCoords.y);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      if (playing) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    rafId = requestAnimationFrame(renderFrame);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, stepTick, probeCoords]);

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const scaleX = e.currentTarget.width / rect.width;
    const scaleY = e.currentTarget.height / rect.height;
    setProbeCoords({
      x: Math.round((e.clientX - rect.left) * scaleX),
      y: Math.round((e.clientY - rect.top) * scaleY),
    });
  };

  return (
    <div className="bg-[var(--bg-card)] border border-[var(--border-hairline)] rounded-xl overflow-hidden">
      {/* Stage Top Telemetry Strip */}
      <div className="px-4 py-2.5 bg-[var(--bg-elevated)] border-b border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3 text-xs">
          <span className="font-semibold text-[var(--text-primary)]">
            Digital Twin Stage
          </span>
          <span aria-hidden="true" className="text-[var(--border-hairline)]">
            ·
          </span>
          <span className="font-mono text-[var(--text-secondary)]">
            {outcome.regimeLabel} ({params.gravityG.toFixed(3)} g)
          </span>
          <span aria-hidden="true" className="text-[var(--border-hairline)]">
            ·
          </span>
          <span
            className="font-medium"
            style={{
              color:
                outcome.overallState === 'critical'
                  ? 'var(--status-critical)'
                  : outcome.overallState === 'elevated'
                  ? 'var(--status-elevated)'
                  : outcome.overallState === 'suppressed'
                  ? 'var(--status-suppressed)'
                  : 'var(--status-nominal)',
            }}
          >
            {outcome.statusLabel}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            aria-label={isPlaying ? 'Pause simulation' : 'Play simulation'}
            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium bg-[var(--bg-card)] border border-[var(--border-hairline)] rounded-md text-[var(--text-primary)] hover:bg-[var(--bg-hover)] cursor-pointer"
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Play</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setStepTick((s) => s + 1);
            }}
            aria-label="Step simulation forward"
            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium bg-[var(--bg-card)] border border-[var(--border-hairline)] rounded-md text-[var(--text-primary)] hover:bg-[var(--bg-hover)] cursor-pointer"
          >
            <StepForward className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Step</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(true);
              setStepTick((s) => s + 1);
            }}
            aria-label="Reset simulation canvas"
            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium bg-[var(--bg-card)] border border-[var(--border-hairline)] rounded-md text-[var(--text-primary)] hover:bg-[var(--bg-hover)] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Interactive Deep-Space Canvas */}
      <div className="relative bg-[#0B1120]">
        <canvas
          ref={canvasRef}
          data-testid="simulation-canvas"
          data-regime={regime}
          data-state={outcome.overallState}
          width={760}
          height={240}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setProbeCoords(null)}
          className="w-full h-[210px] sm:h-[240px] block cursor-crosshair"
        />

        {/* Compact HUD Coordinate & Legend Strip */}
        <div className="px-4 py-2 bg-[#0F172A] border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono text-slate-300">
          <div className="flex items-center gap-4">
            <span className="text-sky-400">■ Primary Flux</span>
            <span className="text-amber-400">■ Radiation / Stress</span>
            <span className="text-emerald-400">■ AI Control Twin</span>
          </div>
          <div>
            {probeCoords ? (
              <span>
                PROBE X:{probeCoords.x} Y:{probeCoords.y}
              </span>
            ) : (
              <span>
                STABILITY ENVELOPE: {outcome.stabilityIndex}/100 · RAD:{params.radiationFlux} · LOAD:{params.mechanicalLoad}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
