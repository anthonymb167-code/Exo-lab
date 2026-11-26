import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '1mb' }));

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured in the server environment.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    hasApiKey: Boolean(process.env.GEMINI_API_KEY),
    timestamp: Date.now(),
  });
});

app.post('/api/mechanism/generate', async (req, res) => {
  try {
    const {
      topic,
      scienceRoot,
      level,
      setting,
      regime,
      externalNotes,
    } = req.body ?? {};

    if (!topic || typeof topic !== 'string' || !topic.trim()) {
      res.status(400).json({ error: 'A mechanism topic or process name is required.' });
      return;
    }

    const ai = getAiClient();

    const systemInstruction = [
      'You are an interactive scientific & industrial-to-space systems synthesizer.',
      'Frame everything through a MAJORITY Space + AI perspective with Earth acting only as a concise 1-3 line Baseline Pin.',
      'Reject textbook tone; keep prose crisp, visual, modular, and strictly calibrated to the requested Academic Level and Setting.',
      'Translate factory/lab/internship realities (tolerances, batch variation, contamination, SOPs, scale-up) into orbital/lunar/deep-space closed-loop equivalents and AI anomaly handling.',
      'Tag domain/industrial terms AND context-shifted ordinary English words (like drift, load, flux, barrier, clearance, gradient, phase, batch, tolerance, twin, signal) inline using [bracket] notation ONLY for words included in termDictionary.',
      'Never self-reference a term inside its own nestedTags list.',
      'Do not fabricate fake experimental measurements; express off-Earth simulation shifts directionally/qualitatively.',
      'For highMomentumNarrative: ZERO fantasy, cultivation, xianxia, or fictional metaphors; 100% serious scientific, medical, and engineering prose. Open anomalyHook with [ANOMALY] and structure 4 escalating stages (Entry Gate, Bottleneck / Filter, Systemic Consequence, AI / Space Override) using [BOTTLENECK], [THRESHOLD], and [LOCKED INSIGHT] payoffs.',
      'For firstPrinciplesMatrix: maximum analytical density with zero filler: invariantCore (governing equation/law + 1-sentence axiom), couplingMatrix (parallel molecular/spaceDrift/aiCountermeasure bullets), edgeCaseFalsification (boundary condition/paradigm inversion), and synthesisRelay (10-to-15 words capturing the system invariant).',
    ].join(' ');

    const userPrompt = `Generate a complete Space + AI interactive mechanism dossier in JSON for:
Topic: ${topic.trim()}
Science Root: ${scienceRoot ?? 'cross_disciplinary'}
Academic Level: ${level ?? 'grad'}
Setting / Literature Source: ${setting ?? 'academic'}
Active Space Regime: ${regime ?? 'leo'}
${externalNotes ? `External Company / Factory / Intern Literature Excerpt:\n"""\n${String(externalNotes).slice(0, 2500)}\n"""` : ''}

Include 6 to 8 rich TermCard entries in termDictionary (returned as an array of termEntries so keys are clean) covering both domain terms and context-shifted English words used in the text.`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: userPrompt,
      config: {
        systemInstruction,
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            subtitle: { type: Type.STRING },
            earthBaselinePin: { type: Type.STRING },
            orbitalShifts: {
              type: Type.OBJECT,
              properties: {
                summary: { type: Type.STRING },
                mechanisms: { type: Type.ARRAY, items: { type: Type.STRING } },
                factoryToSpaceBridge: { type: Type.STRING },
              },
              required: ['summary', 'mechanisms', 'factoryToSpaceBridge'],
            },
            deepSpaceFrontier: {
              type: Type.OBJECT,
              properties: {
                summary: { type: Type.STRING },
                edgeCases: { type: Type.ARRAY, items: { type: Type.STRING } },
                closedLoopConstraints: { type: Type.STRING },
              },
              required: ['summary', 'edgeCases', 'closedLoopConstraints'],
            },
            aiNavigator: {
              type: Type.OBJECT,
              properties: {
                summary: { type: Type.STRING },
                predictiveLoop: { type: Type.STRING },
                anomalyHandling: { type: Type.STRING },
              },
              required: ['summary', 'predictiveLoop', 'anomalyHandling'],
            },
            visualNodes: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  label: { type: Type.STRING },
                  summary: { type: Type.STRING },
                  regimeTag: { type: Type.STRING },
                  linkedTerms: { type: Type.ARRAY, items: { type: Type.STRING } },
                },
                required: ['id', 'label', 'summary', 'regimeTag', 'linkedTerms'],
              },
            },
            scenarioPrompt: { type: Type.STRING },
            checkpoints: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  prompt: { type: Type.STRING },
                  nominalResponse: { type: Type.STRING },
                  stressResponse: { type: Type.STRING },
                },
                required: ['id', 'prompt', 'nominalResponse', 'stressResponse'],
              },
            },
            audioBeats: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  cue: { type: Type.STRING },
                  spokenLine: { type: Type.STRING },
                },
                required: ['cue', 'spokenLine'],
              },
            },
            leanBullets: { type: Type.ARRAY, items: { type: Type.STRING } },
            highMomentumNarrative: {
              type: Type.OBJECT,
              properties: {
                anomalyHook: { type: Type.STRING },
                stages: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      stageLabel: { type: Type.STRING },
                      telemetryTag: { type: Type.STRING },
                      headline: { type: Type.STRING },
                      narrative: { type: Type.STRING },
                    },
                    required: ['stageLabel', 'telemetryTag', 'headline', 'narrative'],
                  },
                },
              },
              required: ['anomalyHook', 'stages'],
            },
            firstPrinciplesMatrix: {
              type: Type.OBJECT,
              properties: {
                invariantCore: {
                  type: Type.OBJECT,
                  properties: {
                    governingLaw: { type: Type.STRING },
                    axiom: { type: Type.STRING },
                  },
                  required: ['governingLaw', 'axiom'],
                },
                couplingMatrix: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      molecular: { type: Type.STRING },
                      spaceDrift: { type: Type.STRING },
                      aiCountermeasure: { type: Type.STRING },
                    },
                    required: ['molecular', 'spaceDrift', 'aiCountermeasure'],
                  },
                },
                edgeCaseFalsification: {
                  type: Type.OBJECT,
                  properties: {
                    condition: { type: Type.STRING },
                    inversionOutcome: { type: Type.STRING },
                  },
                  required: ['condition', 'inversionOutcome'],
                },
                synthesisRelay: { type: Type.STRING },
              },
              required: [
                'invariantCore',
                'couplingMatrix',
                'edgeCaseFalsification',
                'synthesisRelay',
              ],
            },
            termEntries: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  term: { type: Type.STRING },
                  category: { type: Type.STRING },
                  what: { type: Type.STRING },
                  how: { type: Type.STRING },
                  where: { type: Type.STRING },
                  which: { type: Type.STRING },
                  spaceAiLink: { type: Type.STRING },
                  audioScript: { type: Type.STRING },
                  visualPrompt: { type: Type.STRING },
                  nestedTags: { type: Type.ARRAY, items: { type: Type.STRING } },
                  followUpSuggestions: { type: Type.ARRAY, items: { type: Type.STRING } },
                },
                required: [
                  'term',
                  'category',
                  'what',
                  'how',
                  'where',
                  'which',
                  'spaceAiLink',
                  'audioScript',
                  'visualPrompt',
                  'nestedTags',
                ],
              },
            },
            primaryOutputs: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  label: { type: Type.STRING },
                  unit: { type: Type.STRING },
                  earthNominal: { type: Type.STRING },
                  sensitivityWeight: { type: Type.NUMBER },
                },
                required: ['id', 'label', 'unit', 'earthNominal', 'sensitivityWeight'],
              },
            },
          },
          required: [
            'title',
            'subtitle',
            'earthBaselinePin',
            'orbitalShifts',
            'deepSpaceFrontier',
            'aiNavigator',
            'visualNodes',
            'scenarioPrompt',
            'checkpoints',
            'audioBeats',
            'leanBullets',
            'highMomentumNarrative',
            'firstPrinciplesMatrix',
            'termEntries',
            'primaryOutputs',
          ],
        },
      },
    });

    const parsed = JSON.parse((response.text ?? '{}').trim());
    res.json({ generated: parsed });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to generate mechanism.';
    res.status(500).json({ error: message });
  }
});

