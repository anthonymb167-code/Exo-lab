import React, { useEffect, useMemo, useState } from 'react';
import { STARTER_MECHANISMS } from './data/starterMechanisms';
import {
  createInitialCalibrationState,
  evaluateFormatFeedback,
  switchAndLockFormat,
  triggerReTuneFormat,
} from './engines/acquisitionEngine';
import {
  createInitialCuriosityMemory,
  getSuggestedFollowUps,
  recordTermSkip,
  recordTermTap,
  saveIndustryLiteratureNote,
  updateLensPreferences,
} from './engines/curiosityEngine';
import { buildDeterministicOfflineMechanism } from './engines/offlineAdapter';
import {
  getDefaultParamsForRegime,
  runDigitalTwinSimulation,
} from './engines/simulationEngine';
import {
  enqueueSyncItem,
  loadVault,
  removeSyncItem,
  saveVault,
} from './engines/storageEngine';
import {
  findTermInDictionary,
  popTagFromStack,
  pushTagToStack,
} from './engines/termEngine';
import {
  applyThemeToDocument,
  clampDimmerLevel,
  loadThemePreferences,
  saveThemePreferences,
  type ThemePreferences,
} from './engines/themeEngine';
import {
  expandTermOnline,
  generateMechanismOnline,
  iterateCalibrationOnline,
} from './services/apiClient';
import type {
  AcademicLevel,
  AcquisitionFormat,
  CalibrationState,
  CuriosityMemory,
  MechanismData,
  ScienceRoot,
  SettingSource,
  SimulatorParams,
  SnapshotPin,
  SpaceRegime,
  SyncQueueItem,
} from './types/science';
import { TopBar, type WorkspaceTab } from './components/TopBar';
import { LensControlDeck } from './components/LensControlDeck';
import { RegimeBar } from './components/RegimeBar';
import { InteractiveStage } from './components/InteractiveStage';
import { MechanismStream } from './components/MechanismStream';
import { SimulatorPanel } from './components/SimulatorPanel';
import { FourQuestionDrawer } from './components/FourQuestionDrawer';
import { CalibrationView } from './components/CalibrationView';
import { SnapshotsView } from './components/SnapshotsView';
import { OfflineVaultView } from './components/OfflineVaultView';

