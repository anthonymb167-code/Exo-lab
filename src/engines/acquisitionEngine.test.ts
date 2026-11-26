import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ACQUISITION_FORMATS,
  createInitialCalibrationState,
  evaluateFormatFeedback,
  getTermCardFormatting,
  resolveFirstPrinciplesMatrix,
  resolveSystemNarrative,
  switchAndLockFormat,
  triggerReTuneFormat,
} from './acquisitionEngine';
import { STARTER_MECHANISMS } from '../data/starterMechanisms';
import { buildDeterministicOfflineMechanism } from './offlineAdapter';

test('acquisition calibration supports all 6 formats and seamless switching', () => {
  assert.equal(ACQUISITION_FORMATS.length, 6);
  const ids = ACQUISITION_FORMATS.map((f) => f.id);
  assert.ok(ids.includes('system_narrative'));
  assert.ok(ids.includes('first_principles_matrix'));

  let state = createInitialCalibrationState();
  assert.equal(state.activeFormat, 'visual_node_map');
  assert.equal(state.locked, false);

  state = evaluateFormatFeedback(state, 'visual_node_map', 'skip', 'Too visual');
  assert.equal(state.locked, false);
  assert.equal(state.tuning.iterationRound, 2);
  assert.notEqual(state.activeFormat, 'visual_node_map');

  state = evaluateFormatFeedback(state, 'system_narrative', 'clicks');
  assert.equal(state.locked, true);
  assert.equal(state.activeFormat, 'system_narrative');

  state = switchAndLockFormat(state, 'first_principles_matrix');
  assert.equal(state.locked, true);
  assert.equal(state.activeFormat, 'first_principles_matrix');

  const retuned = triggerReTuneFormat(state);
  assert.equal(retuned.locked, false);
  assert.equal(retuned.tuning.iterationRound, 3);
});

test('High-Momentum System Narrative and First-Principles Matrix enforce structural & non-fantasy rules across starters and offline mode', () => {
  const forbiddenFantasy = /\b(cultivation|xianxia|mana|qi|spell|alchemy|sect|immortal|chakra)\b/i;
  const offlineCustom = buildDeterministicOfflineMechanism({
    topic: 'Haber-Bosch Ammonia Catalyst Loop',
    scienceRoot: 'chem_materials',
    level: 'phd',
    setting: 'factory',
  });

  for (const mech of [...STARTER_MECHANISMS, offlineCustom]) {
    const narrative = resolveSystemNarrative(mech);
    assert.ok(narrative.anomalyHook.startsWith('[ANOMALY]'), `${mech.id} must open with [ANOMALY]`);
    assert.equal(narrative.stages.length, 4);
    assert.deepEqual(
      narrative.stages.map((s) => s.stageLabel),
      ['Entry Gate', 'Bottleneck / Filter', 'Systemic Consequence', 'AI / Space Override']
    );
    const allNarrativeText = [
      narrative.anomalyHook,
      ...narrative.stages.map((s) => s.narrative),
    ].join(' ');
    assert.equal(forbiddenFantasy.test(allNarrativeText), false);
    assert.ok(allNarrativeText.includes('[BOTTLENECK]'));
    assert.ok(allNarrativeText.includes('[THRESHOLD]'));
    assert.ok(allNarrativeText.includes('[LOCKED INSIGHT]'));

    const matrix = resolveFirstPrinciplesMatrix(mech);
    assert.ok(matrix.invariantCore.governingLaw.length > 4);
    assert.ok(matrix.couplingMatrix.length >= 2);
    assert.ok(matrix.edgeCaseFalsification.condition.length > 5);
    const wordCount = matrix.synthesisRelay.trim().split(/\s+/).length;
    assert.ok(
      wordCount >= 10 && wordCount <= 15,
      `${mech.id} synthesisRelay expected 10-15 words, got ${wordCount}: "${matrix.synthesisRelay}"`
    );
  }
});

test('4-Question Tap-Card formatting adapts dynamically to locked narrative or matrix mode', () => {
  const sampleCard = STARTER_MECHANISMS[0].termDictionary.clearance;
  const narrativeFmt = getTermCardFormatting('system_narrative', sampleCard);
  assert.ok(narrativeFmt.bannerTag.includes('[ANOMALY'));
  assert.ok(narrativeFmt.howLabel.includes('[BOTTLENECK]'));
  assert.ok(narrativeFmt.spaceLabel.includes('[LOCKED INSIGHT]'));

  const matrixFmt = getTermCardFormatting('first_principles_matrix', sampleCard);
  assert.ok(matrixFmt.bannerTag.includes('[INVARIANT]'));
  assert.ok(matrixFmt.whatLabel.includes('[INVARIANT CORE]'));
  assert.ok(matrixFmt.whichLabel.includes('[EDGE-CASE FALSIFICATION]'));
});
