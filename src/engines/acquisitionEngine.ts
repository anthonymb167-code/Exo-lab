import type {
  AcquisitionFormat,
  CalibrationState,
  FirstPrinciplesMatrixVariant,
  FormatAdaptationTuning,
  MechanismData,
  SystemNarrativeVariant,
  TermCard,
} from '../types/science';

export interface FormatMetadata {
  id: AcquisitionFormat;
  title: string;
  shortTitle: string;
  bestFor: string;
  pacingSummary: string;
}

export const ACQUISITION_FORMATS: FormatMetadata[] = [
  {
    id: 'visual_node_map',
    title: 'Visual Flow / Node Map',
    shortTitle: 'Node Map',
    bestFor: 'Spatial thinkers who map cause-and-effect topology in one glance.',
    pacingSummary: 'Connected pipeline nodes with directional coupling arrows.',
  },
  {
    id: 'interactive_sim',
    title: 'Interactive Scenario / Simulation',
    shortTitle: 'Scenario Sim',
    bestFor: 'Hands-on learners who grasp systems by testing edge-case checkpoints.',
    pacingSummary: 'Active stressor decisions comparing nominal vs space failure modes.',
  },
  {
    id: 'audio_script_beat',
    title: 'Concise Audio / Spoken Script Beat',
    shortTitle: 'Audio Beats',
    bestFor: 'Auditory / rhythmic learners who retain tight 30-second narrative beats.',
    pacingSummary: 'Time-coded spoken beats playable via synthesized speech.',
  },
  {
    id: 'lean_tap_stream',
    title: 'Ultra-Lean Bullet / Tap Stream',
    shortTitle: 'Tap Stream',
    bestFor: 'Rapid scanners who want high-signal bullets with instant tag drill-downs.',
    pacingSummary: 'Zero-fluff scannable stream with inline recursive tags.',
  },
  {
    id: 'system_narrative',
    title: 'High-Momentum System Narrative',
    shortTitle: 'System Narrative',
    bestFor:
      'Mellow or tired flow states needing serialized cause-and-effect scientific momentum.',
    pacingSummary:
      '[ANOMALY] hook -> Entry Gate -> Bottleneck -> Consequence -> AI Override with telemetry payoffs.',
  },
  {
    id: 'first_principles_matrix',
    title: 'High-Density First-Principles Matrix',
    shortTitle: '1st-Principles Matrix',
    bestFor:
      'Peak analytical speed: zero filler, governing laws, parallel domain coupling, and falsification.',
    pacingSummary:
      '[INVARIANT CORE] -> [MULTI-DOMAIN COUPLING MATRIX] -> [EDGE-CASE FALSIFICATION] -> [SYNTHESIS RELAY].',
  },
];

export function createInitialCalibrationState(): CalibrationState {
  return {
    activeFormat: 'visual_node_map',
    locked: false,
    tuning: {
      pacing: 'balanced',
      visualDensity: 'balanced',
      interactiveHookStrength: 'guided',
      iterationRound: 1,
    },
    ratings: {},
    history: [],
  };
}

const FORMAT_ORDER: AcquisitionFormat[] = [
  'visual_node_map',
  'system_narrative',
  'first_principles_matrix',
  'interactive_sim',
  'lean_tap_stream',
  'audio_script_beat',
];

/**
 * Iterative calibration step:
 * - If user marks 'clicks', locks onto that format and records the fit.
 * - If user marks 'partial' or 'skip', rotates/adapts pacing, visualDensity, and hook strength
 *   toward an untried or better-aligned format until a lock is achieved.
 */
export function evaluateFormatFeedback(
  state: CalibrationState,
  format: AcquisitionFormat,
  rating: 'clicks' | 'partial' | 'skip',
  reason?: string
): CalibrationState {
  const nextRatings = { ...state.ratings, [format]: rating };
  const nextHistory = [
    ...state.history,
    {
      format,
      rating,
      round: state.tuning.iterationRound,
      timestamp: Date.now(),
    },
  ];

  if (rating === 'clicks') {
    return {
      ...state,
      activeFormat: format,
      locked: true,
      ratings: nextRatings,
      history: nextHistory,
      tuning: {
        ...state.tuning,
        lastFeedbackReason: reason,
      },
    };
  }

  // User indicated partial fit or skip -> adapt tuning parameters and advance recommendation
  const nextRound = state.tuning.iterationRound + 1;
  const nextTuning = adaptTuningParameters(state.tuning, format, rating, reason);

  // Pick next candidate format that hasn't been skipped yet, or cycle cleanly
  const unskipped = FORMAT_ORDER.find(
    (f) => f !== format && nextRatings[f] !== 'skip'
  );
  const fallbackIdx = (FORMAT_ORDER.indexOf(format) + 1) % FORMAT_ORDER.length;
  const nextFormat = unskipped ?? FORMAT_ORDER[fallbackIdx];

  return {
    ...state,
    activeFormat: nextFormat,
    locked: false,
    ratings: nextRatings,
    history: nextHistory,
    tuning: {
      ...nextTuning,
      iterationRound: nextRound,
    },
  };
}