export default function App() {
  const [mechanisms, setMechanisms] = useState<MechanismData[]>(STARTER_MECHANISMS);
  const [activeMechanismId, setActiveMechanismId] = useState<string>(
    STARTER_MECHANISMS[0].id
  );
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('explorer');

  const [themePrefs, setThemePrefs] = useState<ThemePreferences>(() =>
    loadThemePreferences()
  );

  const [scienceRoot, setScienceRoot] = useState<ScienceRoot>('bio_health');
  const [level, setLevel] = useState<AcademicLevel>('grad');
  const [setting, setSetting] = useState<SettingSource>('academic');
  const [externalNotes, setExternalNotes] = useState('');

  const [activeRegime, setActiveRegime] = useState<SpaceRegime>('leo');
  const [simParams, setSimParams] = useState<SimulatorParams>(() =>
    getDefaultParamsForRegime('leo')
  );

  const [calibration, setCalibration] = useState<CalibrationState>(() =>
    createInitialCalibrationState()
  );
  const [coachingNote, setCoachingNote] = useState<string | null>(null);
  const [isIteratingFormat, setIsIteratingFormat] = useState(false);

  const [tagStack, setTagStack] = useState<string[]>([]);
  const [snapshots, setSnapshots] = useState<SnapshotPin[]>([]);
  const [memory, setMemory] = useState<CuriosityMemory>(() =>
    createInitialCuriosityMemory()
  );
  const [syncQueue, setSyncQueue] = useState<SyncQueueItem[]>([]);

  const [isOffline, setIsOffline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? !navigator.onLine : false
  );
  const [isVaultReady, setIsVaultReady] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationError, setGenerationError] = useState<string | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);

  const isAutostart =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('autostart') === '1';

  // Apply & persist Background Color Mode + Softness/Dimmer preferences immediately
  useEffect(() => {
    applyThemeToDocument(themePrefs);
    saveThemePreferences(themePrefs);
  }, [themePrefs]);

  // Hydrate persisted IndexedDB / localStorage Vault on mount
  useEffect(() => {
    let mounted = true;
    loadVault(STARTER_MECHANISMS).then((vault) => {
      if (!mounted) return;
      setMechanisms(vault.mechanisms);
      setSnapshots(vault.snapshots);
      setCalibration(vault.calibration);
      setMemory(vault.memory);
      setSyncQueue(vault.syncQueue);
      setLevel(vault.memory.preferredLevel);
      setSetting(vault.memory.preferredSetting);
      setIsVaultReady(true);
    });
    return () => {
      mounted = false;
    };
  }, []);

  // Persist changes back to IndexedDB + localStorage
  useEffect(() => {
    if (!isVaultReady) return;
    saveVault({
      mechanisms,
      snapshots,
      calibration,
      memory,
      syncQueue,
      lastUpdated: Date.now(),
    });
  }, [mechanisms, snapshots, calibration, memory, syncQueue, isVaultReady]);

  // Listen to browser online/offline transitions
  useEffect(() => {
    const onOnline = () => setIsOffline(false);
    const onOffline = () => setIsOffline(true);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  const activeMechanism = useMemo(
    () =>
      mechanisms.find((m) => m.id === activeMechanismId) ?? mechanisms[0],
    [mechanisms, activeMechanismId]
  );

  const simulationOutcome = useMemo(
    () => runDigitalTwinSimulation(activeMechanism, activeRegime, simParams),
    [activeMechanism, activeRegime, simParams]
  );

  const crossScienceSuggestions = useMemo(
    () => getSuggestedFollowUps(memory, activeMechanism, mechanisms),
    [memory, activeMechanism, mechanisms]
  );

  const handleSelectMechanism = (id: string) => {
    const target = mechanisms.find((m) => m.id === id);
    if (!target) return;
    setActiveMechanismId(id);
    setScienceRoot(target.scienceRoot);
    setLevel(target.level);
    setSetting(target.setting);
    setTagStack([]);
    setActiveTab('explorer');
  };

  const handleSelectRegime = (regime: SpaceRegime) => {
    setActiveRegime(regime);
    setSimParams(getDefaultParamsForRegime(regime));
  };

  const handleTapTag = (termKey: string) => {
    const card = findTermInDictionary(termKey, activeMechanism.termDictionary);
    if (!card) return;
    setTagStack((prev) =>
      pushTagToStack(prev, card.normalizedKey, activeMechanism.termDictionary)
    );
    setMemory((prev) => recordTermTap(prev, card.term));
  };

  const handleGenerateTopic = async (topic: string) => {
    setIsGenerating(true);
    setGenerationError(null);

    if (externalNotes.trim()) {
      setMemory((prev) =>
        saveIndustryLiteratureNote(prev, topic, externalNotes.trim())
      );
    }

    if (isOffline) {
      const offlineMech = buildDeterministicOfflineMechanism({
        topic,
        scienceRoot,
        level,
        setting,
        externalNotes,
      });
      setMechanisms((prev) => [offlineMech, ...prev]);
      setActiveMechanismId(offlineMech.id);
      setSyncQueue((prev) =>
        enqueueSyncItem(prev, 'generate_mechanism', {
          topic,
          scienceRoot,
          level,
          setting,
          regime: activeRegime,
          externalNotes,
          placeholderId: offlineMech.id,
        })
      );
      setIsGenerating(false);
      return;
    }

    try {
      const generated = await generateMechanismOnline({
        topic,
        scienceRoot,
        level,
        setting,
        regime: activeRegime,
        externalNotes,
      });
      setMechanisms((prev) => [generated, ...prev]);
      setActiveMechanismId(generated.id);
      setTagStack([]);
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : 'Unable to reach Gemini API.';
      setGenerationError(msg);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRateFormat = async (
    format: AcquisitionFormat,
    rating: 'clicks' | 'partial' | 'skip',
    reason?: string
  ) => {
    const nextState = evaluateFormatFeedback(
      calibration,
      format,
      rating,
      reason
    );
    setCalibration(nextState);

    if (rating === 'clicks') {
      setCoachingNote(
        `Locked onto ${format.replace(/_/g, ' ')}. Your Explorer stream now adapts to this format.`
      );
      return;
    }

    if (isOffline) {
      setCoachingNote(
        `Adjusted pacing to ${nextState.tuning.pacing} and visual density to ${nextState.tuning.visualDensity.replace(
          '_',
          ' '
        )}. Try ${nextState.activeFormat.replace(/_/g, ' ')} next.`
      );
      return;
    }

    setIsIteratingFormat(true);
    try {
      const note = await iterateCalibrationOnline({
        mechanismTitle: activeMechanism.title,
        currentFormat: format,
        feedbackReason: reason,
        tuning: nextState.tuning,
      });
      setCoachingNote(note);
    } catch {
      setCoachingNote(
        `Shifted recommendation to ${nextState.activeFormat.replace(
          /_/g,
          ' '
        )} with ${nextState.tuning.pacing} pacing.`
      );
    } finally {
      setIsIteratingFormat(false);
    }
  };

  const handleReTuneTrigger = () => {
    setCalibration((prev) => triggerReTuneFormat(prev));
    setCoachingNote(null);
    setActiveTab('calibration');
  };

  const handleQuickSwitchFormat = (format: AcquisitionFormat) => {
    setCalibration((prev) => switchAndLockFormat(prev, format));
    setCoachingNote(
      `Locked onto ${format.replace(/_/g, ' ')}. Explorer cards and 4-Question Tap-Cards now render in this mode.`
    );
  };

  const handlePinSnapshot = (note: string) => {
    const pin: SnapshotPin = {
      id: `pin_${Date.now()}`,
      mechanismId: activeMechanism.id,
      mechanismTitle: activeMechanism.title,
      regime: activeRegime,
      params: { ...simParams },
      outcome: simulationOutcome,
      note,
      createdAt: Date.now(),
    };
    setSnapshots((prev) => [pin, ...prev]);
  };

  const handleAskFollowUp = async (
    term: string,
    question: string
  ): Promise<string> => {
    if (isOffline) {
      setSyncQueue((prev) =>
        enqueueSyncItem(prev, 'expand_term', {
          term,
          question,
          mechanismTitle: activeMechanism.title,
        })
      );
      return `Offline Deterministic Summary for ${term}: In ${activeRegime.replace(
        '_',
        ' '
      )}, ${term.toLowerCase()} shifts directionally based on gravity (${simParams.gravityG.toFixed(
        2
      )}g) and radiation flux (${
        simParams.radiationFlux
      }). Your custom question has been queued for live AI expansion once online.`;
    }

    return expandTermOnline({
      term,
      mechanismTitle: activeMechanism.title,
      question,
      regime: activeRegime,
      level,
      activeFormat: calibration.activeFormat,
      externalNotes,
      tappedHistory: memory.tappedTerms.slice(0, 5).map((t) => t.term),
    });
  };

  const handleSyncQueue = async () => {
    if (isOffline || syncQueue.length === 0) return;
    setIsSyncing(true);
    let remaining = [...syncQueue];

    for (const item of syncQueue) {
      if (item.type === 'generate_mechanism') {
        try {
          const p = item.payload as {
            topic: string;
            scienceRoot: ScienceRoot;
            level: AcademicLevel;
            setting: SettingSource;
            regime: SpaceRegime;
            externalNotes?: string;
            placeholderId?: string;
          };
          const liveMech = await generateMechanismOnline(p);
          setMechanisms((prev) => [
            liveMech,
            ...prev.filter((m) => m.id !== p.placeholderId),
          ]);
          setActiveMechanismId(liveMech.id);
          remaining = removeSyncItem(remaining, item.id);
        } catch {
          // Keep failed item in queue
        }
      } else {
        remaining = removeSyncItem(remaining, item.id);
      }
    }

    setSyncQueue(remaining);
    setIsSyncing(false);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] flex flex-col transition-colors duration-200">
      <TopBar
        activeTab={activeTab}
        backgroundMode={themePrefs.mode}
        dimmerLevel={themePrefs.dimmerLevel}
        onSelectTab={setActiveTab}
        onChangeBackgroundMode={(mode) =>
          setThemePrefs((prev) => ({ ...prev, mode }))
        }
        onChangeDimmerLevel={(dimmerLevel) =>
          setThemePrefs((prev) => ({
            ...prev,
            dimmerLevel: clampDimmerLevel(dimmerLevel),
          }))
        }
        onReTuneFormat={handleReTuneTrigger}
      />

      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-5 space-y-5">
        {/* Non-blocking First-Read Calibration Banner if user hasn't locked a format yet */}
        {!calibration.locked && !isAutostart && activeTab === 'explorer' && (
          <div
            style={{
              backgroundColor: 'var(--banner-bg)',
              borderColor: 'var(--banner-border)',
            }}
            className="border rounded-xl px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div className="text-xs sm:text-sm text-[var(--text-primary)]">
              <span
                className="font-semibold"
                style={{ color: 'var(--banner-accent)' }}
              >
                First-Read Acquisition Test:{' '}
              </span>
              <span>
                Compare 6 learning formats on this mechanism (Node Map, Scenario Sim, Audio Beat, Tap Stream, System Narrative, or First-Principles Matrix) to lock what clicks best.
              </span>
            </div>
            <button
              type="button"
              onClick={() => setActiveTab('calibration')}
              className="px-3.5 py-1.5 text-xs font-medium text-[var(--accent-primary-text)] bg-[var(--accent-primary)] rounded-lg hover:bg-[var(--accent-primary-hover)] whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
            >
              Take First-Read Format Test
            </button>
          </div>
        )}

        {/* Workspace Regime & Format Ribbon */}
        <RegimeBar
          activeRegime={activeRegime}
          onSelectRegime={handleSelectRegime}
          activeFormat={calibration.activeFormat}
          isFormatLocked={calibration.locked}
          onOpenCalibration={() => setActiveTab('calibration')}
          onSwitchFormat={handleQuickSwitchFormat}
          isOffline={isOffline}
          onToggleOffline={() => setIsOffline((prev) => !prev)}
          queuedSyncCount={syncQueue.length}
        />

        {activeTab === 'explorer' && (
          <>
            <LensControlDeck
              scienceRoot={scienceRoot}
              level={level}
              setting={setting}
              externalNotes={externalNotes}
              mechanisms={mechanisms}
              activeMechanismId={activeMechanism.id}
              isGenerating={isGenerating}
              generationError={generationError}
              isOffline={isOffline}
              onChangeScienceRoot={setScienceRoot}
              onChangeLevel={(l) => {
                setLevel(l);
                setMemory((prev) => updateLensPreferences(prev, l, setting));
              }}
              onChangeSetting={(s) => {
                setSetting(s);
                setMemory((prev) => updateLensPreferences(prev, level, s));
              }}
              onChangeExternalNotes={setExternalNotes}
              onSelectMechanism={handleSelectMechanism}
              onGenerateTopic={handleGenerateTopic}
            />

            {/* Asymmetric Scientific Split Console */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <div className="lg:col-span-8 space-y-5">
                <InteractiveStage
                  mechanism={activeMechanism}
                  regime={activeRegime}
                  params={simParams}
                  outcome={simulationOutcome}
                />
                <MechanismStream
                  mechanism={activeMechanism}
                  activeRegime={activeRegime}
                  activeFormat={calibration.activeFormat}
                  skippedTerms={memory.skippedTerms}
                  crossScienceSuggestions={crossScienceSuggestions}
                  onTapTag={handleTapTag}
                  onSelectMechanism={handleSelectMechanism}
                  onOpenCalibration={handleReTuneTrigger}
                  onSwitchFormat={handleQuickSwitchFormat}
                />
              </div>

              <div className="lg:col-span-4 lg:sticky lg:top-20">
                <SimulatorPanel
                  params={simParams}
                  outcome={simulationOutcome}
                  snapshots={snapshots}
                  onChangeParams={setSimParams}
                  onPinSnapshot={handlePinSnapshot}
                  onViewSnapshots={() => setActiveTab('snapshots')}
                />
              </div>
            </div>
          </>
        )}

        {activeTab === 'calibration' && (
          <CalibrationView
            mechanism={activeMechanism}
            calibration={calibration}
            coachingNote={coachingNote}
            isIterating={isIteratingFormat}
            onRateFormat={handleRateFormat}
            onReTuneReset={handleReTuneTrigger}
            onDone={() => setActiveTab('explorer')}
          />
        )}

        {activeTab === 'snapshots' && (
          <SnapshotsView
            snapshots={snapshots}
            onDeleteSnapshot={(id) =>
              setSnapshots((prev) => prev.filter((s) => s.id !== id))
            }
            onBackToExplorer={() => setActiveTab('explorer')}
          />
        )}

        {activeTab === 'vault' && (
          <OfflineVaultView
            mechanisms={mechanisms}
            memory={memory}
            syncQueue={syncQueue}
            isOffline={isOffline}
            isSyncing={isSyncing}
            onSyncNow={handleSyncQueue}
            onSelectMechanism={handleSelectMechanism}
            onBackToExplorer={() => setActiveTab('explorer')}
          />
        )}
      </main>

      {/* Recursive 4-Question Tap-Card Drawer (Max 3 levels) */}
      <FourQuestionDrawer
        mechanism={activeMechanism}
        tagStack={tagStack}
        activeRegime={activeRegime}
        activeFormat={calibration.activeFormat}
        isOffline={isOffline}
        onPushTag={handleTapTag}
        onBackOneTag={() => setTagStack((prev) => popTagFromStack(prev))}
        onReturnToStream={() => setTagStack([])}
        onSkipTerm={(term) => setMemory((prev) => recordTermSkip(prev, term))}
        onAskFollowUp={handleAskFollowUp}
      />

      {/* Softness / Dimmer Overlay (pointer-events-none, preserves crisp text & tag contrast) */}
      <div
        aria-hidden="true"
        data-testid="screen-dimmer-overlay"
        className="fixed inset-0 z-50 pointer-events-none transition-opacity duration-150 bg-black"
        style={{ opacity: 'var(--dimmer-opacity)' }}
      />
    </div>
  );
}
