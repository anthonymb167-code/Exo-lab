import type {
  AcquisitionFormat,
  CalibrationState,
  FormatAdaptationTuning,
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
