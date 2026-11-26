import { classifyTermCategory, normalizeTermKey } from '../engines/termEngine';
import type {
  AcademicLevel,
  FormatAdaptationTuning,
  MechanismData,
  ScienceRoot,
  SettingSource,
  SpaceRegime,
  TermCard,
} from '../types/science';

interface RawGeneratedResponse {
  title: string;
  subtitle: string;
  earthBaselinePin: string;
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
  visualNodes: Array<{
    id: string;
    label: string;
    summary: string;
    regimeTag: string;
    linkedTerms: string[];
  }>;
  scenarioPrompt: string;
  checkpoints: Array<{
    id: string;
    prompt: string;
    nominalResponse: string;
    stressResponse: string;
  }>;
  audioBeats: Array<{
    cue: string;
    spokenLine: string;
  }>;
  leanBullets: string[];
  highMomentumNarrative?: {
    anomalyHook: string;
    stages: Array<{
      stageLabel: string;
      telemetryTag: string;
      headline: string;
      narrative: string;
    }>;
  };
  firstPrinciplesMatrix?: {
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
  };
  termEntries: Array<{
    term: string;
    category: string;
    what: string;
    how: string;
    where: string;
    which: string;
    spaceAiLink: string;
    audioScript: string;
    visualPrompt: string;
    nestedTags: string[];
    followUpSuggestions?: string[];
  }>;
  primaryOutputs: Array<{
    id: string;
    label: string;
    unit: string;
    earthNominal: string;
    sensitivityWeight: number;
  }>;
}