export function switchAndLockFormat(
  state: CalibrationState,
  format: AcquisitionFormat
): CalibrationState {
  return evaluateFormatFeedback(
    state,
    format,
    'clicks',
    `Switched directly to ${format.replace(/_/g, ' ')}`
  );
}

function adaptTuningParameters(
  current: FormatAdaptationTuning,
  ratedFormat: AcquisitionFormat,
  rating: 'partial' | 'skip',
  reason?: string
): FormatAdaptationTuning {
  const updated: FormatAdaptationTuning = {
    ...current,
    lastFeedbackReason: reason,
  };

  if (rating === 'skip') {
    if (ratedFormat === 'lean_tap_stream') {
      updated.visualDensity = 'high_diagram';
      updated.pacing = 'stepwise';
    } else if (ratedFormat === 'visual_node_map') {
      updated.interactiveHookStrength = 'sandbox';
      updated.pacing = 'compact';
    } else if (ratedFormat === 'audio_script_beat') {
      updated.visualDensity = 'minimal_text';
      updated.pacing = 'compact';
    } else if (ratedFormat === 'system_narrative') {
      updated.visualDensity = 'minimal_text';
      updated.pacing = 'compact';
    } else if (ratedFormat === 'first_principles_matrix') {
      updated.visualDensity = 'balanced';
      updated.pacing = 'stepwise';
    } else {
      updated.pacing = 'stepwise';
      updated.interactiveHookStrength = 'challenge';
    }
  } else {
    // partial fit -> refine density and pacing
    updated.pacing = current.pacing === 'balanced' ? 'compact' : 'stepwise';
    updated.visualDensity =
      current.visualDensity === 'balanced' ? 'high_diagram' : 'minimal_text';
  }

  return updated;
}

export function triggerReTuneFormat(state: CalibrationState): CalibrationState {
  return {
    ...state,
    locked: false,
    ratings: {},
    tuning: {
      ...state.tuning,
      iterationRound: state.tuning.iterationRound + 1,
      lastFeedbackReason: 'User requested format re-calibration',
    },
  };
}

/**
 * Ensures any mechanism (including older cached IndexedDB records) always resolves
 * a clean High-Momentum System Narrative without fantasy metaphors.
 */
export function resolveSystemNarrative(
  mechanism: MechanismData
): SystemNarrativeVariant {
  if (
    mechanism.formatVariants.highMomentumNarrative &&
    mechanism.formatVariants.highMomentumNarrative.stages.length >= 4
  ) {
    return mechanism.formatVariants.highMomentumNarrative;
  }

  const firstShift =
    mechanism.orbitalShifts.mechanisms[0] ?? mechanism.orbitalShifts.summary;
  const firstEdge =
    mechanism.deepSpaceFrontier.edgeCases[0] ??
    mechanism.deepSpaceFrontier.summary;

  return {
    anomalyHook: `[ANOMALY] Off Earth, terrestrial assumptions for ${mechanism.title} fracture the moment convective [gradient] support and normal recovery headroom disappear.`,
    stages: [
      {
        stageLabel: 'Entry Gate',
        telemetryTag: 'BOTTLENECK',
        headline: 'Baseline Interface Transition',
        narrative: `${mechanism.earthBaselinePin} In orbital flight, reduced hydrostatic pressure immediately throttles initial transport [flux].`,
      },
      {
        stageLabel: 'Bottleneck / Filter',
        telemetryTag: 'BOTTLENECK',
        headline: 'Primary Rate-Limiting Constraint',
        narrative: `${firstShift} Uncompensated boundary resistance narrows operational [tolerance] before downstream compensation engages.`,
      },
      {
        stageLabel: 'Systemic Consequence',
        telemetryTag: 'THRESHOLD',
        headline: 'Cascade & Margin Compression',
        narrative: `${firstEdge} Cumulative [load] pushes the system toward nonlinear [drift] under closed-loop constraints.`,
      },
      {
        stageLabel: 'AI / Space Override',
        telemetryTag: 'LOCKED INSIGHT',
        headline: 'Autonomous Twin Stabilization',
        narrative: `${mechanism.aiNavigator.summary} ${mechanism.aiNavigator.anomalyHandling}`,
      },
    ],
  };
}

