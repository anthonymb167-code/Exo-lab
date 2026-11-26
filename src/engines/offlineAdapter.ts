import type {
  AcademicLevel,
  MechanismData,
  ScienceRoot,
  SettingSource,
  TermCard,
} from '../types/science';
import { classifyTermCategory, normalizeTermKey } from './termEngine';

interface BuildOfflineInput {
  topic: string;
  scienceRoot: ScienceRoot;
  level: AcademicLevel;
  setting: SettingSource;
  externalNotes?: string;
}

const DOMAIN_TERMS_DEFAULT = [
  'drift',
  'tolerance',
  'gradient',
  'phase',
  'load',
  'flux',
  'twin',
  'signal',
  'batch',
  'barrier',
];

function buildTermCard(
  term: string,
  topic: string,
  scienceRoot: ScienceRoot,
  setting: SettingSource,
  allTerms: string[]
): TermCard {
  const norm = normalizeTermKey(term);
  const category = classifyTermCategory(term);
  const nested = allTerms
    .filter((t) => normalizeTermKey(t) !== norm)
    .slice(0, 3);

  const settingLabel =
    setting === 'factory'
      ? 'continuous manufacturing line'
      : setting === 'internship'
      ? 'field/lab placement bench'
      : setting === 'external_literature'
      ? 'imported industry/intern specification'
      : 'research benchmark';

  return {
    term: term.charAt(0).toUpperCase() + term.slice(1),
    normalizedKey: norm,
    category,
    what: `Core ${category.replace('_', ' ')} parameter governing ${term.toLowerCase()} inside ${topic}.`,
    how: `Couples local driving forces, boundary transfer rates, and control tolerances across the ${settingLabel}.`,
    where: `Active interfaces of ${topic} (${scienceRoot.replace('_', ' ')}) and corresponding off-Earth closed-loop hardware.`,
    which: `Determines whether ${topic} remains stable or diverges when environmental regimes shift off Earth.`,
    spaceAiLink: `Under microgravity or elevated radiation flux, ${term.toLowerCase()} shifts away from terrestrial curves; an AI digital twin tracks this deviation continuously.`,
    audioScript: `${term} in ${topic} sets how cleanly the system holds stability when moved from Earth to orbital or deep-space constraints.`,
    visualPrompt: `Technical schematic of ${term} dynamics inside ${topic}, highlighting Earth baseline vs orbital Space + AI compensation loop.`,
    nestedTags: nested,
    followUpSuggestions: [
      `How does ${term} behave under lunar 1/6 g vs LEO microgravity?`,
      `What early sensor signature detects ${term} failure?`,
    ],
  };
}

/**
 * Deterministic offline synthesizer used when user is in Offline Mode
 * or queues an AI generation while disconnected.
 */