export async function generateMechanismOnline(params: {
  topic: string;
  scienceRoot: ScienceRoot;
  level: AcademicLevel;
  setting: SettingSource;
  regime: SpaceRegime;
  externalNotes?: string;
}): Promise<MechanismData> {
  const res = await fetch('/api/mechanism/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || `API request failed (${res.status})`);
  }

  const g = data.generated as RawGeneratedResponse;
  const termDictionary: Record<string, TermCard> = {};
  for (const entry of g.termEntries ?? []) {
    const key = normalizeTermKey(entry.term);
    if (!key) continue;
    const cat =
      entry.category === 'industrial' || entry.category === 'context_shifted'
        ? entry.category
        : classifyTermCategory(entry.term);

    termDictionary[key] = {
      term: entry.term,
      normalizedKey: key,
      category: cat,
      what: entry.what,
      how: entry.how,
      where: entry.where,
      which: entry.which,
      spaceAiLink: entry.spaceAiLink,
      audioScript: entry.audioScript,
      visualPrompt: entry.visualPrompt,
      nestedTags: (entry.nestedTags ?? []).filter(
        (n) => normalizeTermKey(n) !== key
      ),
      followUpSuggestions: entry.followUpSuggestions ?? [],
    };
  }

  const visualMode =
    params.scienceRoot === 'bio_health'
      ? 'pharmacokinetic'
      : params.scienceRoot === 'chem_materials'
      ? 'flow_reactor'
      : params.scienceRoot === 'physics_space'
      ? 'wave_propellant'
      : 'barrier_cascade';

  const nodes = (g.visualNodes ?? []).map((n, idx) => ({
    id: n.id || `gn_${idx + 1}`,
    label: n.label,
    summary: n.summary,
    regimeTag: (['baseline', 'orbital', 'frontier', 'ai'].includes(n.regimeTag)
      ? n.regimeTag
      : idx === 0
      ? 'baseline'
      : idx === 1
      ? 'orbital'
      : idx === 2
      ? 'frontier'
      : 'ai') as 'baseline' | 'orbital' | 'frontier' | 'ai',
    linkedTerms: n.linkedTerms ?? [],
  }));

  const connections = nodes.slice(0, -1).map((n, i) => ({
    from: n.id,
    to: nodes[i + 1].id,
    label: i === 0 ? 'Space shift' : i === 1 ? 'Edge regime' : 'AI loop',
  }));

  const stageOrder: Array<
    'Entry Gate' | 'Bottleneck / Filter' | 'Systemic Consequence' | 'AI / Space Override'
  > = ['Entry Gate', 'Bottleneck / Filter', 'Systemic Consequence', 'AI / Space Override'];

  const highMomentumNarrative =
    g.highMomentumNarrative && g.highMomentumNarrative.stages?.length
      ? {
          anomalyHook: g.highMomentumNarrative.anomalyHook,
          stages: g.highMomentumNarrative.stages.slice(0, 4).map((s, idx) => ({
            stageLabel: stageOrder[idx] ?? 'Entry Gate',
            telemetryTag: (['BOTTLENECK', 'THRESHOLD', 'LOCKED INSIGHT'].includes(
              s.telemetryTag
            )
              ? s.telemetryTag
              : idx >= 3
              ? 'LOCKED INSIGHT'
              : idx === 2
              ? 'THRESHOLD'
              : 'BOTTLENECK') as 'BOTTLENECK' | 'THRESHOLD' | 'LOCKED INSIGHT',
            headline: s.headline,
            narrative: s.narrative,
          })),
        }
      : undefined;

  return {
    id: `ai_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    title: g.title || params.topic,
    subtitle: g.subtitle || `${params.level} · ${params.setting}`,
    scienceRoot: params.scienceRoot,
    level: params.level,
    setting: params.setting,
    sourceExcerpt: params.externalNotes?.trim() || undefined,
    isStarter: false,
    earthBaselinePin: g.earthBaselinePin,
    orbitalShifts: g.orbitalShifts,
    deepSpaceFrontier: g.deepSpaceFrontier,
    aiNavigator: g.aiNavigator,
    formatVariants: {
      visualNodeMap: { nodes, connections },
      interactiveSimPrompt: {
        scenarioPrompt: g.scenarioPrompt,
        decisionCheckpoints: g.checkpoints ?? [],
      },
      audioScriptBeat: {
        estimatedSeconds: Math.max(18, (g.audioBeats?.length ?? 3) * 8),
        beats: g.audioBeats ?? [],
      },
      leanTapStream: {
        bullets: g.leanBullets ?? [],
      },
      highMomentumNarrative,
      firstPrinciplesMatrix: g.firstPrinciplesMatrix,
    },
    termDictionary,
    simulationProfile: {
      visualMode,
      primaryOutputs:
        (g.primaryOutputs ?? []).length > 0
          ? g.primaryOutputs
          : [
              {
                id: 'primary_flux',
                label: 'Regime Transport Flux',
                unit: 'flux',
                earthNominal: 'Baseline 1g',
                sensitivityWeight: 1.0,
              },
              {
                id: 'tolerance_margin',
                label: 'Closed-Loop Tolerance Margin',
                unit: 'margin',
                earthNominal: 'Nominal spec',
                sensitivityWeight: 1.15,
              },
            ],
      cascadeRules: {
        gravityFactor: 1.05,
        radiationFactor: 1.1,
        loadFactor: 1.0,
        varianceFactor: 1.05,
      },
    },
    crossScienceLinks: [],
    updatedAt: Date.now(),
  };
}

export async function expandTermOnline(params: {
  term: string;
  mechanismTitle: string;
  question: string;
  regime: SpaceRegime;
  level: AcademicLevel;
  activeFormat?: string;
  externalNotes?: string;
  tappedHistory: string[];
}): Promise<string> {
  const res = await fetch('/api/term/expand', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || `Failed to expand term (${res.status})`);
  }
  return data.answer as string;
}

export async function iterateCalibrationOnline(params: {
  mechanismTitle: string;
  currentFormat: string;
  feedbackReason?: string;
  tuning: FormatAdaptationTuning;
}): Promise<string> {
  const res = await fetch('/api/calibration/iterate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || `Calibration request failed (${res.status})`);
  }
  return data.coachingNote as string;
}
