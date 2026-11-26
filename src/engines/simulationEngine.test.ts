import test from 'node:test';
import assert from 'node:assert/strict';
import {
  compareSnapshots,
  getDefaultParamsForRegime,
  runDigitalTwinSimulation,
} from './simulationEngine';
import { STARTER_MECHANISMS } from '../data/starterMechanisms';

const acetaminophen = STARTER_MECHANISMS[0];

test('runDigitalTwinSimulation computes deterministic directional shifts across regimes', () => {
  const earthParams = getDefaultParamsForRegime('earth_pin');
  const deepSpaceParams = getDefaultParamsForRegime('deep_space');

  const earthOutcome = runDigitalTwinSimulation(acetaminophen, 'earth_pin', earthParams);
  const deepOutcome = runDigitalTwinSimulation(acetaminophen, 'deep_space', deepSpaceParams);

  assert.equal(earthOutcome.overallState, 'nominal');
  assert.ok(earthOutcome.stabilityIndex > deepOutcome.stabilityIndex);
  assert.equal(deepOutcome.cascade.length, 3);
  assert.ok(deepOutcome.axisShifts.length >= 3);
});

test('compareSnapshots calculates stability, gravity, and radiation deltas accurately', () => {
  const earthParams = getDefaultParamsForRegime('earth_pin');
  const leoParams = getDefaultParamsForRegime('leo');
  const earthOutcome = runDigitalTwinSimulation(acetaminophen, 'earth_pin', earthParams);
  const leoOutcome = runDigitalTwinSimulation(acetaminophen, 'leo', leoParams);

  const delta = compareSnapshots(
    {
      id: 's1',
      mechanismId: acetaminophen.id,
      mechanismTitle: acetaminophen.title,
      regime: 'earth_pin',
      params: earthParams,
      outcome: earthOutcome,
      note: 'Baseline',
      createdAt: 1,
    },
    {
      id: 's2',
      mechanismId: acetaminophen.id,
      mechanismTitle: acetaminophen.title,
      regime: 'leo',
      params: leoParams,
      outcome: leoOutcome,
      note: 'LEO run',
      createdAt: 2,
    }
  );

  assert.ok(delta.stabilityDelta < 0);
  assert.ok(delta.radiationDelta > 0);
  assert.ok(delta.summary.includes('LEO'));
});
