import React from 'react';
import { RefreshCw, Database } from 'lucide-react';
import type {
  CuriosityMemory,
  MechanismData,
  SyncQueueItem,
} from '../types/science';

interface OfflineVaultViewProps {
  mechanisms: MechanismData[];
  memory: CuriosityMemory;
  syncQueue: SyncQueueItem[];
  isOffline: boolean;
  isSyncing: boolean;
  onSyncNow: () => void;
  onSelectMechanism: (id: string) => void;
  onBackToExplorer: () => void;
}

export const OfflineVaultView: React.FC<OfflineVaultViewProps> = ({
  mechanisms,
  memory,
  syncQueue,
  isOffline,
  isSyncing,
  onSyncNow,
  onSelectMechanism,
  onBackToExplorer,
}) => {
  return (
    <section
      aria-label="Offline vault and curiosity memory inspector"
      className="bg-[var(--bg-card)] border border-[var(--border-hairline)] rounded-xl p-5 sm:p-6 space-y-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--border-hairline)]">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono text-[var(--text-secondary)]">
            <Database className="w-3.5 h-3.5 text-[var(--accent-link)]" aria-hidden="true" />
            <span>IndexedDB + LocalStorage Persistence Active</span>
          </div>
          <h1 className="text-xl font-display font-bold text-[var(--text-primary)]">
            Offline Vault & Sync Queue
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">
            All explored mechanisms, recursive 4-question cards, imported factory/intern logs, and format preferences are cached locally.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={isOffline || syncQueue.length === 0 || isSyncing}
            onClick={onSyncNow}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[var(--accent-primary-text)] bg-[var(--accent-primary)] rounded-lg hover:bg-[var(--accent-primary-hover)] disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            <span>
              {isSyncing
                ? 'Syncing...'
                : `Sync Queued (${syncQueue.length})`}
            </span>
          </button>
          <button
            type="button"
            onClick={onBackToExplorer}
            className="px-4 py-2 text-xs font-medium text-[var(--text-primary)] bg-[var(--bg-elevated)] border border-[var(--border-hairline)] rounded-lg hover:bg-[var(--bg-hover)] cursor-pointer"
          >
            Back to Explorer
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Cached Mechanisms */}
        <div className="p-4 bg-[var(--bg-elevated)] border border-[var(--border-hairline)] rounded-xl space-y-3">
          <h2 className="text-sm font-display font-semibold text-[var(--text-primary)]">
            Cached Mechanisms ({mechanisms.length})
          </h2>
          <div className="space-y-2">
            {mechanisms.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => onSelectMechanism(m.id)}
                className="w-full p-2.5 text-left bg-[var(--bg-card)] border border-[var(--border-hairline)] rounded-lg hover:border-[var(--accent-link)] cursor-pointer"
              >
                <div className="text-xs font-semibold text-[var(--text-primary)]">
                  {m.title}
                </div>
                <div className="text-[11px] text-[var(--text-secondary)] mt-0.5">
                  {m.isStarter ? 'Pre-bundled Starter' : 'Synthesized'} ·{' '}
                  {Object.keys(m.termDictionary).length} 4-Q Cards
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Curiosity & Imported Industry Notes */}
        <div className="p-4 bg-[var(--bg-elevated)] border border-[var(--border-hairline)] rounded-xl space-y-3">
          <h2 className="text-sm font-display font-semibold text-[var(--text-primary)]">
            Curiosity Memory & Imported Notes
          </h2>
          <div className="text-xs text-[var(--text-secondary)] space-y-1">
            <div>
              Top Explored Terms:{' '}
              {memory.tappedTerms.length > 0
                ? memory.tappedTerms
                    .slice(0, 6)
                    .map((t) => `${t.term} (${t.count})`)
                    .join(', ')
                : 'None tapped yet'}
            </div>
            <div>
              Preferred Depth: {memory.preferredLevel.toUpperCase()} · Setting:{' '}
              {memory.preferredSetting.replace('_', ' ')}
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-[var(--border-hairline)]">
            <div className="text-xs font-semibold text-[var(--text-primary)]">
              Saved External Notes ({memory.savedIndustryNotes.length})
            </div>
            {memory.savedIndustryNotes.length === 0 ? (
              <p className="text-xs text-[var(--text-muted)]">
                Paste company SOPs or intern logs in the Explorer deck to cache them here.
              </p>
            ) : (
              memory.savedIndustryNotes.map((n) => (
                <div
                  key={n.id}
                  className="p-2.5 bg-[var(--bg-card)] border border-[var(--border-hairline)] rounded-lg text-xs"
                >
                  <div className="font-semibold text-[var(--text-primary)]">{n.title}</div>
                  <div className="text-[var(--text-secondary)] mt-0.5 line-clamp-2">
                    {n.content}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Pending Offline Sync Queue */}
        <div className="p-4 bg-[var(--bg-elevated)] border border-[var(--border-hairline)] rounded-xl space-y-3">
          <h2 className="text-sm font-display font-semibold text-[var(--text-primary)]">
            Pending AI Sync Queue ({syncQueue.length})
          </h2>
          {syncQueue.length === 0 ? (
            <p className="text-xs text-[var(--text-muted)]">
              All local syntheses and notes are synchronized. Switch to Offline mode and synthesize a custom topic to queue an AI enrichment job.
            </p>
          ) : (
            <div className="space-y-2">
              {syncQueue.map((item) => (
                <div
                  key={item.id}
                  className="p-2.5 bg-[var(--bg-card)] border border-[var(--border-hairline)] rounded-lg text-xs space-y-1"
                >
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="font-semibold text-[var(--text-primary)]">
                      {item.type}
                    </span>
                    <span style={{ color: 'var(--status-elevated)' }}>
                      {item.status}
                    </span>
                  </div>
                  <div className="text-[var(--text-secondary)] truncate">
                    {String(item.payload.topic ?? item.payload.term ?? 'Queued item')}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
