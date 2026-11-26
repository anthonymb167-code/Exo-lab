import type {
  CalibrationState,
  CuriosityMemory,
  MechanismData,
  SnapshotPin,
  SyncQueueItem,
} from '../types/science';
import {
  createInitialCalibrationState,
  resolveFirstPrinciplesMatrix,
  resolveSystemNarrative,
} from './acquisitionEngine';
import { createInitialCuriosityMemory } from './curiosityEngine';

export interface VaultSnapshot {
  mechanisms: MechanismData[];
  snapshots: SnapshotPin[];
  calibration: CalibrationState;
  memory: CuriosityMemory;
  syncQueue: SyncQueueItem[];
  lastUpdated: number;
}

const DB_NAME = 'exosphere_lab_vault';
const DB_VERSION = 1;
const STORE_NAME = 'vault_state';
const LS_FALLBACK_KEY = 'exosphere_lab_vault_v1';

export interface StorageBackend {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
}

const inMemoryFallbackStore = new Map<string, string>();

function createDefaultBackend(): StorageBackend {
  return {
    async getItem(key: string): Promise<string | null> {
      if (typeof window !== 'undefined' && 'indexedDB' in window) {
        try {
          const val = await readFromIndexedDB(key);
          if (val !== null) return val;
        } catch {
          // Fall back cleanly to localStorage
        }
      }
      if (typeof window !== 'undefined' && window.localStorage) {
        try {
          return window.localStorage.getItem(key);
        } catch {
          return inMemoryFallbackStore.get(key) ?? null;
        }
      }
      return inMemoryFallbackStore.get(key) ?? null;
    },
    async setItem(key: string, value: string): Promise<void> {
      if (typeof window !== 'undefined' && 'indexedDB' in window) {
        try {
          await writeToIndexedDB(key, value);
        } catch {
          // Continue to localStorage mirror
        }
      }
      if (typeof window !== 'undefined' && window.localStorage) {
        try {
          window.localStorage.setItem(key, value);
          return;
        } catch {
          // Ignore quota issues
        }
      }
      inMemoryFallbackStore.set(key, value);
    },
  };
}

function readFromIndexedDB(key: string): Promise<string | null> {
  return new Promise((resolve, reject) => {
    const req = window.indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onerror = () => reject(req.error);
    req.onsuccess = () => {
      const db = req.result;
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const getReq = store.get(key);
      getReq.onerror = () => reject(getReq.error);
      getReq.onsuccess = () => resolve((getReq.result as string | undefined) ?? null);
    };
  });
}

function writeToIndexedDB(key: string, value: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const req = window.indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onerror = () => reject(req.error);
    req.onsuccess = () => {
      const db = req.result;
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const putReq = store.put(value, key);
      putReq.onerror = () => reject(putReq.error);
      putReq.onsuccess = () => resolve();
    };
  });
}

export function createInitialVault(starterMechanisms: MechanismData[]): VaultSnapshot {
  return {
    mechanisms: starterMechanisms,
    snapshots: [],
    calibration: createInitialCalibrationState(),
    memory: createInitialCuriosityMemory(),
    syncQueue: [],
    lastUpdated: Date.now(),
  };
}

export async function loadVault(
  starterMechanisms: MechanismData[],
  backend: StorageBackend = createDefaultBackend()
): Promise<VaultSnapshot> {
  const raw = await backend.getItem(LS_FALLBACK_KEY);
  if (!raw) {
    return createInitialVault(starterMechanisms);
  }
  try {
    const parsed = JSON.parse(raw) as Partial<VaultSnapshot>;
    const starterById = new Map(starterMechanisms.map((s) => [s.id, s]));
    const existingIds = new Set((parsed.mechanisms ?? []).map((m) => m.id));
    const upgradedExisting = (parsed.mechanisms ?? []).map((m) => {
      const starterMatch = starterById.get(m.id);
      const hasNarrative = Boolean(
        m.formatVariants?.highMomentumNarrative?.stages?.length
      );
      const hasMatrix = Boolean(
        m.formatVariants?.firstPrinciplesMatrix?.couplingMatrix?.length
      );
      if (hasNarrative && hasMatrix) return m;
      return {
        ...m,
        formatVariants: {
          ...m.formatVariants,
          highMomentumNarrative: hasNarrative
            ? m.formatVariants.highMomentumNarrative
            : starterMatch?.formatVariants.highMomentumNarrative ??
              resolveSystemNarrative(m),
          firstPrinciplesMatrix: hasMatrix
            ? m.formatVariants.firstPrinciplesMatrix
            : starterMatch?.formatVariants.firstPrinciplesMatrix ??
              resolveFirstPrinciplesMatrix(m),
        },
      };
    });
    const mergedMechanisms = [
      ...upgradedExisting,
      ...starterMechanisms.filter((s) => !existingIds.has(s.id)),
    ];
    return {
      mechanisms: mergedMechanisms,
      snapshots: parsed.snapshots ?? [],
      calibration: parsed.calibration ?? createInitialCalibrationState(),
      memory: parsed.memory ?? createInitialCuriosityMemory(),
      syncQueue: parsed.syncQueue ?? [],
      lastUpdated: parsed.lastUpdated ?? Date.now(),
    };
  } catch {
    return createInitialVault(starterMechanisms);
  }
}

export async function saveVault(
  vault: VaultSnapshot,
  backend: StorageBackend = createDefaultBackend()
): Promise<void> {
  const payload = JSON.stringify({
    ...vault,
    lastUpdated: Date.now(),
  });
  await backend.setItem(LS_FALLBACK_KEY, payload);
}

export function enqueueSyncItem(
  queue: SyncQueueItem[],
  type: SyncQueueItem['type'],
  payload: Record<string, unknown>
): SyncQueueItem[] {
  const item: SyncQueueItem = {
    id: `sync_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    type,
    payload,
    createdAt: Date.now(),
    status: 'queued',
  };
  return [...queue, item];
}

export function removeSyncItem(queue: SyncQueueItem[], id: string): SyncQueueItem[] {
  return queue.filter((item) => item.id !== id);
}