/**
 * Ensures any mechanism (including older cached IndexedDB records) always resolves
 * a High-Density First-Principles Matrix.
 */
export function resolveFirstPrinciplesMatrix(
  mechanism: MechanismData
): FirstPrinciplesMatrixVariant {
  if (
    mechanism.formatVariants.firstPrinciplesMatrix &&
    mechanism.formatVariants.firstPrinciplesMatrix.couplingMatrix.length > 0
  ) {
    return mechanism.formatVariants.firstPrinciplesMatrix;
  }

  return {
    invariantCore: {
      governingLaw: 'J = -D(dC/dx) + v·C | dM/dt = R_prod - R_clear',
      axiom: `${mechanism.title} holds steady-state stability only while clearance and control feedback outpace cumulative [flux] and environmental [drift].`,
    },
    couplingMatrix: [
      {
        molecular: mechanism.earthBaselinePin,
        spaceDrift: mechanism.orbitalShifts.summary,
        aiCountermeasure: mechanism.aiNavigator.predictiveLoop,
      },
      {
        molecular:
          mechanism.orbitalShifts.mechanisms[0] ??
          mechanism.orbitalShifts.factoryToSpaceBridge,
        spaceDrift:
          mechanism.deepSpaceFrontier.edgeCases[0] ??
          mechanism.deepSpaceFrontier.summary,
        aiCountermeasure: mechanism.aiNavigator.anomalyHandling,
      },
    ],
    edgeCaseFalsification: {
      condition:
        'Boundary Inversion: terrestrial open-loop convective steady state vs. microgravity diffusion-limited closed loop.',
      inversionOutcome:
        '1g empirical rate constants invert once buoyancy vanishes and consumables cannot be vented or resupplied.',
    },
    synthesisRelay:
      'Microgravity collapses convection; autonomous twins preserve stability by trimming flux before tolerance thresholds cross.',
  };
}

export interface AdaptedTermLabels {
  bannerTag: string;
  whatLabel: string;
  howLabel: string;
  whereLabel: string;
  whichLabel: string;
  spaceLabel: string;
  whatPrefix?: string;
  howPrefix?: string;
  wherePrefix?: string;
  whichPrefix?: string;
  spacePrefix?: string;
}

export function getTermCardFormatting(
  format: AcquisitionFormat,
  card: TermCard
): AdaptedTermLabels {
  if (format === 'system_narrative') {
    return {
      bannerTag: `[ANOMALY · ENTRY GATE] ${card.term} drives upstream state change before downstream limits surface.`,
      whatLabel: '01 · ENTRY DEFINITION · WHAT',
      howLabel: '02 · [BOTTLENECK] MECHANISM · HOW',
      whereLabel: '03 · SYSTEMIC CONSEQUENCE LOCUS · WHERE',
      whichLabel: '04 · [THRESHOLD] CONSEQUENCE · WHICH',
      spaceLabel: '[LOCKED INSIGHT] · AI / SPACE OVERRIDE',
      whatPrefix: '[ENTRY] ',
      howPrefix: '[BOTTLENECK] ',
      wherePrefix: '[CONSEQUENCE LOCUS] ',
      whichPrefix: '[THRESHOLD] ',
      spacePrefix: '[LOCKED INSIGHT] ',
    };
  }

  if (format === 'first_principles_matrix') {
    return {
      bannerTag: `[INVARIANT] ${card.term}: zero-filler rate coupling & falsification boundary.`,
      whatLabel: '[INVARIANT CORE] · WHAT',
      howLabel: '[COUPLING MECHANICS] · HOW',
      whereLabel: '[SYSTEM BOUNDARY] · WHERE',
      whichLabel: '[EDGE-CASE FALSIFICATION] · WHICH',
      spaceLabel: '[CONTROL OVERRIDE] · SPACE + AI',
      whatPrefix: '[INVARIANT] ',
      howPrefix: '[RATE LAW] ',
      wherePrefix: '[LOCUS] ',
      whichPrefix: '[BOUNDARY] ',
      spacePrefix: '[AI COUNTERMEASURE] ',
    };
  }

  return {
    bannerTag: '',
    whatLabel: 'WHAT',
    howLabel: 'HOW',
    whereLabel: 'WHERE',
    whichLabel: 'WHICH',
    spaceLabel: 'SPACE + AI LINK',
  };
}
