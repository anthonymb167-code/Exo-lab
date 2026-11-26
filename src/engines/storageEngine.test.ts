import test from 'node:test';
import assert from 'node:assert/strict';
import {
  enqueueSyncItem,
  loadVault,
  removeSyncItem,
  saveVault,
  type StorageBackend,
} from './storageEngine';
import { STARTER_MECHANISMS } from '../data/starterMechanisms';

function createMockBackend(): StorageBackend {
  const store = new Map<string, string>();
  return {
    async getItem(key) {
      return store.get(key) ?? null;
    },
    async setItem(key, value) {
      store.set(key, value);
    },
  };
}

test('storageEngine saves and restores mechanisms, starter pack, and sync queue offline', async () => {
  const backend = createMockBackend();
  const initial = await loadVault(STARTER_MECHANISMS, backend);
  assert.equal(initial.mechanisms.length, STARTER_MECHANISMS.length);

  const updatedQueue = enqueueSyncItem(initial.syncQueue, 'generate_mechanism', {
    topic: 'ZBLAN Fiber',
  });
  await saveVault({ ...initial, syncQueue: updatedQueue }, backend);

  const reloaded = await loadVault(STARTER_MECHANISMS, backend);
  assert.equal(reloaded.syncQueue.length, 1);
  assert.equal(reloaded.syncQueue[0].status, 'queued');

  const cleared = removeSyncItem(reloaded.syncQueue, reloaded.syncQueue[0].id);
  assert.equal(cleared.length, 0);
});
