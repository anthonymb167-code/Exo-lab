import type { MechanismData, SpaceRegime, TermCard } from '../types/science';

export interface MicroVisualBlueprint {
  title: string;
  diagramPrompt: string;
  layers: Array<{ label: string; cue: string }>;
  estimatedAudioSeconds: number;
  spokenScript: string;
}

export function buildTermMediaBlueprint(
  card: TermCard,
  regime: SpaceRegime
): MicroVisualBlueprint {
  const cleanScript =
    card.audioScript ||
    `${card.term}: ${card.what} In ${regime.replace('_', ' ')}, ${card.spaceAiLink}`;
  const words = cleanScript.trim().split(/\s+/).length;
  const estimatedAudioSeconds = Math.max(8, Math.round((words / 150) * 60));

  return {
    title: `${card.term} — Micro-Visual Schematic`,
    diagramPrompt:
      card.visualPrompt ||
      `Clean isometric technical vector schematic showing ${card.term} across baseline boundary vs ${regime} drift vectors, crisp cyan and amber signal trajectories.`,
    layers: [
      { label: 'Core Element', cue: card.what },
      { label: 'Active Mechanism', cue: card.how },
      { label: 'Space + AI Shift', cue: card.spaceAiLink },
    ],
    estimatedAudioSeconds,
    spokenScript: cleanScript,
  };
}

export function buildMechanismAudioScript(
  mechanism: MechanismData,
  regime: SpaceRegime
): string {
  const beats = mechanism.formatVariants.audioScriptBeat.beats
    .map((b) => `${b.cue}: ${b.spokenLine}`)
    .join(' ');
  return `${mechanism.title} under ${regime.replace('_', ' ')} conditions. Earth baseline: ${mechanism.earthBaselinePin} ${beats}`;
}
