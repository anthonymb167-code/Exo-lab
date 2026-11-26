import type {
  CascadeStep,
  DirectionalState,
  MechanismData,
  SimulationOutcome,
  SimulatorParams,
  SnapshotPin,
  SpaceRegime,
} from '../types/science';

export interface RegimeDescriptor {
  id: SpaceRegime;
  label: string;
  shortLabel: string;
  gravityG: number;
  radiationFlux: number;
  thermalDeltaDesc: string;
  baselineSummary: string;
  defaultLoad: number;
  defaultVariance: number;
}

export const SPACE_REGIMES: Record<SpaceRegime, RegimeDescriptor> = {
  earth_pin: {
    id: 'earth_pin',
    label: 'Earth Baseline Pin',
    shortLabel: 'Earth Pin',
    gravityG: 1.0,
    radiationFlux: 4,
    thermalDeltaDesc: '1 atm convective air, 20–25 °C nominal ambient',
    baselineSummary: 'Standard terrestrial convection, gravity-driven buoyancy, and ambient shielding.',
    defaultLoad: 25,
    defaultVariance: 12,
  },
  leo: {
    id: 'leo',
    label: 'LEO / Microgravity',
    shortLabel: 'LEO (µg)',
    gravityG: 0.0001,
    radiationFlux: 38,
    thermalDeltaDesc: '90-min orbital eclipse cycle, zero buoyant convection',
    baselineSummary: 'Microgravity eliminates sedimentation and thermal convection; surface tension & diffusion dominate.',
    defaultLoad: 42,
    defaultVariance: 24,
  },
  lunar: {
    id: 'lunar',
    label: 'Lunar Surface (1/6 g)',
    shortLabel: 'Lunar',
    gravityG: 0.165,
    radiationFlux: 64,
    thermalDeltaDesc: '14-day extreme cold/hot soak + abrasive silicate regolith dust',
    baselineSummary: 'Partial gravity slows settling while unshielded cosmic flux and abrasive dust stress seals.',
    defaultLoad: 58,
    defaultVariance: 36,
  },
  mars: {
    id: 'mars',
    label: 'Mars Habitat (0.38 g)',
    shortLabel: 'Mars',
    gravityG: 0.38,
    radiationFlux: 54,
    thermalDeltaDesc: 'Thin CO2 atmosphere, perchlorate dust, 6–24 min comm lag',
    baselineSummary: 'Reduced hydrostatic head combined with autonomous closed-loop resupply delays.',
    defaultLoad: 52,
    defaultVariance: 32,
  },
  deep_space: {
    id: 'deep_space',
    label: 'Deep-Space Transit',
    shortLabel: 'Deep Space',
    gravityG: 0.0,
    radiationFlux: 82,
    thermalDeltaDesc: 'Continuous GCR/SPE particle flux, zero external resupply',
    baselineSummary: 'Long-duration closed-loop metabolism/manufacturing under unattenuated ionizing flux.',
    defaultLoad: 74,
    defaultVariance: 48,
  },
  extreme_frontier: {
    id: 'extreme_frontier',
    label: 'Extreme Frontier Sandbox',
    shortLabel: 'Extreme',
    gravityG: 0.0,
    radiationFlux: 96,
    thermalDeltaDesc: 'High-energy particle storms, cryogenic-to-radiative thermal spikes',
    baselineSummary: 'Edge-case operational envelope testing nonlinear barrier and control-twin limits.',
    defaultLoad: 90,
    defaultVariance: 68,
  },
};

export function getDefaultParamsForRegime(regime: SpaceRegime): SimulatorParams {
  const spec = SPACE_REGIMES[regime];
  return {
    gravityG: spec.gravityG,
    radiationFlux: spec.radiationFlux,
    mechanicalLoad: spec.defaultLoad,
    batchVariance: spec.defaultVariance,
  };
}

function classifyDirection(score: number, allowSuppressed = true): DirectionalState {
  if (score >= 76) return 'critical';
  if (score >= 48) return 'elevated';
  if (allowSuppressed && score <= 18) return 'suppressed';
  return 'nominal';
}

function glyphForState(state: DirectionalState): string {
  switch (state) {
    case 'critical':
      return '◆ Critical Shift';
    case 'elevated':
      return '▲ Elevated Drift';
    case 'suppressed':
      return '▼ Suppressed Flow';
    default:
      return '● Nominal Envelope';
  }
}

/**
 * Deterministic directional & qualitative simulation engine.
 * Never fabricates fake experimental numbers — produces directional shifts,
 * qualitative cascade chains, and a composite stability envelope index.
 */