export function buildDeterministicOfflineMechanism(
  input: BuildOfflineInput
): MechanismData {
  const cleanTitle = input.topic.trim() || 'Custom Process & Space+AI Mechanism';
  const noteSnippet = input.externalNotes?.trim()
    ? input.externalNotes.trim().slice(0, 180)
    : '';

  const extractedTokens = new Set<string>(DOMAIN_TERMS_DEFAULT.slice(0, 6));
  if (noteSnippet) {
    for (const candidate of DOMAIN_TERMS_DEFAULT) {
      if (noteSnippet.toLowerCase().includes(candidate)) {
        extractedTokens.add(candidate);
      }
    }
  }
  const termList = Array.from(extractedTokens);
  const termDictionary: Record<string, TermCard> = {};
  for (const t of termList) {
    const key = normalizeTermKey(t);
    termDictionary[key] = buildTermCard(
      t,
      cleanTitle,
      input.scienceRoot,
      input.setting,
      termList
    );
  }

  const visualMode =
    input.scienceRoot === 'bio_health'
      ? 'pharmacokinetic'
      : input.scienceRoot === 'chem_materials'
      ? 'flow_reactor'
      : input.scienceRoot === 'physics_space'
      ? 'wave_propellant'
      : 'barrier_cascade';

  const id = `custom_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;

  return {
    id,
    title: cleanTitle,
    subtitle: `${input.level.toUpperCase()} · ${input.setting.replace('_', ' ')} · Offline Deterministic Twin`,
    scienceRoot: input.scienceRoot,
    level: input.level,
    setting: input.setting,
    sourceExcerpt: noteSnippet || undefined,
    isStarter: false,
    earthBaselinePin: noteSnippet
      ? `On Earth, ${cleanTitle} operates within baseline ${input.setting.replace('_', ' ')} constraints ("${noteSnippet.slice(0, 110)}...") anchored by convective transport and nominal [tolerance].`
      : `On Earth, ${cleanTitle} relies on 1g convection, ambient thermal [gradient] stability, and standard operating [tolerance] windows.`,
    orbitalShifts: {
      summary: `Shifting ${cleanTitle} into LEO or partial gravity suppresses natural settling and reshapes transport [flux], boundary [barrier] behavior, and sensor [signal] fidelity.`,
      mechanisms: [
        `Buoyancy collapse alters internal mixing [phase] and thickens diffusion boundary layers around critical surfaces.`,
        `Thermal cycling and radiation [load] accelerate material or biochemical [drift] relative to Earth factory/lab baselines.`,
        noteSnippet
          ? `Imported external SOP/intern observation translates into closed-loop telemetry: ${noteSnippet.slice(0, 120)}`
          : `Terrestrial [batch] variance tolerances compress once manual intervention and gravity-assisted separation vanish.`,
      ],
      factoryToSpaceBridge:
        'Terrestrial lab/factory tolerances, SOP checkpoints, and contamination limits map directly onto sealed orbital modules with automated inline QA.',
    },
    deepSpaceFrontier: {
      summary:
        'Deep-space transit adds sustained ionizing radiation, communication latency, and zero external resupply, stressing every closed-loop margin.',
      edgeCases: [
        'Coupled thermal-radiation extremes trigger nonlinear [drift] across unshielded membranes, catalysts, or sensors.',
        'Consumable scarcity turns minor [batch] defects into closed-loop recovery requirements rather than disposable scrap.',
      ],
      closedLoopConstraints:
        'All reagents, thermal energy, and structural tolerances must self-stabilize without terrestrial supply chains.',
    },
    aiNavigator: {
      summary: `An onboard predictive [twin] monitors multi-sensor [signal] streams to anticipate regime divergence and maintain closed-loop [tolerance].`,
      predictiveLoop:
        'Continuously compares observed telemetry against reduced-order physics/biochemical priors and trims actuator setpoints preemptively.',
      anomalyHandling:
        'Isolates drifting loops, switches to degraded-mode safe envelopes, and logs diagnostic state for sync when online.',
    },
    formatVariants: {
      visualNodeMap: {
        nodes: [
          {
            id: 'o1',
            label: 'Earth Baseline Anchor',
            summary: '1g convection & terrestrial SOP operating limits.',
            regimeTag: 'baseline',
            linkedTerms: ['tolerance', 'gradient'],
          },
          {
            id: 'o2',
            label: 'Orbital Transport Shift',
            summary: 'Microgravity alters boundary layers & phase separation.',
            regimeTag: 'orbital',
            linkedTerms: ['phase', 'flux'],
          },
          {
            id: 'o3',
            label: 'Deep-Space Stress Envelope',
            summary: 'Radiation & closed-loop latency compress safety headroom.',
            regimeTag: 'frontier',
            linkedTerms: ['load', 'drift'],
          },
          {
            id: 'o4',
            label: 'AI Digital Twin Loop',
            summary: 'Predictive anomaly containment & autonomous re-tuning.',
            regimeTag: 'ai',
            linkedTerms: ['twin', 'signal'],
          },
        ],
        connections: [
          { from: 'o1', to: 'o2', label: 'Gravity drop' },
          { from: 'o2', to: 'o3', label: 'Radiation & delay' },
          { from: 'o3', to: 'o4', label: 'Closed-loop trim' },
        ],
      },
      interactiveSimPrompt: {
        scenarioPrompt: `You are adapting ${cleanTitle} from terrestrial ${input.setting.replace('_', ' ')} conditions to an autonomous orbital payload.`,
        decisionCheckpoints: [
          {
            id: 'd1',
            prompt: 'Which failure mode surfaces first when gravity drops near zero?',
            nominalResponse: 'Assume terrestrial mixing and dissipation curves remain identical.',
            stressResponse: 'Monitor boundary-layer thickening, phase trapping, and sensor baseline drift.',
          },
        ],
      },
      audioScriptBeat: {
        estimatedSeconds: 22,
        beats: [
          {
            cue: 'Earth Pin',
            spokenLine: `On Earth, ${cleanTitle} counts on gravity settling and ambient cooling to hold tight tolerances.`,
          },
          {
            cue: 'Space Shift',
            spokenLine: 'Off Earth, diffusion and radiation reshape every gradient, compressing your recovery margin.',
          },
          {
            cue: 'AI Co-Processor',
            spokenLine: 'An onboard digital twin reads subtle signal drift early and tunes parameters automatically.',
          },
        ],
      },
      leanTapStream: {
        bullets: [
          `Earth baseline: 1g mixing and standard ${input.setting.replace('_', ' ')} [tolerance] anchor the process.`,
          'Orbital shift: Microgravity flattens convective [gradient] and alters [phase] behavior.',
          'Deep-space edge: Ionizing [load] and resupply gaps amplify [drift] across closed loops.',
          'AI navigator: Predictive [twin] monitors telemetry [signal] to trim setpoints autonomously.',
        ],
      },
      highMomentumNarrative: {
        anomalyHook: `[ANOMALY] Moving ${cleanTitle} off Earth collapses buoyancy-driven mixing and ambient cooling, exposing hidden [gradient] bottlenecks before standard SOP alarms trigger.`,
        stages: [
          {
            stageLabel: 'Entry Gate',
            telemetryTag: 'BOTTLENECK',
            headline: 'Terrestrial Anchor to 0g Interface',
            narrative: `Baseline ${input.setting.replace('_', ' ')} [tolerance] loses gravitational settling immediately upon orbital injection, forcing diffusion to govern initial boundary [flux].`,
          },
          {
            stageLabel: 'Bottleneck / Filter',
            telemetryTag: 'BOTTLENECK',
            headline: 'Boundary Layer & Phase Stagnation',
            narrative: `[BOTTLENECK] Unstirred diffusion layers thicken across active interfaces while trapped [phase] pockets restrict heat and reagent transfer.`,
          },
          {
            stageLabel: 'Systemic Consequence',
            telemetryTag: 'THRESHOLD',
            headline: 'Cumulative Drift Under Closed-Loop Load',
            narrative: `[THRESHOLD] Sustained radiation [load] and zero-resupply [batch] constraints compound calibration [drift] until terrestrial operating margins invert.`,
          },
          {
            stageLabel: 'AI / Space Override',
            telemetryTag: 'LOCKED INSIGHT',
            headline: 'Autonomous Twin Setpoint Lock',
            narrative: `[LOCKED INSIGHT] An onboard predictive [twin] filters real-time sensor [signal]s to recalibrate actuator pacing and preserve closed-loop [tolerance].`,
          },
        ],
      },
      firstPrinciplesMatrix: {
        invariantCore: {
          governingLaw: 'J_net = -D(dC/dx) | Margin = R_control - R_drift',
          axiom: `${cleanTitle} remains inside operational [tolerance] only while active control feedback compensates for lost buoyancy [gradient]s and cumulative orbital [load].`,
        },
        couplingMatrix: [
          {
            molecular: `Primary molecular/process coupling across ${cleanTitle} active boundary layers and phase interfaces.`,
            spaceDrift: `Microgravity flattens convective [gradient]s and traps secondary [phase] states while radiation drives [drift].`,
            aiCountermeasure: `Predictive digital [twin] fuses inline [signal]s to trim actuator [flux] before off-spec [batch] states occur.`,
          },
          {
            molecular: `Baseline ${input.setting.replace('_', ' ')} operating envelope and structural/redox reserve.`,
            spaceDrift: `Closed-loop resupply absence eliminates terrestrial discard/flush recovery paths under high [load].`,
            aiCountermeasure: `Autonomous anomaly isolation shifts subsystems into degraded-mode safe envelopes automatically.`,
          },
        ],
        edgeCaseFalsification: {
          condition: `1g Open-Loop Convective Steady State vs. 0g Closed-Loop Diffusion Regime`,
          inversionOutcome: `Empirical Earth transfer coefficients overestimate mixing rate and underestimate localized thermal/concentration spikes once gravity-driven convection vanishes.`,
        },
        synthesisRelay: `Lost convection compresses process margins; predictive twins modulate boundary flux to preserve closed-loop stability.`,
      },
    },
    termDictionary,
    simulationProfile: {
      visualMode,
      primaryOutputs: [
        {
          id: 'transport_rate',
          label: 'Transport & Boundary Flux',
          unit: 'flux',
          earthNominal: 'Convective nominal',
          sensitivityWeight: 1.0,
        },
        {
          id: 'stability_headroom',
          label: 'Closed-Loop Tolerance Margin',
          unit: 'margin',
          earthNominal: 'Standard spec',
          sensitivityWeight: 1.15,
        },
        {
          id: 'anomaly_pressure',
          label: 'Drift & Stress Coupling',
          unit: 'drift',
          earthNominal: 'Low variance',
          sensitivityWeight: 1.1,
        },
      ],
      cascadeRules: {
        gravityFactor: 1.0,
        radiationFactor: 1.05,
        loadFactor: 1.0,
        varianceFactor: 1.1,
      },
    },
    crossScienceLinks: [],
    updatedAt: Date.now(),
  };
}
