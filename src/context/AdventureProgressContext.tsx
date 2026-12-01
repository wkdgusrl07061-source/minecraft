import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { BIOMES_DATA, EXPEDITION_CHECKLIST } from '../data/minecraftAdventureData';
import { MINECRAFT_ADVANCEMENTS } from '../data/advancementsData';

const STORAGE_KEYS = {
  DAYTIME: 'mc_codex_daytime_v1',
  CLARITY: 'mc_codex_clarity_v1',
  PARTICLES: 'mc_codex_particles_v1',
  VISITED_BIOMES: 'mc_codex_visited_biomes_v1',
  UNLOCKED_ADVANCEMENTS: 'mc_codex_unlocked_adv_v1',
  EXPEDITION_CHECKLIST: 'mc_codex_checklist_v1',
};

export const INITIAL_VISITED_BIOME_IDS = [
  'deep_dark',
  'lush_caves',
  'jagged_peaks',
  'mangrove_swamp',
  'nether_wastes',
  'soul_sand_valley',
];

export const INITIAL_CHECKLIST_IDS = ['c1', 'c2', 'c5'];

const INITIAL_UNLOCKED_ADVANCEMENTS = MINECRAFT_ADVANCEMENTS
  .filter((a) => a.isUnlockedDefault)
  .map((a) => a.id);

function readStorageJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorageJson<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private mode failures
  }
}

interface AdventureProgressContextValue {
  daytimeMode: boolean;
  setDaytimeMode: React.Dispatch<React.SetStateAction<boolean>>;
  toggleDayNight: () => void;
  backgroundClarity: 'crisp' | 'balanced';
  setBackgroundClarity: React.Dispatch<React.SetStateAction<'crisp' | 'balanced'>>;
  particlesEnabled: boolean;
  setParticlesEnabled: React.Dispatch<React.SetStateAction<boolean>>;
  visitedBiomeIds: string[];
  toggleBiomeVisited: (biomeId: string) => void;
  markAllBiomesVisited: (visited: boolean) => void;
  resetBiomesToDefault: () => void;
  unlockedAdvancementIds: string[];
  setUnlockedAdvancementIds: React.Dispatch<React.SetStateAction<string[]>>;
  checkedChecklistIds: string[];
  toggleChecklistItem: (itemId: string) => void;
  markAllChecklist: (checked: boolean) => void;
  resetChecklist: () => void;
}

const AdventureProgressContext = createContext<AdventureProgressContextValue | null>(null);

export const AdventureProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [daytimeMode, setDaytimeMode] = useState<boolean>(() =>
    readStorageJson<boolean>(STORAGE_KEYS.DAYTIME, true)
  );
  const [backgroundClarity, setBackgroundClarity] = useState<'crisp' | 'balanced'>(() =>
    readStorageJson<'crisp' | 'balanced'>(STORAGE_KEYS.CLARITY, 'crisp')
  );
  const [particlesEnabled, setParticlesEnabled] = useState<boolean>(() =>
    readStorageJson<boolean>(STORAGE_KEYS.PARTICLES, true)
  );
  const [visitedBiomeIds, setVisitedBiomeIds] = useState<string[]>(() =>
    readStorageJson<string[]>(STORAGE_KEYS.VISITED_BIOMES, INITIAL_VISITED_BIOME_IDS)
  );
  const [unlockedAdvancementIds, setUnlockedAdvancementIds] = useState<string[]>(() =>
    readStorageJson<string[]>(STORAGE_KEYS.UNLOCKED_ADVANCEMENTS, INITIAL_UNLOCKED_ADVANCEMENTS)
  );
  const [checkedChecklistIds, setCheckedChecklistIds] = useState<string[]>(() =>
    readStorageJson<string[]>(STORAGE_KEYS.EXPEDITION_CHECKLIST, INITIAL_CHECKLIST_IDS)
  );

  // Sync html dark class & persist preferences
  useEffect(() => {
    if (!daytimeMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    writeStorageJson(STORAGE_KEYS.DAYTIME, daytimeMode);
  }, [daytimeMode]);

  useEffect(() => {
    writeStorageJson(STORAGE_KEYS.CLARITY, backgroundClarity);
  }, [backgroundClarity]);

  useEffect(() => {
    writeStorageJson(STORAGE_KEYS.PARTICLES, particlesEnabled);
  }, [particlesEnabled]);

  useEffect(() => {
    writeStorageJson(STORAGE_KEYS.VISITED_BIOMES, visitedBiomeIds);

    // Cross-system sync: visiting all tracked biomes automatically unlocks "Adventuring Time"
    if (
      visitedBiomeIds.length >= BIOMES_DATA.length &&
      BIOMES_DATA.every((b) => visitedBiomeIds.includes(b.id))
    ) {
      setUnlockedAdvancementIds((prev) =>
        prev.includes('adventuring_time') ? prev : [...prev, 'adventuring_time']
      );
    }
  }, [visitedBiomeIds]);

  useEffect(() => {
    writeStorageJson(STORAGE_KEYS.UNLOCKED_ADVANCEMENTS, unlockedAdvancementIds);
  }, [unlockedAdvancementIds]);

  useEffect(() => {
    writeStorageJson(STORAGE_KEYS.EXPEDITION_CHECKLIST, checkedChecklistIds);
  }, [checkedChecklistIds]);

  const toggleDayNight = useCallback(() => {
    setDaytimeMode((prev) => !prev);
  }, []);

  const toggleBiomeVisited = useCallback((biomeId: string) => {
    setVisitedBiomeIds((prev) =>
      prev.includes(biomeId) ? prev.filter((id) => id !== biomeId) : [...prev, biomeId]
    );
  }, []);

  const markAllBiomesVisited = useCallback((visited: boolean) => {
    setVisitedBiomeIds(visited ? BIOMES_DATA.map((b) => b.id) : []);
  }, []);

  const resetBiomesToDefault = useCallback(() => {
    setVisitedBiomeIds(INITIAL_VISITED_BIOME_IDS);
  }, []);

  const toggleChecklistItem = useCallback((itemId: string) => {
    setCheckedChecklistIds((prev) =>
      prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]
    );
  }, []);

  const markAllChecklist = useCallback((checked: boolean) => {
    setCheckedChecklistIds(checked ? EXPEDITION_CHECKLIST.map((item) => item.id) : []);
  }, []);

  const resetChecklist = useCallback(() => {
    setCheckedChecklistIds(INITIAL_CHECKLIST_IDS);
  }, []);

  return (
    <AdventureProgressContext.Provider
      value={{
        daytimeMode,
        setDaytimeMode,
        toggleDayNight,
        backgroundClarity,
        setBackgroundClarity,
        particlesEnabled,
        setParticlesEnabled,
        visitedBiomeIds,
        toggleBiomeVisited,
        markAllBiomesVisited,
        resetBiomesToDefault,
        unlockedAdvancementIds,
        setUnlockedAdvancementIds,
        checkedChecklistIds,
        toggleChecklistItem,
        markAllChecklist,
        resetChecklist,
      }}
    >
      {children}
    </AdventureProgressContext.Provider>
  );
};

export function useAdventureProgress(): AdventureProgressContextValue {
  const ctx = useContext(AdventureProgressContext);
  if (!ctx) {
    throw new Error('useAdventureProgress must be used within AdventureProgressProvider');
  }
  return ctx;
}
