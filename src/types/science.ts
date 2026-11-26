export type ScienceRoot =
  | 'bio_health'
  | 'chem_materials'
  | 'physics_space'
  | 'cross_disciplinary';

export type AcademicLevel = 'undergrad' | 'grad' | 'phd';

export type SettingSource =
  | 'academic'
  | 'factory'
  | 'internship'
  | 'external_literature';

export type SpaceRegime =
  | 'earth_pin'
  | 'leo'
  | 'lunar'
  | 'mars'
  | 'deep_space'
  | 'extreme_frontier';

export type AcquisitionFormat =
  | 'visual_node_map'
  | 'interactive_sim'
  | 'audio_script_beat'
  | 'lean_tap_stream'
  | 'system_narrative'
  | 'first_principles_matrix';

export type TermCategory = 'scientific' | 'industrial' | 'context_shifted';

export interface TermCard {
  term: string;
  normalizedKey: string;
  category: TermCategory;
  what: string;
  how: string;
  where: string;
  which: string;
  spaceAiLink: string;
  audioScript: string;
  visualPrompt: string;
  nestedTags: string[];
  followUpSuggestions: string[];
}

export interface FlowNode {
  id: string;
  label: string;
  summary: string;
  regimeTag: 'baseline' | 'orbital' | 'frontier' | 'ai';
  linkedTerms: string[];
}

export interface NarrativeStage {
  stageLabel:
    | 'Entry Gate'
    | 'Bottleneck / Filter'
    | 'Systemic Consequence'
    | 'AI / Space Override';
  telemetryTag: 'BOTTLENECK' | 'THRESHOLD' | 'LOCKED INSIGHT';
  headline: string;
  narrative: string;
}

export interface SystemNarrativeVariant {
  anomalyHook: string;
  stages: NarrativeStage[];
}

export interface FirstPrinciplesMatrixVariant {
  invariantCore: {
    governingLaw: string;
    axiom: string;
  };
  couplingMatrix: Array<{
    molecular: string;
    spaceDrift: string;
    aiCountermeasure: string;
  }>;
  edgeCaseFalsification: {
    condition: string;
    inversionOutcome: string;
  };
  synthesisRelay: string;
}

export interface FormatVariantContent {
  visualNodeMap: {
    nodes: FlowNode[];
    connections: Array<{ from: string; to: string; label: string }>;
  };
  interactiveSimPrompt: {
    scenarioPrompt: string;
    decisionCheckpoints: Array<{
      id: string;
      prompt: string;
      nominalResponse: string;
      stressResponse: string;
    }>;
  };
  audioScriptBeat: {
    estimatedSeconds: number;
    beats: Array<{
      cue: string;
      spokenLine: string;
    }>;
  };
  leanTapStream: {
    bullets: string[];
  };
  highMomentumNarrative?: SystemNarrativeVariant;
  firstPrinciplesMatrix?: FirstPrinciplesMatrixVariant;
}

export interface SimulationAxisSpec {
  id: string;
  label: string;
  unit: string;
  earthNominal: string;
  sensitivityWeight: number;
}

export interface MechanismData {
  id: string;
  title: string;
  subtitle: string;
  scienceRoot: ScienceRoot;
  level: AcademicLevel;
  setting: SettingSource;
  sourceExcerpt?: string;
  isStarter?: boolean;
  /** Concise 1-3 line Earth anchor */
  earthBaselinePin: string;
  /** Majority Space + AI sections */
  orbitalShifts: {
    summary: string;
    mechanisms: string[];
    factoryToSpaceBridge: string;
  };
  deepSpaceFrontier: {
    summary: string;
    edgeCases: string[];
    closedLoopConstraints: string;
  };
  aiNavigator: {
    summary: string;
    predictiveLoop: string;
    anomalyHandling: string;
  };
  formatVariants: FormatVariantContent;
  termDictionary: Record<string, TermCard>;
  simulationProfile: {
    visualMode: 'pharmacokinetic' | 'barrier_cascade' | 'flow_reactor' | 'wave_propellant';
    primaryOutputs: SimulationAxisSpec[];
    cascadeRules: {
      gravityFactor: number;
      radiationFactor: number;
      loadFactor: number;
      varianceFactor: number;
    };
  };
  crossScienceLinks: Array<{
    targetId: string;
    title: string;
    bridgeReason: string;
  }>;
  updatedAt: number;
}

export interface SimulatorParams {
  gravityG: number; // 0 to 1.5 g
  radiationFlux: number; // 0 to 100 relative index
  mechanicalLoad: number; // 0 to 100 relative stress/load
  batchVariance: number; // 0 to 100 relative variance/tolerance drift
}

export type DirectionalState = 'nominal' | 'elevated' | 'suppressed' | 'critical';

export interface CascadeStep {
  stage: string;
  direction: DirectionalState;
  statusGlyph: string;
  qualitativeShift: string;
  aiAction: string;
}

export interface SimulationOutcome {
  regime: SpaceRegime;
  regimeLabel: string;
  overallState: DirectionalState;
  statusLabel: string;
  stabilityIndex: number; // Qualitative 0-100 composite index for directional visualization
  axisShifts: Array<{
    id: string;
    label: string;
    direction: DirectionalState;
    deltaLabel: string;
    qualitativeNote: string;
  }>;
  cascade: CascadeStep[];
  industrialToSpaceNote: string;
}

export interface SnapshotPin {
  id: string;
  mechanismId: string;
  mechanismTitle: string;
  regime: SpaceRegime;
  params: SimulatorParams;
  outcome: SimulationOutcome;
  note: string;
  createdAt: number;
}

export interface FormatAdaptationTuning {
  pacing: 'compact' | 'balanced' | 'stepwise';
  visualDensity: 'high_diagram' | 'balanced' | 'minimal_text';
  interactiveHookStrength: 'guided' | 'sandbox' | 'challenge';
  iterationRound: number;
  lastFeedbackReason?: string;
}

export interface CalibrationState {
  activeFormat: AcquisitionFormat;
  locked: boolean;
  tuning: FormatAdaptationTuning;
  ratings: Partial<Record<AcquisitionFormat, 'clicks' | 'partial' | 'skip'>>;
  history: Array<{
    format: AcquisitionFormat;
    rating: 'clicks' | 'partial' | 'skip';
    round: number;
    timestamp: number;
  }>;
}

export interface CuriosityMemory {
  tappedTerms: Array<{ term: string; count: number; lastSeen: number }>;
  skippedTerms: string[];
  preferredLevel: AcademicLevel;
  preferredSetting: SettingSource;
  savedIndustryNotes: Array<{
    id: string;
    title: string;
    content: string;
    createdAt: number;
  }>;
  recentMechanismIds: string[];
}

export interface SyncQueueItem {
  id: string;
  type: 'generate_mechanism' | 'expand_term';
  payload: Record<string, unknown>;
  createdAt: number;
  status: 'queued' | 'syncing' | 'error';
  errorMessage?: string;
}
