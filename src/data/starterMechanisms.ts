import type { MechanismData } from '../types/science';

export const STARTER_MECHANISMS: MechanismData[] = [
  {
    id: 'acetaminophen_moa',
    title: 'Acetaminophen Mechanism of Action & Hepatic Clearance',
    subtitle: 'Central AM404 analgesic pathway vs oxidative NAPQI metabolic threshold',
    scienceRoot: 'bio_health',
    level: 'grad',
    setting: 'academic',
    isStarter: true,
    earthBaselinePin:
      'On Earth, oral acetaminophen crosses the blood-brain [barrier] to form AM404 (activating TRPV1/CB1) while hepatic CYP2E1 oxidizes a minor fraction into reactive NAPQI quenched by glutathione [clearance].',
    orbitalShifts: {
      summary:
        'Microgravity triggers cephalad fluid redistribution and lowers splanchnic portal venous pressure, altering hepatic first-pass [clearance] and shifting the [gradient] across central analgesic membranes.',
      mechanisms: [
        'Reduced gravitational hydrostatic pressure alters gastric emptying rate and erratic tablet dissolution [phase], delaying peak CNS [signal] onset.',
        'Cosmic ionizing radiation depletes baseline hepatic glutathione reserves faster, narrowing the safe [tolerance] margin before NAPQI adducts accumulate.',
        'Closed-habitat CO2 elevation shifts intracellular pH slightly acidotic, subtly modulating peroxidase-site [load] on prostaglandin H2 synthase.',
      ],
      factoryToSpaceBridge:
        'Terrestrial GMP blister-pack stability and batch dissolution uniformity translate directly to orbital radiation-hardened solid-state formulation and zero-convection dissolution modeling.',
    },
    deepSpaceFrontier: {
      summary:
        'On multi-year Mars transit, stored pharmaceuticals experience accelerated radiolytic degradation and crew pharmacogenomic enzyme [drift] under chronic circadian disruption.',
      edgeCases: [
        'Combined GCR exposure + caloric restriction drops glutathione synthesis rate, turning standard terrestrial dosing into a borderline oxidative [load] event.',
        'Expired orbital tablets accumulate hydrolysis impurities that mimic batch impurity spikes in terrestrial factory stability chambers.',
      ],
      closedLoopConstraints:
        'Zero external pharmacy resupply forces closed-loop onboard micro-synthesis or personalized micro-dosing tied to real-time crew metabolite biosensors.',
    },
    aiNavigator: {
      summary:
        'An autonomous pharmacokinetic digital [twin] continuously tracks crew hepatic enzyme biomarkers and predicts safe dosing windows before toxicity thresholds cross.',
      predictiveLoop:
        'Ingests salivary/capillary glutathione proxies, radiation dosimetry, and meal timing to dynamically adjust dose intervals rather than relying on static Earth 6-hour schedules.',
      anomalyHandling:
        'Flags early CYP2E1 induction [drift] (e.g., from concurrent flight medications or fasting) and recommends non-hepatic analgesic routing.',
    },
    formatVariants: {
      visualNodeMap: {
        nodes: [
          {
            id: 'n1',
            label: 'Oral Dissolution & Portal Flow',
            summary: 'Microgravity alters gastric mixing and splanchnic perfusion.',
            regimeTag: 'baseline',
            linkedTerms: ['clearance', 'phase'],
          },
          {
            id: 'n2',
            label: 'CNS Barrier -> AM404 Pathway',
            summary: 'Deacetylation to p-aminophenol and FAAH conjugation into AM404.',
            regimeTag: 'orbital',
            linkedTerms: ['barrier', 'signal'],
          },
          {
            id: 'n3',
            label: 'CYP2E1 -> NAPQI Stress Envelope',
            summary: 'Radiation & fasting shrink glutathione quenching headroom.',
            regimeTag: 'frontier',
            linkedTerms: ['tolerance', 'load'],
          },
          {
            id: 'n4',
            label: 'AI Pharmacokinetic Twin',
            summary: 'Dynamic dosing intervals recalibrated from metabolic telemetry.',
            regimeTag: 'ai',
            linkedTerms: ['twin', 'drift'],
          },
        ],
        connections: [
          { from: 'n1', to: 'n2', label: 'Central analgesia' },
          { from: 'n1', to: 'n3', label: 'Oxidative split' },
          { from: 'n3', to: 'n4', label: 'Biomarker feedback' },
        ],
      },
      interactiveSimPrompt: {
        scenarioPrompt:
          'A crew member in LEO reports musculoskeletal strain during an elevated solar particle event while fasting.',
        decisionCheckpoints: [
          {
            id: 'cp1',
            prompt: 'How do you adjust the dosing cadence under microgravity + radiation stress?',
            nominalResponse: 'Standard 1g terrestrial 4–6h dosing assumes full glutathione reserve and normal gastric motility.',
            stressResponse: 'Extend interval or reduce dose via AI twin because fasting + radiation accelerate glutathione depletion.',
          },
          {
            id: 'cp2',
            prompt: 'Which early indicator warns of narrowing metabolic tolerance?',
            nominalResponse: 'Waiting for elevated ALT/AST transaminases indicates late cellular injury.',
            stressResponse: 'Track glutathione redox drift and sulfur-conjugate urine ratio in real time.',
          },
        ],
      },
      audioScriptBeat: {
        estimatedSeconds: 26,
        beats: [
          {
            cue: 'Earth Pin',
            spokenLine: 'On Earth, acetaminophen relieves pain centrally via AM404 while the liver clears reactive NAPQI using glutathione.',
          },
          {
            cue: 'Orbital Shift',
            spokenLine: 'In microgravity, fluid shifts alter liver blood flow and cosmic radiation burns through glutathione reserves faster.',
          },
          {
            cue: 'AI Co-Processor',
            spokenLine: 'An onboard digital twin reads metabolic drift and radiation flux to tune micro-dosing before liver tolerance narrows.',
          },
        ],
      },
      leanTapStream: {
        bullets: [
          'Earth anchor: CNS [barrier] crossing -> AM404 analgesia; liver CYP2E1 -> NAPQI quenched by glutathione [clearance].',
          'LEO shift: Cephalad fluid shift slows portal perfusion and shifts tablet dissolution [phase].',
          'Deep-space risk: Chronic GCR flux depletes glutathione, compressing oxidative [tolerance] headroom.',
          'Factory bridge: Terrestrial dissolution [batch] QC translates to radiation-hardened solid-state stability.',
          'AI navigator: Pharmacokinetic [twin] detects early enzyme [drift] and adapts dose spacing autonomously.',
        ],
      },
      highMomentumNarrative: {
        anomalyHook:
          '[ANOMALY] A standard 1 g Earth dose given to a fasting astronaut during a solar particle event can push hepatic redox [tolerance] toward failure before plasma levels even peak.',
        stages: [
          {
            stageLabel: 'Entry Gate',
            telemetryTag: 'BOTTLENECK',
            headline: 'Gastric Unstirred Dissolution & BBB Split',
            narrative:
              'Without buoyancy mixing in microgravity, tablet disintegration stalls inside an unstirred GI [phase] layer, delaying portal influx before lipophilic drug crosses the CNS [barrier] to form analgesic AM404.',
          },
          {
            stageLabel: 'Bottleneck / Filter',
            telemetryTag: 'BOTTLENECK',
            headline: 'CYP2E1 Oxidation Outruns Sulfation',
            narrative:
              '[BOTTLENECK] Once Phase II glucuronidation and sulfation saturate, CYP2E1 shunts remaining substrate into reactive electrophile NAPQI—requiring immediate glutathione [clearance].',
          },
          {
            stageLabel: 'Systemic Consequence',
            telemetryTag: 'THRESHOLD',
            headline: 'Redox Reserve Collapse & Protein Adducts',
            narrative:
              '[THRESHOLD] Cosmic radiation and caloric deficit drain hepatic glutathione below 30% capacity; unbound NAPQI covalently binds mitochondrial proteins, triggering centrilobular necrosis.',
          },
          {
            stageLabel: 'AI / Space Override',
            telemetryTag: 'LOCKED INSIGHT',
            headline: 'Closed-Loop Micro-Dose Recalibration',
            narrative:
              '[LOCKED INSIGHT] A pharmacokinetic digital [twin] fuses radiation dosimetry and salivary redox [signal]s to stretch dose intervals before oxidative [load] crosses the injury threshold.',
          },
        ],
      },
      firstPrinciplesMatrix: {
        invariantCore: {
          governingLaw:
            'd[NAPQI]/dt = V_CYP2E1([APAP]) - k_GSH·[GSH]·[NAPQI]',
          axiom:
            'Analgesic efficacy scales with CNS AM404 synthesis rate, whereas hepatotoxicity triggers strictly when NAPQI generation outpaces hepatic glutathione [clearance].',
        },
        couplingMatrix: [
          {
            molecular:
              'CNS FAAH converts deacetylated p-aminophenol into AM404 (TRPV1/CB1 [signal]); hepatic CYP2E1 generates electrophilic NAPQI quenched by GSH.',
            spaceDrift:
              'Microgravity slows portal perfusion and GI dissolution [phase]; ionizing GCR depletes baseline GSH and narrows [tolerance] corridor.',
            aiCountermeasure:
              'PBPK digital [twin] tracks cumulative radiation [load] + fasting duration to lock dynamic dose spacing and flag CYP2E1 [drift].',
          },
          {
            molecular:
              'Phase II glucuronidation/sulfation capacity sets the shunt fraction diverted into Phase I oxidative pathways.',
            spaceDrift:
              'Hydrolysis impurities in long-duration stored [batch] cartridges add sub-therapeutic variance and liver enzyme stress.',
            aiCountermeasure:
              'Inline spectroscopy screens onboard solid-state cartridges and routes high-risk crew to non-hepatic analgesic protocols.',
          },
        ],
        edgeCaseFalsification: {
          condition:
            'Active Molecule vs. Prodrug Inversion (Acetaminophen AM404 routing vs. CYP2D6-dependent Codeine/Tramadol)',
          inversionOutcome:
            'CYP2E1 enzyme induction worsens acetaminophen NAPQI toxicity, whereas CYP2D6 genetic or circadian suppression nullifies prodrug analgesia altogether—inverting enzyme-inhibition vs. induction risk.',
        },
        synthesisRelay:
          'Maintain AM404 barrier flux while keeping CYP2E1 NAPQI output strictly below depleted orbital glutathione capacity.',
      },
    },
    termDictionary: {
      clearance: {
        term: 'Clearance',
        normalizedKey: 'clearance',
        category: 'context_shifted',
        what: 'Volume of plasma completely cleared of drug molecules per unit time by hepatic metabolism and renal excretion.',
        how: 'Enzyme conjugation (glucuronidation/sulfation) converts lipophilic drug into water-soluble metabolites pushed along a concentration [gradient].',
        where: 'Hepatocyte smooth endoplasmic reticulum and proximal renal tubules; in orbit, altered by shifted portal venous [load].',
        which: 'Governs how fast acetaminophen leaves circulation before toxic NAPQI outruns glutathione supply.',
        spaceAiLink: 'Microgravity redistributes splanchnic blood volume, forcing AI pharmacokinetic twins to recompute extraction ratios.',
        audioScript: 'Clearance is the rate your liver and kidneys scrub a drug from blood. In microgravity, shifted blood volume changes liver flow and slows or skews that scrubbing rate.',
        visualPrompt: 'Isometric hepatic sinusoid diagram showing reduced microgravity portal flow and glutathione conjugation flux.',
        nestedTags: ['gradient', 'load', 'phase'],
        followUpSuggestions: [
          'How does microgravity portal blood flow shift Phase II sulfation?',
          'How does an AI twin estimate clearance without venous blood draws?',
        ],
      },
      barrier: {
        term: 'Barrier',
        normalizedKey: 'barrier',
        category: 'context_shifted',
        what: 'Selective biological interface (blood-brain tight junctions or dermal stratum corneum) regulating molecular passage.',
        how: 'Tight-junction proteins (claudins, occludin) block paracellular leaks while lipophilic diffusion follows a concentration [gradient].',
        where: 'Cerebral capillary endothelium (BBB) for central analgesia; altered by intracranial fluid shifts in spaceflight.',
        which: 'Controls how quickly acetaminophen enters the CNS to convert into active AM404.',
        spaceAiLink: 'Spaceflight-associated neuro-ocular fluid shift increases intracranial pressure, subtly altering BBB permeability and transport [flux].',
        audioScript: 'A biological barrier is a selective gatekeeper. In space, headward fluid shifts press against the blood-brain barrier and alter drug entry.',
        visualPrompt: 'Cross-section of cerebral endothelial tight junctions with lipophilic drug diffusion arrows under orbital pressure.',
        nestedTags: ['gradient', 'flux', 'signal'],
        followUpSuggestions: [
          'Does SANS intracranial pressure alter BBB tight junctions?',
        ],
      },
      gradient: {
        term: 'Gradient',
        normalizedKey: 'gradient',
        category: 'context_shifted',
        what: 'Spatial difference in concentration, pressure, or chemical potential driving passive transport across a boundary.',
        how: 'Molecules flow down chemical potential gradients via Fickian diffusion when bulk convective mixing vanishes.',
        where: 'Across hepatocyte membranes, gastric lumen-to-blood interfaces, and bioreactor boundary layers.',
        which: 'Drives passive drug absorption and metabolite efflux once active pumps or blood perfusion slow down.',
        spaceAiLink: 'Without gravity-driven convection in microgravity, local unstirred diffusion [phase] layers thicken around tablets and cells.',
        audioScript: 'A gradient is the steepness of difference driving molecules from crowded to empty zones. Without gravity convection, boundary layers thicken and flatten those gradients.',
        visualPrompt: 'Dual comparison graph of steep Earth convective concentration gradient vs flattened microgravity diffusion boundary.',
        nestedTags: ['flux', 'phase'],
        followUpSuggestions: [
          'Why do unstirred diffusion layers thicken in microgravity?',
        ],
      },
      phase: {
        term: 'Phase',
        normalizedKey: 'phase',
        category: 'context_shifted',
        what: 'Distinct physical state (solid/liquid/gas) or sequential stage of hepatic metabolism (Phase I oxidation vs Phase II conjugation).',
        how: 'Phase I CYP2E1 introduces a reactive electrophile (NAPQI); Phase II enzymes attach glucuronide/sulfate/glutathione for safe [clearance].',
        where: 'Hepatocyte microsomes & cytosol, or solid-to-dissolved drug dissolution interface in the GI tract.',
        which: 'Determines the split between harmless excretion and reactive cellular stress.',
        spaceAiLink: 'Radiation-induced oxidative stress skews Phase I/II balance while microgravity slows solid-to-liquid tablet disintegration.',
        audioScript: 'Phase marks either a metabolic step or physical state transition. If Phase I oxidation outpaces Phase II quenching, reactive intermediates build up.',
        visualPrompt: 'Two-stage metabolic fork showing Phase I CYP2E1 vs Phase II glucuronidation and glutathione quenching.',
        nestedTags: ['tolerance', 'load'],
        followUpSuggestions: [
          'What happens when Phase II sulfation saturates under fasting?',
        ],
      },
      tolerance: {
        term: 'Tolerance',
        normalizedKey: 'tolerance',
        category: 'context_shifted',
        what: 'Allowable deviation or safety margin before a biological pathway or manufacturing spec crosses into failure.',
        how: 'Defined by the buffer capacity between therapeutic dose and glutathione depletion threshold (or factory spec upper/lower bounds).',
        where: 'Hepatic redox buffer capacity and pharmaceutical tablet potency/impurity limits.',
        which: 'Sets the ceiling on safe cumulative exposure during prolonged orbital stress.',
        spaceAiLink: 'Spaceflight compresses physiological tolerance windows, requiring tighter AI-monitored dosing bands.',
        audioScript: 'Tolerance is your safety headroom before failure. In space, radiation and fluid shifts shrink that headroom.',
        visualPrompt: 'Calibrated tolerance band gauge comparing wide Earth safety corridor against compressed deep-space margin.',
        nestedTags: ['drift', 'batch'],
        followUpSuggestions: [
          'How do GMP batch tolerances map to deep-space shelf life?',
        ],
      },
      load: {
        term: 'Load',
        normalizedKey: 'load',
        category: 'context_shifted',
        what: 'Cumulative metabolic, oxidative, mechanical, or thermal burden placed on a system per unit time.',
        how: 'Combines chemical substrate flux with parallel environmental stressors (ionizing ROS + fasting + co-medications).',
        where: 'Hepatic antioxidant pool or structural habitat/bioreactor subsystems.',
        which: 'When total oxidative load exceeds glutathione regeneration rate, covalent protein adducts form.',
        spaceAiLink: 'AI mission twins sum metabolic + radiation load rather than evaluating drug dose in isolation.',
        audioScript: 'Load is the total burden hitting a system at once—drug metabolism plus radiation and fasting stacked together.',
        visualPrompt: 'Stacked stress bar showing drug metabolic load plus cosmic radiation ROS load against glutathione ceiling.',
        nestedTags: ['drift', 'signal'],
        followUpSuggestions: [],
      },
      signal: {
        term: 'Signal',
        normalizedKey: 'signal',
        category: 'context_shifted',
        what: 'Biochemical activation cue (TRPV1/CB1 receptor cascade) or measurable sensor output above background noise.',
        how: 'AM404 binds TRPV1 and inhibits anandamide reuptake, descending serotonergic pain inhibition [signal] in the spinal cord.',
        where: 'Periaqueductal gray, dorsal horn synapses, and wearable biometric telemetry channels.',
        which: 'Produces analgesia without peripheral anti-inflammatory gastro-erosion.',
        spaceAiLink: 'Spaceflight neuroplasticity and sensor noise require AI filtering to separate true pain/inflammation signals from motion artifacts.',
        audioScript: 'A signal is an actionable message—either pain-gating receptors firing in the brain or clean biosensor data rising above noise.',
        visualPrompt: 'Neural synapse schematic highlighting AM404 activation of TRPV1 and CB1 pain-modulation pathway.',
        nestedTags: ['twin'],
        followUpSuggestions: [],
      },
      drift: {
        term: 'Drift',
        normalizedKey: 'drift',
        category: 'context_shifted',
        what: 'Gradual, uncommanded shift of enzyme expression, sensor calibration, or process parameters away from baseline.',
        how: 'Chronic microgravity + circadian shifts alter CYP enzyme transcription and drug excipient stability over weeks.',
        where: 'Crew hepatic transcriptomes, stored blister packs, and inline analytical sensors.',
        which: 'Causes Earth-calibrated dosing tables to slowly mispredict peak plasma levels during long missions.',
        spaceAiLink: 'AI continuously re-anchors digital twins against baseline drift using sparse non-invasive checkpoints.',
        audioScript: 'Drift is slow departure from baseline. Over months in space, both crew enzymes and stored pills drift away from Earth specs.',
        visualPrompt: 'Time-series curve showing Earth dosing model diverging from orbital metabolic trajectory over 180 days.',
        nestedTags: ['twin', 'batch'],
        followUpSuggestions: [],
      },
      twin: {
        term: 'Twin',
        normalizedKey: 'twin',
        category: 'context_shifted',
        what: 'Dynamic computational replica synchronized to a living organism, reactor, or spacecraft via live telemetry.',
        how: 'Combines mechanistic differential equations (PBPK) with real-time sensor updates to simulate future states before acting.',
        where: 'Onboard edge compute nodes in orbital habitats and automated pharma plants.',
        which: 'Forecasts glutathione depletion and optimal micro-dose timing before symptoms appear.',
        spaceAiLink: 'Essential when 20-minute Mars communication lag makes real-time Earth flight surgeon oversight impossible.',
        audioScript: 'A digital twin is a live mathematical shadow of your physiology or factory line that runs what-if futures in seconds.',
        visualPrompt: 'Synchronized dual-panel architecture linking biological telemetry stream to predictive PBPK state simulator.',
        nestedTags: ['flux'],
        followUpSuggestions: [],
      },
      flux: {
        term: 'Flux',
        normalizedKey: 'flux',
        category: 'context_shifted',
        what: 'Rate of flow of mass, molecules, energy, or ionizing particles across a unit surface area per second.',
        how: 'Quantified as J = -D (dC/dx) for diffusive molecular flux or particles/cm2/s for space radiation.',
        where: 'Cell membranes, capillary walls, and spacecraft hull shielding boundaries.',
        which: 'Sets the speed limit of both drug delivery and radiation-induced free-radical generation.',
        spaceAiLink: 'High-Z cosmic particle flux creates dense ionization tracks that challenge terrestrial antioxidant kinetics.',
        audioScript: 'Flux measures how much mass or energy crosses a surface each second—whether drug molecules entering cells or cosmic rays hitting tissue.',
        visualPrompt: 'Vector arrows crossing a membrane plane comparing molecular diffusion flux and particle radiation flux.',
        nestedTags: ['gradient'],
        followUpSuggestions: [],
      },
      batch: {
        term: 'Batch',
        normalizedKey: 'batch',
        category: 'industrial',
        what: 'Discrete manufacturing lot produced under uniform raw-material and process conditions with traceable QC.',
        how: 'Validated via statistical sampling for content uniformity, dissolution profile, and residual solvent limits.',
        where: 'Pharmaceutical granulation/tableting lines and orbital micro-manufacturing pods.',
        which: 'Ensures every dose carries identical active API load and predictable disintegration.',
        spaceAiLink: 'Deep space shifts from giant Earth batches to on-demand continuous micro-batches verified inline by AI spectroscopy.',
        audioScript: 'A batch is a single verified production lot. In deep space, giant factory batches give way to on-demand micro-synthesis.',
        visualPrompt: 'Comparison of terrestrial large-tank batch QC vs compact orbital continuous micro-synthesis cartridge.',
        nestedTags: ['tolerance'],
        followUpSuggestions: [],
      },
    },
    simulationProfile: {
      visualMode: 'pharmacokinetic',
      primaryOutputs: [
        {
          id: 'cns_analgesia',
          label: 'CNS AM404 Analgesic Flux',
          unit: 'rel. index',
          earthNominal: '100% baseline',
          sensitivityWeight: 0.85,
        },
        {
          id: 'gsh_headroom',
          label: 'Glutathione Clearance Headroom',
          unit: 'margin',
          earthNominal: 'High reserve',
          sensitivityWeight: 1.15,
        },
        {
          id: 'napqi_pressure',
          label: 'Oxidative NAPQI Adduct Pressure',
          unit: 'drift',
          earthNominal: 'Quenched',
          sensitivityWeight: 1.2,
        },
      ],
      cascadeRules: {
        gravityFactor: 0.9,
        radiationFactor: 1.25,
        loadFactor: 1.0,
        varianceFactor: 0.95,
      },
    },
    crossScienceLinks: [
      {
        targetId: 'skin_hypersensitivity',
        title: 'Skin Hypersensitivity & Dermal Barrier Cascade',
        bridgeReason: 'Shared epithelial barrier mechanics and oxidative immune load.',
      },
      {
        targetId: 'continuous_bioreactor',
        title: 'Continuous-Flow Bioreactor & Nanocrystal Sintering',
        bridgeReason: 'Bridges pharma batch tolerance & stability directly to orbital manufacturing.',
      },
    ],
    updatedAt: Date.now(),
  },
  {
    id: 'skin_hypersensitivity',
    title: 'Skin Hypersensitivity & Dermal Barrier Cascade',
    subtitle: 'Hapten presentation, stratum corneum integrity, and closed-habitat immune flare dynamics',
    scienceRoot: 'bio_health',
    level: 'undergrad',
    setting: 'internship',
    isStarter: true,
    earthBaselinePin:
      'On Earth, allergens penetrate a compromised lipid [barrier], bind skin proteins into haptens, and trigger Langerhans-cell cytokine [signal] amplification toward sensitized T-cells.',
    orbitalShifts: {
      summary:
        'Orbital crew experience stratum corneum thinning, altered sebum [gradient], and persistent contact [load] inside EVA suits and recycled-air cabins.',
      mechanisms: [
        'Low humidity and microbial [drift] inside closed environmental control loops weaken lipid lamellae, allowing smaller particulate haptens deeper entry.',
        'Microgravity reduces lymphatic convective drainage, prolonging local mast-cell histamine and T-cell inflammatory [phase] duration.',
        'Lunar regolith or spacecraft dust introduces sharp mechanical micro-abrasions that compound chemical sensitization [tolerance] limits.',
      ],
      factoryToSpaceBridge:
        'Cleanroom dermal PPE protocols and industrial chemical sensitization SOPs translate directly into lunar airlock dust-mitigation and suit-liner biocompatibility.',
    },
    deepSpaceFrontier: {
      summary:
        'During multi-month transit, cosmic radiation alters keratinocyte turnover while closed-loop microbiome [drift] reshapes baseline cutaneous immune tone.',
      edgeCases: [
        'Benign terrestrial preservatives or recycled water trace surfactants cross sensitized [tolerance] thresholds when skin barrier thickness drops.',
        'Untreated localized contact dermatitis can escalate into systemic sleep loss and suit-wear intolerance during critical EVAs.',
      ],
      closedLoopConstraints:
        'Limited topical steroid inventory requires early non-pharmacological barrier restoration and smart textile microclimate modulation.',
    },
    aiNavigator: {
      summary:
        'Multispectral dermatology imaging and suit humidity telemetry power an AI flare [twin] that predicts barrier breakdown days before visible erythema.',
      predictiveLoop:
        'Combines transepidermal water loss (TEWL) trends, airlock dust counts, and wipe-down chemical logs to trigger preventive emollient protocols.',
      anomalyHandling:
        'Distinguishes true allergic Type IV hypersensitivity from radiation erythema or mechanical chafing [load] inside suit joints.',
    },
    formatVariants: {
      visualNodeMap: {
        nodes: [
          {
            id: 's1',
            label: 'Stratum Corneum Lipid Barrier',
            summary: 'Dry cabin air & dust abrasion open paracellular gaps.',
            regimeTag: 'baseline',
            linkedTerms: ['barrier', 'gradient'],
          },
          {
            id: 's2',
            label: 'Hapten-Protein Conjugation',
            summary: 'Chemicals or regolith leachates bind epidermal proteins.',
            regimeTag: 'orbital',
            linkedTerms: ['load', 'drift'],
          },
          {
            id: 's3',
            label: 'Langerhans -> T-Cell Cascade',
            summary: 'Sluggish microgravity lymph drainage prolongs flare phase.',
            regimeTag: 'frontier',
            linkedTerms: ['signal', 'phase'],
          },
          {
            id: 's4',
            label: 'AI Barrier Telemetry Twin',
            summary: 'TEWL & optical spectroscopy intercept flares pre-symptomatically.',
            regimeTag: 'ai',
            linkedTerms: ['twin', 'tolerance'],
          },
        ],
        connections: [
          { from: 's1', to: 's2', label: 'Ingress' },
          { from: 's2', to: 's3', label: 'Sensitization' },
          { from: 's3', to: 's4', label: 'Optical + TEWL loop' },
        ],
      },
      interactiveSimPrompt: {
        scenarioPrompt:
          'After three consecutive lunar EVA dust lock cycles, an astronaut develops forearm pruritus beneath the pressure suit liner.',
        decisionCheckpoints: [
          {
            id: 'scp1',
            prompt: 'What is the primary mechanical/chemical driver to isolate first?',
            nominalResponse: 'Assume simple dry skin and ignore suit particulate contamination.',
            stressResponse: 'Inspect barrier micro-abrasion from silicate dust + surfactant residue inside suit moisture trap.',
          },
        ],
      },
      audioScriptBeat: {
        estimatedSeconds: 24,
        beats: [
          {
            cue: 'Earth Pin',
            spokenLine: 'Healthy skin blocks allergens with a tight lipid mortar. When breached, haptens trigger an immune memory cascade.',
          },
          {
            cue: 'Space Shift',
            spokenLine: 'In orbit and lunar habitats, dry air, thinning skin, and trapped suit dust lower the threshold for sudden hypersensitivity flares.',
          },
          {
            cue: 'AI Co-Processor',
            spokenLine: 'AI water-loss sensors spot barrier drift early so crew restore lipids before an EVA-halting rash erupts.',
          },
        ],
      },
      leanTapStream: {
        bullets: [
          'Earth anchor: Compromised lipid [barrier] lets haptens bind self-proteins and trigger T-cell [signal] memory.',
          'Orbital shift: Stratum corneum thins while reduced lymph flow extends inflammatory [phase].',
          'Lunar edge case: Sharp regolith particulate [load] abrades skin and compresses chemical [tolerance].',
          'AI navigator: TEWL + optical [twin] spots microbiome and moisture [drift] days before visible rash.',
        ],
      },
      highMomentumNarrative: {
        anomalyHook:
          '[ANOMALY] Trace detergent residues tolerated safely for years on Earth suddenly ignite mission-halting forearm dermatitis inside a lunar EVA suit cuff.',
        stages: [
          {
            stageLabel: 'Entry Gate',
            telemetryTag: 'BOTTLENECK',
            headline: 'Stratum Corneum Lipid Fracture',
            narrative:
              'Dry recycled cabin air steepens the outward moisture [gradient], thinning epidermal corneocytes while sharp silicate dust abrades the outer lipid [barrier].',
          },
          {
            stageLabel: 'Bottleneck / Filter',
            telemetryTag: 'BOTTLENECK',
            headline: 'Hapten-Protein Covalent Capture',
            narrative:
              '[BOTTLENECK] Once paracellular spacing widens, low-mass electrophiles penetrate to viable keratinocytes, bind self-proteins, and ignite Langerhans cytokine [signal] release.',
          },
          {
            stageLabel: 'Systemic Consequence',
            telemetryTag: 'THRESHOLD',
            headline: 'Lymphatic Stasis & Elicitation Spike',
            narrative:
              '[THRESHOLD] Sluggish microgravity lymphatic drainage traps inflammatory cytokines under occluded suit liners, collapsing chemical [tolerance] and amplifying a delayed T-cell [phase] flare.',
          },
          {
            stageLabel: 'AI / Space Override',
            telemetryTag: 'LOCKED INSIGHT',
            headline: 'Pre-Symptomatic TEWL Interception',
            narrative:
              '[LOCKED INSIGHT] Multispectral imaging and impedance sensors drive a dermal [twin] that detects microbiome [drift] and suit-joint shear [load] days before erythema erupts.',
          },
        ],
      },
      firstPrinciplesMatrix: {
        invariantCore: {
          governingLaw: 'J_hapten = -D_sc · K_p · (dC/dx) | Risk ~ TEWL · Shear_load',
          axiom:
            'Cutaneous sensitization triggers whenever paracellular hapten ingress rate exceeds epidermal lipid repair and lymphatic clearance.',
        },
        couplingMatrix: [
          {
            molecular:
              'Lamellar ceramide matrix governs trans-epidermal diffusion; hapten-protein adducts mature dendritic cells for Type IV T-cell priming.',
            spaceDrift:
              'Cabin dehydration elevates TEWL [gradient]; regolith abrasion and microgravity lymph stasis extend inflammatory [phase] half-life.',
            aiCountermeasure:
              'Optical + impedance dermal [twin] correlates suit humidity [load] with airlock dust counts to deploy pre-flare barrier lipids.',
          },
          {
            molecular:
              'Commensal skin flora regulate surface pH (~4.7–5.5) and suppress serine protease barrier degradation.',
            spaceDrift:
              'Closed-loop air recycling drives opportunistic microbiome [drift] and lowers irritant [tolerance].',
            aiCountermeasure:
              'Automated swab analytics differentiate Type IV allergic flare from radiation erythema or chafing.',
          },
        ],
        edgeCaseFalsification: {
          condition:
            'Allergic Hapten Elicitation vs. Acute Irritant Contact Dermatitis Inversion',
          inversionOutcome:
            'Irritant damage scales linearly with single-dose concentration and requires zero prior immune memory; hapten hypersensitivity flips into exponential T-cell amplification at sub-irritant micro-doses.',
        },
        synthesisRelay:
          'Thinning lipid mortar and dust abrasion lower sensitization threshold; TEWL twins intercept EVA flares.',
      },
    },
    termDictionary: {
      barrier: {
        term: 'Barrier',
        normalizedKey: 'barrier',
        category: 'context_shifted',
        what: 'Brick-and-mortar outer epidermis (corneocytes + ceramide lipid sheets) blocking moisture loss and allergen ingress.',
        how: 'Ordered lamellar lipids restrict water efflux and prevent electrophilic haptens from reaching viable keratinocytes.',
        where: 'Stratum corneum (top 15–20 µm of skin); stressed inside EVA gloves and low-humidity cabins.',
        which: 'Primary physical shield preventing immune sensitization cascade initiation.',
        spaceAiLink: 'Spaceflight causes measurable epidermal thinning and delayed lipid recovery, tracked via AI TEWL sensors.',
        audioScript: 'Skin barrier is a brick-and-mortar lipid wall. Spaceflight thins that wall, letting moisture escape and irritants enter.',
        visualPrompt: 'Microscopic cross-section of corneocyte bricks and ceramide mortar separating under dry orbital airflow.',
        nestedTags: ['gradient', 'load'],
        followUpSuggestions: ['How does ceramide replenishment restore orbital barrier resilience?'],
      },
      signal: {
        term: 'Signal',
        normalizedKey: 'signal',
        category: 'context_shifted',
        what: 'Cytokine and co-stimulatory molecular cascade (IL-1β, TNF-α) alerting dendritic cells of tissue danger.',
        how: 'Stressed keratinocytes release danger-associated signals that mature Langerhans cells to migrate and prime T-cells.',
        where: 'Epidermal-dermal junction and draining lymph nodes.',
        which: 'Translates local chemical/mechanical irritation into amplified adaptive immune memory.',
        spaceAiLink: 'Microgravity alters T-cell cytoskeletal signaling and slows lymphatic washout, lengthening flare persistence.',
        audioScript: 'Immune signaling turns local irritation into a full cellular alert. Microgravity alters how immune cells migrate and quiet down.',
        visualPrompt: 'Langerhans cell capturing hapten antigen and releasing cytokine signal arrows toward T-lymphocyte.',
        nestedTags: ['phase', 'drift'],
        followUpSuggestions: [],
      },
      load: {
        term: 'Load',
        normalizedKey: 'load',
        category: 'context_shifted',
        what: 'Combined burden of friction, moisture occlusion, chemical residue, and fine particulate exposure on skin.',
        how: 'Shear forces from suit cuffs plus sweat salts macerate corneocytes and amplify irritant penetration.',
        where: 'Wrist seals, collar rings, and high-contact workstation surfaces.',
        which: 'Pushes sub-threshold irritants across the clinical dermatitis threshold.',
        spaceAiLink: 'AI suit telemetry tracks localized pressure + humidity load to flag high-risk chafing zones.',
        audioScript: 'Contact load stacks friction, trapped sweat, and dust together until skin crosses its irritation limit.',
        visualPrompt: 'EVA suit wrist seal pressure and humidity heatmap overlay.',
        nestedTags: ['tolerance'],
        followUpSuggestions: [],
      },
      gradient: {
        term: 'Gradient',
        normalizedKey: 'gradient',
        category: 'context_shifted',
        what: 'Moisture and pH differential across the outer epidermis driving transepidermal water loss.',
        how: 'Steep cabin dryness pulls water outward through lipid defects, raising surface pH and activating proteases.',
        where: 'Skin-to-cabin air boundary layer.',
        which: 'Higher outward water flux correlates directly with allergen ingress vulnerability.',
        spaceAiLink: 'AI environmental loops balance cabin dew point against microbial condensation limits.',
        audioScript: 'The moisture gradient between your skin and dry spacecraft air pulls water out and weakens surface defense.',
        visualPrompt: 'Humidity gradient profile from hydrated dermis through stratum corneum into spacecraft cabin air.',
        nestedTags: ['drift'],
        followUpSuggestions: [],
      },
      drift: {
        term: 'Drift',
        normalizedKey: 'drift',
        category: 'context_shifted',
        what: 'Shift in cutaneous microbiome composition or water-loss baseline across mission weeks.',
        how: 'Closed-loop air and limited showering favor opportunistic biofilm species that destabilize skin pH.',
        where: 'Skin surface flora and suit textile liners.',
        which: 'Lowers natural colonization resistance against irritant flares.',
        spaceAiLink: 'AI swab-and-sensor tracking spots early flora drift before clinical infection develops.',
        audioScript: 'Microbiome drift happens when closed habitat living shifts which microbes dominate your skin.',
        visualPrompt: 'Stacked timeline of commensal vs opportunistic skin microbiome shifts over a 90-day mission.',
        nestedTags: ['twin'],
        followUpSuggestions: [],
      },
      phase: {
        term: 'Phase',
        normalizedKey: 'phase',
        category: 'context_shifted',
        what: 'Sensitization phase (initial immune priming) vs elicitation phase (rapid flare upon re-exposure).',
        how: 'Sensitization builds memory T-cells silently; elicitation recruits inflammatory infiltrates within 24–72 hours.',
        where: 'Regional lymph nodes and exposed dermal sites.',
        which: 'Explains why an astronaut or factory intern tolerates a solvent for weeks before reacting suddenly.',
        spaceAiLink: 'AI symptom timelines separate delayed elicitation phases from acute chemical burns.',
        audioScript: 'Hypersensitivity has two phases: silent priming first, then rapid flare on a later exposure.',
        visualPrompt: 'Two-phase timeline comparing silent priming phase and rapid elicitation flare peak.',
        nestedTags: ['tolerance'],
        followUpSuggestions: [],
      },
      tolerance: {
        term: 'Tolerance',
        normalizedKey: 'tolerance',
        category: 'context_shifted',
        what: 'Threshold concentration of hapten or mechanical stress skin endures without triggering inflammation.',
        how: 'Maintained by regulatory T-cells and intact lipid mortar; drops sharply when barrier integrity falls.',
        where: 'Cutaneous immune microenvironment.',
        which: 'Defines safe material selection for cleanrooms, factory PPE, and spacecraft interiors.',
        spaceAiLink: 'AI material screening predicts lowered off-Earth tolerance margins for adhesives and wipes.',
        audioScript: 'Tolerance is how much irritant exposure your skin absorbs before sounding the immune alarm.',
        visualPrompt: 'Threshold bar showing allergen concentration crossing lowered orbital skin tolerance line.',
        nestedTags: ['twin'],
        followUpSuggestions: [],
      },
      twin: {
        term: 'Twin',
        normalizedKey: 'twin',
        category: 'context_shifted',
        what: 'Digital physiological model correlating environmental logs, TEWL, and imaging into flare risk forecasts.',
        how: 'Updates barrier permeability state daily from quick optical and impedance scans.',
        where: 'Crew health tablet and habitat medical bay.',
        which: 'Enables proactive barrier care before EVA schedules are disrupted.',
        spaceAiLink: 'Prevents misdiagnosis when remote dermatologists cannot inspect skin in person.',
        audioScript: 'A skin digital twin blends moisture readings and suit logs to warn you days before a rash appears.',
        visualPrompt: 'Optical skin scanner feeding real-time impedance and TEWL metrics into risk forecast panel.',
        nestedTags: ['barrier'],
        followUpSuggestions: [],
      },
    },
    simulationProfile: {
      visualMode: 'barrier_cascade',
      primaryOutputs: [
        {
          id: 'barrier_integrity',
          label: 'Stratum Corneum Integrity',
          unit: 'envelope',
          earthNominal: 'Intact mortar',
          sensitivityWeight: 1.0,
        },
        {
          id: 'hapten_ingress',
          label: 'Hapten Penetration Flux',
          unit: 'flux',
          earthNominal: 'Minimal',
          sensitivityWeight: 1.1,
        },
        {
          id: 'immune_escalation',
          label: 'T-Cell Flare Escalation Risk',
          unit: 'cascade',
          earthNominal: 'Quiescent',
          sensitivityWeight: 1.2,
        },
      ],
      cascadeRules: {
        gravityFactor: 0.7,
        radiationFactor: 1.05,
        loadFactor: 1.25,
        varianceFactor: 0.9,
      },
    },
    crossScienceLinks: [
      {
        targetId: 'acetaminophen_moa',
        title: 'Acetaminophen MoA & Hepatic Clearance',
        bridgeReason: 'Compare dermal vs blood-brain barrier permeability shifts in microgravity.',
      },
    ],
    updatedAt: Date.now(),
  },
  {
    id: 'continuous_bioreactor',
    title: 'Continuous-Flow Bioreactor & Nanocrystal Sintering Line',
    subtitle: 'Residence-time control, shear-free crystal growth, and factory-to-orbital GMP adaptation',
    scienceRoot: 'chem_materials',
    level: 'phd',
    setting: 'factory',
    isStarter: true,
    earthBaselinePin:
      'On Earth, factory continuous-flow synthesis balances reagent [flux], thermal [gradient], and residence-time [tolerance] across catalytic tubes, while convective buoyancy introduces settling defects.',
    orbitalShifts: {
      summary:
        'Orbital microgravity suppresses Rayleigh-Bénard thermal convection and Stokes sedimentation, letting nanocrystals and ZBLAN glass fibers nucleate without buoyancy [drift] or wall-shear clustering.',
      mechanisms: [
        'Without convective mixing, surface-tension Marangoni flow and acoustic/electromagnetic agitation replace impeller [load] inside orbital reactors.',
        'Gas-liquid [phase] separation fails without gravity settling, requiring hydrophobic membrane contactors to strip reaction off-gases.',
        'Vacuum thermal dissipation switches from convective air cooling to pure radiative heat rejection, altering sintering neck growth curves.',
      ],
      factoryToSpaceBridge:
        'Factory intern logs tracking off-spec [batch] tails from RTD broadening map directly to automated orbital capillary flow controllers and inline Raman QA.',
    },
    deepSpaceFrontier: {
      summary:
        'Lunar regolith microwave/solar sintering and deep-space closed-loop chemical synthesis operate under severe feedstock [variance] and zero spare-part resupply.',
      edgeCases: [
        'Unrefined lunar regolith particle-size [batch] swings cause localized thermal runaway and incomplete glassy neck fusion.',
        'Trace catalyst poisoning cannot be fixed by dumping the tank; closed-loop regeneration protocols must strip foulants in situ.',
      ],
      closedLoopConstraints:
        'Every gram of solvent, carrier gas, and heat must recirculate inside sealed loops with <0.1% makeup loss.',
    },
    aiNavigator: {
      summary:
        'An inline Raman + thermal camera digital [twin] adjusts pump flow ratios and laser/microwave power millisecond-by-millisecond to lock crystal purity.',
      predictiveLoop:
        'Detects spectral peak broadening indicating premature nucleation [drift] and modulates micro-pulse acoustic mixing before a bad segment forms.',
      anomalyHandling:
        'Routes off-spec slugs to closed-loop recycling recovery rather than contaminating downstream crystallization cartridges.',
    },
    formatVariants: {
      visualNodeMap: {
        nodes: [
          {
            id: 'c1',
            label: 'Feedstock & Inline Mixing',
            summary: 'Capillary flow + acoustic agitation replace gravity stirrers.',
            regimeTag: 'baseline',
            linkedTerms: ['flux', 'batch'],
          },
          {
            id: 'c2',
            label: 'Zero-Convection Nucleation Zone',
            summary: 'Eliminates buoyant striations; membrane gas-liquid split.',
            regimeTag: 'orbital',
            linkedTerms: ['phase', 'gradient'],
          },
          {
            id: 'c3',
            label: 'Sintering / Crystal Tolerance Gate',
            summary: 'Radiative thermal control prevents neck-growth defects.',
            regimeTag: 'frontier',
            linkedTerms: ['tolerance', 'load'],
          },
          {
            id: 'c4',
            label: 'AI Raman Control Twin',
            summary: 'Real-time spectral loop diverts off-spec drift.',
            regimeTag: 'ai',
            linkedTerms: ['twin', 'drift'],
          },
        ],
        connections: [
          { from: 'c1', to: 'c2', label: 'Controlled RTD' },
          { from: 'c2', to: 'c3', label: 'Uniform crystal feed' },
          { from: 'c3', to: 'c4', label: 'Inline spectroscopy' },
        ],
      },
      interactiveSimPrompt: {
        scenarioPrompt:
          'Your factory continuous-flow line transitions to an orbital payload where bubbles refuse to rise out of the reaction manifold.',
        decisionCheckpoints: [
          {
            id: 'ccp1',
            prompt: 'How do you preserve reaction residence-time uniformity without gravity venting?',
            nominalResponse: 'Increase impeller RPM as on Earth, which shreds crystals and foams the stream.',
            stressResponse: 'Deploy hydrophobic membrane phase-separators and acoustic standing-wave degassing guided by inline Raman.',
          },
        ],
      },
      audioScriptBeat: {
        estimatedSeconds: 25,
        beats: [
          {
            cue: 'Factory Baseline',
            spokenLine: 'On Earth, factory reactors fight gravity settling and thermal convection swirls that smear crystal size.',
          },
          {
            cue: 'Orbital Edge',
            spokenLine: 'In orbit, zero convection gives ultra-uniform crystals—but trapped bubbles and radiative heat require membrane gas separators.',
          },
          {
            cue: 'AI Co-Processor',
            spokenLine: 'Inline Raman sensors feed an AI twin that tunes pump flux in real time to keep every millimeter within tolerance.',
          },
        ],
      },
      leanTapStream: {
        bullets: [
          'Earth factory: Continuous flow trades giant [batch] tanks for tight residence-time [tolerance].',
          'LEO advantage: Buoyancy vanishes -> suppressed convective [gradient] yields ultra-pure crystal lattices.',
          'Space trap: Gas-liquid [phase] separation stalls without gravity; membrane contactors become mandatory.',
          'AI navigator: Inline spectroscopy + digital [twin] catches nucleation [drift] and diverts off-spec segments.',
        ],
      },
      highMomentumNarrative: {
        anomalyHook:
          '[ANOMALY] Removing gravity eliminates crystal-ruining convection swirls in an orbital reactor—yet a single trapped micro-bubble can dry out the reaction zone and wreck the entire run.',
        stages: [
          {
            stageLabel: 'Entry Gate',
            telemetryTag: 'BOTTLENECK',
            headline: 'Capillary Feed & Shear-Free Injection',
            narrative:
              'Continuous micro-pumps inject reagent slugs along tight residence-time [tolerance] corridors, trading giant Earth [batch] tanks for low-volume capillary [flux].',
          },
          {
            stageLabel: 'Bottleneck / Filter',
            telemetryTag: 'BOTTLENECK',
            headline: 'Zero-Buoyancy Gas-Phase Trapping',
            narrative:
              '[BOTTLENECK] Without density settling, off-gassed bubbles refuse to rise; trapped vapor pockets block wall heat transfer and distort concentric thermal [gradient] profiles.',
          },
          {
            stageLabel: 'Systemic Consequence',
            telemetryTag: 'THRESHOLD',
            headline: 'Nucleation Drift & Thermal Runaway',
            narrative:
              '[THRESHOLD] Fouled optical windows induce sensor [drift] while unvented feedstock variance spikes pump shear [load], pushing crystal size distribution outside GMP spec.',
          },
          {
            stageLabel: 'AI / Space Override',
            telemetryTag: 'LOCKED INSIGHT',
            headline: 'Acoustic Degassing & Raman MPC Twin',
            narrative:
              '[LOCKED INSIGHT] Hydrophobic membrane contactors strip gas [phase] pockets while an inline Raman digital [twin] modulates acoustic mixing to lock crystal lattice uniformity.',
          },
        ],
      },
      firstPrinciplesMatrix: {
        invariantCore: {
          governingLaw:
            'Da = k·C^(n-1)·τ | Ra = g·β·ΔT·L^3 / (ν·α)',
          axiom:
            'Suppressing Rayleigh number (Ra -> 0) yields isotropic crystal nucleation only when capillary [phase] separation holds residence-time variance inside [tolerance].',
        },
        couplingMatrix: [
          {
            molecular:
              'Nucleation vs. growth kinetics scale exponentially with supersaturation [gradient] and residence-time distribution (τ).',
            spaceDrift:
              '0g removes convective striations but traps two-phase gas slugs and shifts cooling strictly to radiative T^4 heat [flux].',
            aiCountermeasure:
              'Raman spectroscopy + MPC digital [twin] trims flow ratios and acoustic degassing pulses to divert off-spec [batch] slugs.',
          },
          {
            molecular:
              'Particle neck sintering densifies along grain-boundary diffusion pathways.',
            spaceDrift:
              'Abrasive lunar feedstock particle variance spikes seal [load] and fouls optical probes ([drift]).',
            aiCountermeasure:
              'Dark-current self-calibration and adaptive microwave power modulation lock sintering density without human intervention.',
          },
        ],
        edgeCaseFalsification: {
          condition:
            'Laminar Micro-Capillary Flow vs. Turbulent Stirred-Tank Mixing Inversion',
          inversionOutcome:
            'Increasing impeller RPM on Earth homogenizes bulk heat and vents bubbles; in zero-g capillary channels, excessive mechanical shear shreds nascent crystals and whips gas into stable emulsions.',
        },
        synthesisRelay:
          'Zero buoyancy purifies crystal lattices only when membrane degassing and Raman twins bound phase trapping.',
      },
    },
    termDictionary: {
      batch: {
        term: 'Batch',
        normalizedKey: 'batch',
        category: 'industrial',
        what: 'Discrete reaction vessel lot vs segmented continuous-flow slug with tracked raw-material variance.',
        how: 'Earth batch tanks suffer wall-to-center thermal gradients; continuous micro-reactors shrink diffusion distances.',
        where: 'Chemical pilot plants and modular ISS / commercial LEO manufacturing racks.',
        which: 'Determines yield repeatability and waste footprint when raw solvents are scarce.',
        spaceAiLink: 'Orbital factories run automated micro-batches where AI certifies quality inline per segment.',
        audioScript: 'Batch refers to a discrete production run. In space, smaller continuous slugs replace huge terrestrial vats.',
        visualPrompt: 'Side-by-side schematic of stirred batch tank vs coiled continuous capillary reactor.',
        nestedTags: ['tolerance', 'flux'],
        followUpSuggestions: ['Why does continuous flow cut orbital payload mass by >70%?'],
      },
      tolerance: {
        term: 'Tolerance',
        normalizedKey: 'tolerance',
        category: 'context_shifted',
        what: 'Allowable spread in particle diameter, thermal soak, or stoichiometry before structural failure.',
        how: 'Controlled via residence-time distribution (RTD) tightness and feedback PID/MPC loops.',
        where: 'Sintering furnaces, optical fiber draw towers, and pharmaceutical crystallizers.',
        which: 'Narrow tolerances eliminate micro-voids and refractive scattering centers.',
        spaceAiLink: 'Lunar regolith sintering faces wide mineral variance, requiring adaptive AI power modulation to stay inside tolerance.',
        audioScript: 'Tolerance is the tight boundary around crystal size or temperature. Crossing it creates weak voids or cloudy glass.',
        visualPrompt: 'Particle size distribution bell curve narrowing under closed-loop AI feedback.',
        nestedTags: ['drift', 'twin'],
        followUpSuggestions: [],
      },
      flux: {
        term: 'Flux',
        normalizedKey: 'flux',
        category: 'context_shifted',
        what: 'Mass flow rate of reagents or thermal energy transferred per unit cross-section per second.',
        how: 'Molar flux and conductive/radiative heat flux govern reaction conversion and grain-boundary diffusion.',
        where: 'Reactor inlet manifolds and radiative cooling fins.',
        which: 'Controls reaction stoichiometry and sintering densification speed.',
        spaceAiLink: 'Without convective air cooling in vacuum, radiative heat flux (T^4) dominates thermal budgets.',
        audioScript: 'Flux tracks how fast reagents or heat cross each square centimeter of your reactor.',
        visualPrompt: 'Heat and mass flux arrows inside a vacuum sintering chamber.',
        nestedTags: ['gradient'],
        followUpSuggestions: [],
      },
      phase: {
        term: 'Phase',
        normalizedKey: 'phase',
        category: 'context_shifted',
        what: 'Distinct physical state (solid, liquid, gas, supercritical) coexisting inside a reactor.',
        how: 'In 1g, density differences separate bubbles and precipitates automatically; in 0g, surface tension traps gas pockets.',
        where: 'Two-phase catalytic beds and vapor-crystal interfaces.',
        which: 'Trapped gas phases block heat transfer and cause dry-out hotspots.',
        spaceAiLink: 'Hydrophobic porous membranes and centrifugal vortices restore clean phase separation in orbit.',
        audioScript: 'Phase separation fails in zero gravity because gas bubbles have no upward direction to float toward.',
        visualPrompt: 'Trapped gas bubbles in 0g fluid channel being extracted through hydrophobic membrane wall.',
        nestedTags: ['load'],
        followUpSuggestions: [],
      },
      gradient: {
        term: 'Gradient',
        normalizedKey: 'gradient',
        category: 'context_shifted',
        what: 'Spatial slope of temperature, pressure, or chemical concentration inside the reactor.',
        how: 'Steep radial thermal gradients cause uneven crystal growth and thermal shock cracking.',
        where: 'Across reactor tube walls and sintering powder compacts.',
        which: 'Uniform gradients produce isotropic grain size and zero internal residual stress.',
        spaceAiLink: 'Microgravity removes buoyancy-driven thermal plumes, leaving pure conduction/radiation gradients.',
        audioScript: 'Thermal and chemical gradients shape how evenly crystals grow. Removing buoyancy makes gradients ultra-smooth.',
        visualPrompt: 'Thermal contour comparison showing turbulent convective plumes on Earth vs concentric rings in microgravity.',
        nestedTags: ['flux'],
        followUpSuggestions: [],
      },
      load: {
        term: 'Load',
        normalizedKey: 'load',
        category: 'context_shifted',
        what: 'Mechanical shear, pressure drop, or power draw imposed on pumps, seals, and structural powder compacts.',
        how: 'High viscosity slurries spike pump pressure load and shear-damage fragile nascent crystals.',
        where: 'Peristaltic/syringe pumps and sintering press tooling.',
        which: 'Caps maximum throughput before equipment wear or crystal fracture occurs.',
        spaceAiLink: 'Lunar dust abrasion amplifies rotary pump seal wear, favoring valveless peristaltic or magnetic drives.',
        audioScript: 'Load is the mechanical strain on pumps and seals—especially brutal when abrasive lunar dust enters the loop.',
        visualPrompt: 'Flow manifold pressure profile highlighting high-shear pinch points.',
        nestedTags: ['drift'],
        followUpSuggestions: [],
      },
      drift: {
        term: 'Drift',
        normalizedKey: 'drift',
        category: 'context_shifted',
        what: 'Slow shift in catalyst activity, optical sensor window fouling, or powder moisture content.',
        how: 'Film deposition on Raman sapphire windows attenuates signal while catalyst coking lowers conversion.',
        where: 'Inline PAT (Process Analytical Technology) probes and catalyst beds.',
        which: 'Causes silent yield decay unless auto-calibrated against reference standards.',
        spaceAiLink: 'AI recalibrates baselines using dark-current + internal quartz references without human teardown.',
        audioScript: 'Drift occurs when fouled sensor windows or aging catalysts slowly skew your measurements.',
        visualPrompt: 'Raman spectrum baseline shifting upward over continuous run hours.',
        nestedTags: ['twin'],
        followUpSuggestions: [],
      },
      twin: {
        term: 'Twin',
        normalizedKey: 'twin',
        category: 'context_shifted',
        what: 'Physics-informed ML model mirroring fluid velocity, thermal field, and crystal nucleation in real time.',
        how: 'Solves reduced-order transport equations fed by live pressure, IR thermal, and Raman inputs.',
        where: 'Edge controller mounted directly on the orbital factory rack.',
        which: 'Predicts defect formation 10–30 seconds upstream and corrects actuator setpoints.',
        spaceAiLink: 'Replaces a whole floor of terrestrial QC engineers inside a 4U orbital payload.',
        audioScript: 'The digital twin watches temperature and spectra live, nudging pumps before a crystal defect even forms.',
        visualPrompt: 'Closed-loop architecture showing Raman sensor -> MPC Twin -> pump/laser actuators.',
        nestedTags: ['tolerance'],
        followUpSuggestions: [],
      },
    },
    simulationProfile: {
      visualMode: 'flow_reactor',
      primaryOutputs: [
        {
          id: 'crystal_uniformity',
          label: 'Lattice & Sintering Uniformity',
          unit: 'index',
          earthNominal: 'Convection-limited',
          sensitivityWeight: 1.0,
        },
        {
          id: 'phase_trap_risk',
          label: 'Gas-Liquid Phase Trap Risk',
          unit: 'pressure',
          earthNominal: 'Gravity-vented',
          sensitivityWeight: 1.15,
        },
        {
          id: 'yield_stability',
          label: 'Closed-Loop Yield Stability',
          unit: 'envelope',
          earthNominal: '95%+ target',
          sensitivityWeight: 1.05,
        },
      ],
      cascadeRules: {
        gravityFactor: 1.1,
        radiationFactor: 0.75,
        loadFactor: 1.0,
        varianceFactor: 1.3,
      },
    },
    crossScienceLinks: [
      {
        targetId: 'propellant_slosh',
        title: 'Cryogenic Propellant Slosh & Wave-Field Phase Drift',
        bridgeReason: 'Shared zero-gravity fluid phase-control and capillary baffle physics.',
      },
    ],
    updatedAt: Date.now(),
  },
  {
    id: 'propellant_slosh',
    title: 'Cryogenic Propellant Slosh & Wave-Field Phase Drift',
    subtitle: 'Navier-Stokes free-surface modes, capillary damping, and predictive Kalman active control',
    scienceRoot: 'physics_space',
    level: 'phd',
    setting: 'academic',
    isStarter: true,
    earthBaselinePin:
      'On Earth, gravity restores a flat liquid-vapor interface inside tanks via hydrostatic restoring force, letting simple damped harmonic equations predict slosh [phase] and center-of-mass [load].',
    orbitalShifts: {
      summary:
        'In microgravity, Bond number collapses (surface tension beats gravity), turning propellant into a wall-climbing fluid sheet governed by capillary [gradient] and nonlinear wave-field [drift].',
      mechanisms: [
        'Without hydrostatic settling, tiny thruster pulses excite large-amplitude spherical/annular free-surface modes that couple directly into spacecraft attitude [signal].',
        'Cryogenic methane or LOX boils off along warm tank walls; trapped vapor pockets collapse ullage pressure and destabilize turbopump inlet [clearance].',
        'Thermal stratification creates sharp density and acoustic impedance boundaries across the tank dome.',
      ],
      factoryToSpaceBridge:
        'Terrestrial industrial LNG surge-tank baffling and resonance test-rig tolerances fail in 0g unless redesigned around capillary vane geometry and zero-boil-off cryocoolers.',
    },
    deepSpaceFrontier: {
      summary:
        'During multi-month deep-space coast and Mars aerocapture, solar thermal [flux] cycling and slosh-coupled attitude resonance threaten propellant mass gauging and burn accuracy.',
      edgeCases: [
        'Resonant coupling between flexible solar arrays, slosh wave modes, and RCS firing produces chaotic multi-body phase [drift].',
        'Traditional float gauges fail completely in 0g; mass estimation relies on RF modal tomography or acoustic pulse reflection.',
      ],
      closedLoopConstraints:
        'Zero external propellant top-off makes every kilogram of boil-off or residual unusable ullage liquid a direct mission-range penalty.',
    },
    aiNavigator: {
      summary:
        'A physics-informed neural Kalman [twin] models tank free-surface topology in real time and shapes RCS thrust pulses (input shaping) to cancel slosh momentum.',
      predictiveLoop:
        'Fuses IMU micro-accelerations, RF tank capacitance maps, and cryocooler thermal telemetry to forecast fluid centroid trajectory 5–20 seconds ahead.',
      anomalyHandling:
        'Detects incipient geysering or vapor ingestion at the propellant management device (PMD) and fires micro-settling burns automatically.',
    },
    formatVariants: {
      visualNodeMap: {
        nodes: [
          {
            id: 'p1',
            label: 'Low-Bond Capillary Interface',
            summary: 'Surface tension replaces gravity as dominant restoring force.',
            regimeTag: 'baseline',
            linkedTerms: ['phase', 'gradient'],
          },
          {
            id: 'p2',
            label: 'Slosh Wave-Field Coupling',
            summary: 'Thruster pulses excite nonlinear tank fluid modes.',
            regimeTag: 'orbital',
            linkedTerms: ['load', 'signal'],
          },
          {
            id: 'p3',
            label: 'Boil-Off & Ullage Stratification',
            summary: 'Solar flux induces thermal layers & vapor ingestion risk.',
            regimeTag: 'frontier',
            linkedTerms: ['flux', 'clearance'],
          },
          {
            id: 'p4',
            label: 'AI Kalman Input-Shaping Twin',
            summary: 'Shapes RCS thruster pulses to actively cancel wave phase.',
            regimeTag: 'ai',
            linkedTerms: ['twin', 'drift'],
          },
        ],
        connections: [
          { from: 'p1', to: 'p2', label: 'Excitation' },
          { from: 'p2', to: 'p3', label: 'Thermal mixing' },
          { from: 'p3', to: 'p4', label: 'Modal feedback' },
        ],
      },
      interactiveSimPrompt: {
        scenarioPrompt:
          'Deep-space cryo stage initiates a mid-course attitude slew while propellant fill is at 38% and solar heating warms one tank quadrant.',
        decisionCheckpoints: [
          {
            id: 'pcp1',
            prompt: 'How should the flight computer command the RCS thrusters to prevent attitude oscillation?',
            nominalResponse: 'Fire a single hard bang-bang pulse like a rigid solid rocket.',
            stressResponse: 'Apply AI-computed two-impulse zero-vibration input shaping matched to the tank capillary wave phase.',
          },
        ],
      },
      audioScriptBeat: {
        estimatedSeconds: 25,
        beats: [
          {
            cue: 'Earth Pin',
            spokenLine: 'On Earth, gravity pins liquid fuel to the tank floor, making slosh a predictable pendulum.',
          },
          {
            cue: 'Microgravity Shift',
            spokenLine: 'In zero gravity, surface tension pulls liquid up the walls. Every thruster nudge sends chaotic waves slamming against attitude control.',
          },
          {
            cue: 'AI Co-Processor',
            spokenLine: 'An AI Kalman twin tracks the invisible wave phase and times micro-pulses to cancel slosh momentum automatically.',
          },
        ],
      },
      leanTapStream: {
        bullets: [
          'Earth pin: Gravity restores flat fluid surface; simple pendulum [phase] predicts tank wall [load].',
          'Orbital shift: Capillary [gradient] climbs tank walls; RCS burns couple nonlinear wave-field [drift].',
          'Deep-space edge: Solar thermal [flux] drives boil-off stratification and turbopump vapor ingestion risk.',
          'AI navigator: Kalman fluid [twin] fuses IMU + RF tomography to shape zero-slosh thrust pulses.',
        ],
      },
      highMomentumNarrative: {
        anomalyHook:
          '[ANOMALY] At 38% cryogenic fill in deep space, a brief thruster slew detaches liquid methane from the tank floor—turning internal slosh momentum into an invisible destabilizing torque.',
        stages: [
          {
            stageLabel: 'Entry Gate',
            telemetryTag: 'BOTTLENECK',
            headline: 'Bond Number Collapse & Wall Climb',
            narrative:
              'Once hydrostatic gravity disappears, Bond number collapses and capillary surface tension [gradient] pulls propellant upward along curved tank bulkheads.',
          },
          {
            stageLabel: 'Bottleneck / Filter',
            telemetryTag: 'BOTTLENECK',
            headline: 'Modal Phase Coupling & Vapor Ingestion',
            narrative:
              '[BOTTLENECK] Unshaped attitude thrusters excite spherical free-surface [phase] waves, pulling ullage vapor toward the sump and threatening turbopump inlet [clearance].',
          },
          {
            stageLabel: 'Systemic Consequence',
            telemetryTag: 'THRESHOLD',
            headline: 'Stratification Boil-Off & Attitude Jitter',
            narrative:
              '[THRESHOLD] Asymmetric solar heat [flux] stratifies liquid density while fluid impacts spike bulkhead structural [load], driving modal [drift] beyond fixed-gain PID pointing [tolerance].',
          },
          {
            stageLabel: 'AI / Space Override',
            telemetryTag: 'LOCKED INSIGHT',
            headline: 'Zero-Vibration Kalman Input Shaping',
            narrative:
              '[LOCKED INSIGHT] A physics-informed Kalman [twin] reads gyro wave [signal]s and RF capacitance maps, splitting RCS burns into phased pulses that cancel slosh momentum.',
          },
        ],
      },
      firstPrinciplesMatrix: {
        invariantCore: {
          governingLaw: 'Bo = ρ·g·L^2 / σ | ω_n = f(fill, Bo, PMD)',
          axiom:
            'When Bond number Bo << 1, capillary surface tension dominates hydrostatic settling, coupling fluid free-surface [phase] directly into rigid-body attitude dynamics.',
        },
        couplingMatrix: [
          {
            molecular:
              'Cryogenic liquid-vapor interface wets tank walls along Marangoni thermal [gradient]s and screen PMD vanes.',
            spaceDrift:
              'Fuel depletion drives continuous modal frequency [drift]; solar [flux] stratifies ullage pressure and erodes subcooled pump [clearance].',
            aiCountermeasure:
              'Neural Kalman [twin] extracts wave [signal]s from IMU + RF probes to execute destructive-interference RCS input shaping.',
          },
          {
            molecular:
              'Bulkhead impulse scales with fluid mass slug velocity at engine cutoff.',
            spaceDrift:
              'Unbaffled low-fill waves deliver water-hammer structural [load] exceeding docking pointing [tolerance].',
            aiCountermeasure:
              'Autonomous micro-settling burns re-anchor liquid over the sump prior to main engine ignition.',
          },
        ],
        edgeCaseFalsification: {
          condition:
            'High-g Settled Pendulum Regime vs. Zero-g Capillary Annular Regime',
          inversionOutcome:
            'Linear pendulum slosh models work accurately under 1g Earth acceleration or high axial thrust; in 0g coast, surface-tension wall climbing invalidates planar free-surface assumptions and inverts baffle effectiveness.',
        },
        synthesisRelay:
          'When Bond number collapses, AI input-shaping twins cancel zero-gravity fluid waves before cavitation occurs.',
      },
    },
    termDictionary: {
      phase: {
        term: 'Phase',
        normalizedKey: 'phase',
        category: 'context_shifted',
        what: 'Oscillation timing angle of a fluid slosh wave relative to spacecraft attitude control, or liquid-vapor state boundary.',
        how: 'If thruster firing matches slosh wave velocity phase, energy amplifies exponentially (resonance); opposite phase damps it.',
        where: 'Cryogenic propellant tanks and control-loop transfer functions.',
        which: 'Dictates whether maneuvering stabilizes or destabilizes the spacecraft.',
        spaceAiLink: 'AI input-shaping splits single burns into phased sub-pulses separated by half a capillary wave period.',
        audioScript: 'Wave phase is the timing of fluid motion. Hitting it in sync amplifies slosh; hitting half a cycle later cancels it.',
        visualPrompt: 'Phase-plane plot showing destructive interference of two shaped thruster pulses.',
        nestedTags: ['drift', 'signal'],
        followUpSuggestions: ['How does half-period input shaping cancel slosh?'],
      },
      flux: {
        term: 'Flux',
        normalizedKey: 'flux',
        category: 'context_shifted',
        what: 'Radiative solar/albedo heat energy entering tank insulation per square meter, plus momentum flux during slosh.',
        how: 'Even tiny heat leaks through multilayer insulation (MLI) vaporize cryogenic propellants along tank walls.',
        where: 'Sun-facing tank domes and cryogenic feedlines.',
        which: 'Drives boil-off pressure rise and thermal stratification layers.',
        spaceAiLink: 'AI attitude roll maneuvers balance radiative flux evenly across sun-shielded sides.',
        audioScript: 'Thermal flux through tank insulation slowly boils cryogenic fuel and builds warm vapor layers.',
        visualPrompt: 'Heat flux arrows penetrating multilayer insulation into cryogenic liquid methane.',
        nestedTags: ['gradient', 'load'],
        followUpSuggestions: [],
      },
      drift: {
        term: 'Drift',
        normalizedKey: 'drift',
        category: 'context_shifted',
        what: 'Slow migration of spacecraft center-of-mass and modal frequencies as fuel burns down and temperature shifts.',
        how: 'Lower fill fraction shifts dominant slosh frequency and alters inertial tensor continuously.',
        where: 'Guidance, Navigation & Control (GN&C) state estimator.',
        which: 'Fixed-gain Earth PID controllers go unstable once modal frequency drifts beyond phase margin.',
        spaceAiLink: 'Online system-ID neural twins continuously update slosh frequency estimates after every burn.',
        audioScript: 'Modal drift happens as fuel burns down and the liquid wave speed shifts underneath your autopilot.',
        visualPrompt: 'Bode phase-margin plot shifting leftward as tank fill drops from 80% to 20%.',
        nestedTags: ['twin', 'tolerance'],
        followUpSuggestions: [],
      },
      gradient: {
        term: 'Gradient',
        normalizedKey: 'gradient',
        category: 'context_shifted',
        what: 'Temperature difference between warm ullage gas and cold liquid core, or surface-tension capillary pressure gradient.',
        how: 'Marangoni stresses pull liquid along thermal gradients toward colder zones inside tapered PMD vanes.',
        where: 'Propellant management device (PMD) screens and ullage boundary layer.',
        which: 'Guides vapor-free liquid back to the engine sump without spinning the rocket.',
        spaceAiLink: 'Exploited deliberately in tapered capillary vanes designed with CFD + AI topology optimization.',
        audioScript: 'Capillary and thermal gradients pull liquid fuel back toward the engine outlet even without gravity.',
        visualPrompt: 'Tapered capillary vane pulling liquid meniscus toward center outlet against microgravity.',
        nestedTags: ['clearance'],
        followUpSuggestions: [],
      },
      load: {
        term: 'Load',
        normalizedKey: 'load',
        category: 'context_shifted',
        what: 'Dynamic torque and structural impulse transferred from sloshing propellant mass into tank bulkheads.',
        how: 'Liquid mass impacting upper domes during engine cutoff generates water-hammer pressure spikes.',
        where: 'Tank domes, internal ring baffles, and gimbal actuators.',
        which: 'Shapes structural mass budgets and actuator saturation limits.',
        spaceAiLink: 'AI active damping reduces peak baffle structural load, saving structural dry mass.',
        audioScript: 'Slosh load is the physical hammer force of moving tons of cryogenic liquid hitting tank walls.',
        visualPrompt: 'Force vector distribution on hemispherical propellant tank bulkhead during braking burn.',
        nestedTags: ['tolerance'],
        followUpSuggestions: [],
      },
      signal: {
        term: 'Signal',
        normalizedKey: 'signal',
        category: 'context_shifted',
        what: 'High-frequency attitude rate perturbation or RF resonant tank-gauging signature.',
        how: 'IMU gyros pick up tiny angular velocity ripples caused by internal fluid waves before visual drift appears.',
        where: 'Inertial measurement units and RF modal propellant gauges.',
        which: 'Provides the primary observable state for slosh estimation in zero-g.',
        spaceAiLink: 'AI separates fluid slosh ripple from flexible solar-array vibration in the same gyro signal.',
        audioScript: 'Gyro signals carry the subtle wobble signature of unseen propellant waves inside the tank.',
        visualPrompt: 'Multi-channel gyro frequency spectrum separating solar-array mode from propellant slosh peak.',
        nestedTags: ['twin'],
        followUpSuggestions: [],
      },
      clearance: {
        term: 'Clearance',
        normalizedKey: 'clearance',
        category: 'context_shifted',
        what: 'Margin of liquid subcooling and vapor-free volume above the turbopump inlet preventing cavitation.',
        how: 'If ullage vapor bubbles cross the PMD screen, pump blades cavitate and lose thrust instantaneously.',
        where: 'Propellant sump and turbopump inducer entrance.',
        which: 'Non-negotiable safety gate before main engine ignition.',
        spaceAiLink: 'AI verifies acoustic/RF sump liquid presence before authorizing engine start.',
        audioScript: 'Inlet clearance means keeping pure bubble-free liquid over the engine pump so it never sucks vapor.',
        visualPrompt: 'Cryogenic sump screen showing bubble-free subcooled liquid column above pump inducer.',
        nestedTags: ['gradient'],
        followUpSuggestions: [],
      },
      tolerance: {
        term: 'Tolerance',
        normalizedKey: 'tolerance',
        category: 'context_shifted',
        what: 'Allowable pointing error and attitude jitter window before star trackers or docking latches lose lock.',
        how: 'Bounded by GN&C phase margin and thruster minimum impulse bit.',
        where: 'Rendezvous, docking, and orbital refueling manifolds.',
        which: 'Determines whether autonomous orbital depot transfer succeeds safely.',
        spaceAiLink: 'Active AI slosh suppression keeps pointing error within sub-milliradian docking corridors.',
        audioScript: 'Pointing tolerance is how narrow your wobble window is during delicate orbital docking or fueling.',
        visualPrompt: 'Target reticle showing spacecraft pointing jitter held inside tight docking tolerance ring.',
        nestedTags: ['twin'],
        followUpSuggestions: [],
      },
      twin: {
        term: 'Twin',
        normalizedKey: 'twin',
        category: 'context_shifted',
        what: 'Reduced-order Navier-Stokes + Kalman estimator tracking 3D fluid topology inside opaque cryo tanks.',
        how: 'Runs lightweight neural surrogates onboard flight computers at 50–100 Hz.',
        where: 'Spacecraft flight software avionics.',
        which: 'Turns invisible zero-g liquid dynamics into predictable control feedforward.',
        spaceAiLink: 'Critical for autonomous orbital propellant depots and lunar landers.',
        audioScript: 'The flight twin acts like X-ray vision for opaque fuel tanks, predicting every wave before thrusters fire.',
        visualPrompt: 'Real-time 3D fluid surface mesh reconstructed from sparse IMU and RF tank probes.',
        nestedTags: ['phase'],
        followUpSuggestions: [],
      },
    },
    simulationProfile: {
      visualMode: 'wave_propellant',
      primaryOutputs: [
        {
          id: 'wave_coherence',
          label: 'Free-Surface Capillary Stability',
          unit: 'index',
          earthNominal: 'Gravity-pinned',
          sensitivityWeight: 1.05,
        },
        {
          id: 'boiloff_pressure',
          label: 'Thermal Stratification & Boil-Off',
          unit: 'flux',
          earthNominal: 'Vented nominal',
          sensitivityWeight: 1.1,
        },
        {
          id: 'pointing_margin',
          label: 'GN&C Phase Margin Headroom',
          unit: 'margin',
          earthNominal: 'Rigid body',
          sensitivityWeight: 1.2,
        },
      ],
      cascadeRules: {
        gravityFactor: 1.25,
        radiationFactor: 0.9,
        loadFactor: 1.15,
        varianceFactor: 0.95,
      },
    },
    crossScienceLinks: [
      {
        targetId: 'continuous_bioreactor',
        title: 'Continuous-Flow Bioreactor & Nanocrystal Sintering',
        bridgeReason: 'Compare tank phase-separation control with micro-reactor gas bubble management.',
      },
    ],
    updatedAt: Date.now(),
  },
];