export function runDigitalTwinSimulation(
  mechanism: MechanismData,
  regime: SpaceRegime,
  params: SimulatorParams
): SimulationOutcome {
  const spec = SPACE_REGIMES[regime];
  const rules = mechanism.simulationProfile.cascadeRules;

  // Compute microgravity deviation from 1g Earth baseline
  const gravityDeviation = Math.abs(1 - params.gravityG);
  const stressVector =
    gravityDeviation * 34 * rules.gravityFactor +
    (params.radiationFlux / 100) * 32 * rules.radiationFactor +
    (params.mechanicalLoad / 100) * 20 * rules.loadFactor +
    (params.batchVariance / 100) * 24 * rules.varianceFactor;

  const normalizedStress = Math.max(0, Math.min(100, Math.round(stressVector)));
  const stabilityIndex = Math.max(4, Math.min(99, Math.round(100 - normalizedStress * 0.88)));

  const overallState = classifyDirection(normalizedStress, params.gravityG < 0.5);

  const axisShifts = mechanism.simulationProfile.primaryOutputs.map((axis, index) => {
    const rawAxisStress =
      normalizedStress * axis.sensitivityWeight * (index % 2 === 0 ? 1.05 : 0.92);
    const direction = classifyDirection(rawAxisStress, params.gravityG < 0.5);

    let deltaLabel = 'Steady vs Earth pin';
    let qualitativeNote = 'Within baseline terrestrial operating corridor.';

    if (direction === 'critical') {
      deltaLabel = 'Nonlinear regime divergence';
      qualitativeNote = `High ${
        params.gravityG < 0.2 ? 'microgravity transport shift' : 'combined radiation/load coupling'
      } pushes ${axis.label.toLowerCase()} beyond static Earth tolerances.`;
    } else if (direction === 'elevated') {
      deltaLabel = 'Upward drift / compensation active';
      qualitativeNote = `Directional drift detected in ${axis.label.toLowerCase()}; closed-loop AI trimming is compensating.`;
    } else if (direction === 'suppressed') {
      deltaLabel = 'Damped / boundary-limited';
      qualitativeNote = `Convective or gradient driving force is reduced relative to Earth baseline (${axis.earthNominal}).`;
    }

    return {
      id: axis.id,
      label: axis.label,
      direction,
      deltaLabel,
      qualitativeNote,
    };
  });

  const isMicroG = params.gravityG < 0.15;
  const isHighRad = params.radiationFlux >= 60;
  const isHighVar = params.batchVariance >= 45;

  const cascade: CascadeStep[] = [
    {
      stage: '01. Transport & Gradient Boundary',
      direction: isMicroG ? 'suppressed' : 'nominal',
      statusGlyph: glyphForState(isMicroG ? 'suppressed' : 'nominal'),
      qualitativeShift: isMicroG
        ? 'Buoyancy-driven convection collapses; diffusion and capillary surface tension dictate boundary mixing.'
        : 'Gravitational hydrostatic gradient remains partially active, preserving directional settling.',
      aiAction: isMicroG
        ? 'AI twin switches from convective empirical curves to diffusion-capillary transport priors.'
        : 'AI twin calibrates partial-g hydrostatic offset against Earth reference.',
    },
    {
      stage: '02. Barrier, Reaction & Stress Coupling',
      direction: isHighRad || params.mechanicalLoad > 65 ? 'elevated' : 'nominal',
      statusGlyph: glyphForState(
        isHighRad || params.mechanicalLoad > 65 ? 'elevated' : 'nominal'
      ),
      qualitativeShift: isHighRad
        ? 'Ionizing flux accelerates oxidative / radiolytic stress across membranes, seals, or reactive intermediates.'
        : 'Thermal and mechanical load remain manageable within nominal structural margins.',
      aiAction: isHighRad
        ? 'Navigator triggers preemptive shielding orientation or antioxidant/stabilizer buffer adjustment.'
        : 'Navigator monitors inline telemetry drift without intervention.',
    },
    {
      stage: '03. Closed-Loop Tolerance & Output Integrity',
      direction: isHighVar || normalizedStress >= 72 ? 'critical' : overallState,
      statusGlyph: glyphForState(
        isHighVar || normalizedStress >= 72 ? 'critical' : overallState
      ),
      qualitativeShift: isHighVar
        ? 'Batch/process variance compounds with off-Earth delays, narrowing safe recovery headroom.'
        : 'Closed-loop feedback absorbs parameter variance before product/physiological safety margins erode.',
      aiAction:
        isHighVar || normalizedStress >= 72
          ? 'Autonomous fault containment isolates drifting loop and proposes damped step-down.'
          : 'Continuous digital-twin synchronization logs nominal envelope.',
    },
  ];

  const industrialToSpaceNote = `${mechanism.orbitalShifts.factoryToSpaceBridge} (${spec.label}: ${spec.thermalDeltaDesc})`;

  return {
    regime,
    regimeLabel: spec.label,
    overallState,
    statusLabel: glyphForState(overallState),
    stabilityIndex,
    axisShifts,
    cascade,
    industrialToSpaceNote,
  };
}

export function compareSnapshots(a: SnapshotPin, b: SnapshotPin): {
  stabilityDelta: number;
  gravityDelta: number;
  radiationDelta: number;
  summary: string;
} {
  const stabilityDelta = b.outcome.stabilityIndex - a.outcome.stabilityIndex;
  const gravityDelta = Number((b.params.gravityG - a.params.gravityG).toFixed(3));
  const radiationDelta = b.params.radiationFlux - a.params.radiationFlux;

  const directionWord =
    stabilityDelta > 0
      ? 'higher stability headroom'
      : stabilityDelta < 0
      ? 'tighter stability margin'
      : 'equivalent stability margin';

  return {
    stabilityDelta,
    gravityDelta,
    radiationDelta,
    summary: `${b.outcome.regimeLabel} shows ${directionWord} (${
      stabilityDelta >= 0 ? '+' : ''
    }${stabilityDelta} index pts) vs ${a.outcome.regimeLabel}.`,
  };
}
