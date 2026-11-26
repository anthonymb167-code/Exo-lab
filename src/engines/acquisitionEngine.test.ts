import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createInitialCalibrationState,
  evaluateFormatFeedback,
  triggerReTuneFormat,
} from './acquisitionEngine';

test('acquisition calibration iterates formats on skip/partial until user locks a fit', () => {
  let state = createInitialCalibrationState();
  assert.equal(state.activeFormat, 'visual_node_map');
  assert.equal(state.locked, false);

  state = evaluateFormatFeedback(state, 'visual_node_map', 'skip', 'Too visual');
  assert.equal(state.locked, false);
  assert.equal(state.tuning.iterationRound, 2);
  assert.notEqual(state.activeFormat, 'visual_node_map');

  state = evaluateFormatFeedback(state, 'interactive_sim', 'clicks');
  assert.equal(state.locked, true);
  assert.equal(state.activeFormat, 'interactive_sim');

  const retuned = triggerReTuneFormat(state);
  assert.equal(retuned.locked, false);
  assert.equal(retuned.tuning.iterationRound, 3);
});