app.post('/api/term/expand', async (req, res) => {
  try {
    const {
      term,
      mechanismTitle,
      question,
      regime,
      level,
      activeFormat,
      externalNotes,
      tappedHistory,
    } = req.body ?? {};

    if (!term || !question) {
      res.status(400).json({ error: 'Term and question are required.' });
      return;
    }

    const formatDirective =
      activeFormat === 'system_narrative'
        ? 'Format in High-Momentum System Narrative: pure serious science (zero fantasy), start with [ANOMALY] or [BOTTLENECK], drive cause-and-effect toward [THRESHOLD] and [LOCKED INSIGHT].'
        : activeFormat === 'first_principles_matrix'
        ? 'Format in High-Density First-Principles Matrix: zero filler, state [INVARIANT CORE] equation/law, space coupling drift, and [EDGE-CASE FALSIFICATION] boundary in ultra-dense prose.'
        : 'Provide a tight, high-signal 3-sentence Space + AI + industrial answer (no textbook walls).';

    const ai = getAiClient();
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `Context mechanism: ${mechanismTitle ?? 'General Science'}
Tapped Term: ${term}
Space Regime: ${regime ?? 'leo'}
Academic Level: ${level ?? 'grad'}
User recently explored terms: ${(Array.isArray(tappedHistory) ? tappedHistory : []).join(', ')}
${externalNotes ? `External company/intern note context: ${String(externalNotes).slice(0, 800)}` : ''}

User question: ${String(question).slice(0, 600)}

${formatDirective}`,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
      },
    });

    res.json({ answer: (response.text ?? '').trim() });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to expand term.';
    res.status(500).json({ error: message });
  }
});

app.post('/api/calibration/iterate', async (req, res) => {
  try {
    const { mechanismTitle, currentFormat, feedbackReason, tuning } = req.body ?? {};
    if (!mechanismTitle || !currentFormat) {
      res.status(400).json({ error: 'mechanismTitle and currentFormat are required.' });
      return;
    }

    const ai = getAiClient();
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `A user testing learning acquisition formats on "${mechanismTitle}" said the "${currentFormat}" format didn't click well (${feedbackReason ?? 'pacing/cue mismatch'}).
Current tuning: ${JSON.stringify(tuning ?? {})}.
Write one ultra-crisp 2-sentence adaptive micro-coaching tip explaining how the next format adjustment (pacing, visual cues, or interactive hook) aligns better to their brain.`,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
      },
    });

    res.json({ coachingNote: (response.text ?? '').trim() });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to calibrate format.';
    res.status(500).json({ error: message });
  }
});

async function startServer() {
  const port = Number(process.env.PORT ?? 3000);

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Exosphere Lab server listening on http://localhost:${port}`);
  });
}

startServer();
