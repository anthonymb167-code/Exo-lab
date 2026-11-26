import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MAX_CARD_DEPTH,
  popTagFromStack,
  pushTagToStack,
  resolveSafeNestedTags,
  segmentTaggedText,
} from './termEngine';
import { STARTER_MECHANISMS } from '../data/starterMechanisms';

const acetaminophen = STARTER_MECHANISMS[0];

test('segmentTaggedText tags bracketed and context-shifted terms while leaving everyday English untagged', () => {
  const segments = segmentTaggedText(
    'Oral acetaminophen crosses the [barrier] and undergoes hepatic clearance while ordinary words stay plain.',
    acetaminophen.termDictionary
  );
  const tagged = segments.filter((s) => s.type === 'tag').map((s) => s.content.toLowerCase());
  assert.ok(tagged.includes('barrier'));
  assert.ok(tagged.includes('clearance'));
  assert.equal(tagged.includes('ordinary'), false);
  assert.equal(tagged.includes('plain'), false);
});

test('recursive tag stack enforces max 3 nested levels and prevents self-referencing', () => {
  let stack: string[] = [];
  stack = pushTagToStack(stack, 'clearance', acetaminophen.termDictionary);
  assert.deepEqual(stack, ['clearance']);

  // Attempting to push same term again must not create a loop
  const selfAttempt = pushTagToStack(stack, 'clearance', acetaminophen.termDictionary);
  assert.deepEqual(selfAttempt, ['clearance']);

  stack = pushTagToStack(stack, 'gradient', acetaminophen.termDictionary);
  stack = pushTagToStack(stack, 'flux', acetaminophen.termDictionary);
  assert.equal(stack.length, MAX_CARD_DEPTH);

  // Pushing a 4th level must be blocked
  const fourth = pushTagToStack(stack, 'phase', acetaminophen.termDictionary);
  assert.equal(fourth.length, MAX_CARD_DEPTH);

  // At depth 3, resolveSafeNestedTags returns empty list
  const fluxCard = acetaminophen.termDictionary.flux;
  assert.deepEqual(resolveSafeNestedTags(fluxCard, stack, acetaminophen.termDictionary), []);

  // Pop one tag returns to level 2
  stack = popTagFromStack(stack);
  assert.deepEqual(stack, ['clearance', 'gradient']);
});
