import React, { useState } from 'react';
import { MINECRAFT_ADVANCEMENTS, Advancement, AdvancementType } from '../data/advancementsData';
import { getSharedAudioContext } from '../utils/minecraftSoundEffects';
import { useAdventureProgress } from '../context/AdventureProgressContext';
import { Volume2, VolumeX } from 'lucide-react';

// Web Audio API chime synthesis reusing the shared AudioContext singleton
const playMinecraftChime = (type: AdvancementType) => {
  try {
    const ctx = getSharedAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes = type === 'challenge' 
      ? [523.25, 659.25, 783.99, 1046.50] // C5, E5, G5, C6 triumphant fanfare
      : [440.0, 554.37, 659.25]; // A4, C#5, E5 pleasant chime

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);

      gain.gain.setValueAtTime(0, now + idx * 0.08);
      gain.gain.linearRampToValueAtTime(0.2, now + idx * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.35);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.4);
    });
  } catch {
    // Audio context may be restricted before user gesture
  }
};

export const AdvancementTracker: React.FC = () => {
  const { unlockedAdvancementIds: unlockedIds, setUnlockedAdvancementIds: setUnlockedIds } = useAdventureProgress();
  const [activeTab, setActiveTab] = useState<'all' | 'overworld' | 'nether' | 'the_end' | 'trials'>('all');
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Active toast state for reward animation
  const [activeToast, setActiveToast] = useState<{
    advancement: Advancement;
    timestamp: number;
  } | null>(null);

  // Particle burst effect state (stores coordinates or triggers)
  const [burstKey, setBurstKey] = useState<number>(0);
  const [burstTargetId, setBurstTargetId] = useState<string | null>(null);

  const toggleAdvancement = (advancement: Advancement) => {
    const isCurrentlyUnlocked = unlockedIds.includes(advancement.id);

    if (!isCurrentlyUnlocked) {
      // Unlocking newly
      setUnlockedIds(prev => [...prev, advancement.id]);
      setActiveToast({ advancement, timestamp: Date.now() });
      setBurstTargetId(advancement.id);
      setBurstKey(prev => prev + 1);

      if (soundEnabled) {
        playMinecraftChime(advancement.type);
      }

      // Auto dismiss toast after 4.5 seconds
      setTimeout(() => {
        setActiveToast(curr => (curr?.advancement.id === advancement.id ? null : curr));
      }, 4500);
    } else {
      // Re-locking
      setUnlockedIds(prev => prev.filter(id => id !== advancement.id));
      if (activeToast?.advancement.id === advancement.id) {
        setActiveToast(null);
      }
    }
  };

  const resetAllAdvancements = () => {
    setUnlockedIds([]);
    setActiveToast(null);
  };

  const unlockAllAdvancements = () => {
    setUnlockedIds(MINECRAFT_ADVANCEMENTS.map(a => a.id));
    const challenge = MINECRAFT_ADVANCEMENTS.find(a => a.id === 'sky_is_the_limit') || MINECRAFT_ADVANCEMENTS[0];
    setActiveToast({ advancement: challenge, timestamp: Date.now() });
    if (soundEnabled) playMinecraftChime('challenge');
  };

  // Filtered advancements
  const filteredAdvancements = MINECRAFT_ADVANCEMENTS.filter(a =>
    activeTab === 'all' ? true : a.dimension === activeTab
  );

  // Calculate total XP and level
  const totalEarnedXp = MINECRAFT_ADVANCEMENTS
    .filter(a => unlockedIds.includes(a.id))
    .reduce((sum, a) => sum + a.rewardXp, 0);

  const totalPossibleXp = MINECRAFT_ADVANCEMENTS.reduce((sum, a) => sum + a.rewardXp, 0);
  const completionPercentage = Math.round((unlockedIds.length / MINECRAFT_ADVANCEMENTS.length) * 100);
  const playerLevel = Math.floor(totalEarnedXp / 150);

  const getFrameStyle = (type: AdvancementType, isUnlocked: boolean) => {
    switch (type) {
      case 'challenge':
        return isUnlocked
          ? 'border-2 border-purple-500 bg-purple-950/40 shadow-[0_0_12px_rgba(168,85,247,0.5)]'
          : 'border-2 border-purple-900/60 bg-stone-900/50 opacity-70';
      case 'goal':
        return isUnlocked
          ? 'border-2 border-yellow-400 bg-yellow-950/30 rounded-md shadow-[0_0_8px_rgba(250,204,21,0.4)]'
          : 'border-2 border-stone-600 bg-stone-900/50 rounded-md opacity-70';
      default: // task
        return isUnlocked
          ? 'border-2 border-emerald-500 bg-emerald-950/20 shadow-xs'
          : 'border-2 border-stone-700 bg-stone-900/50 opacity-70';
    }
  };

  return (
    <div className="relative mt-8 pt-6 border-t-2 border-stone-300 dark:border-stone-800">
      
      {/* ======================================================== */}
      {/* MINECRAFT IN-GAME ADVANCEMENT TOAST POP-UP (REWARD EFFECT) */}
      {/* ======================================================== */}
      {activeToast && (
        <aside
          role="status"
          aria-live="polite"
          className="fixed top-20 right-4 sm:right-8 z-50 animate-in slide-in-from-top-6 duration-300 select-none pointer-events-auto"
        >
          <div className="flex items-center gap-3.5 p-3.5 px-4 rounded-xs bg-stone-950 border-3 border-stone-600 mc-advancement shadow-2xl max-w-sm ring-2 ring-yellow-400/80">
            {/* Left: Glowing Icon Slot */}
            <div className="w-11 h-11 rounded-xs bg-stone-900 border-2 border-stone-500 mc-slot flex items-center justify-center text-2xl shrink-0 shadow-inner">
              {activeToast.advancement.icon}
            </div>

            {/* Right: Advancement Title & XP Reward */}
            <div className="min-w-0 pr-2">
              <span className="text-[11px] font-minecraft font-bold text-yellow-300 block tracking-tight">
                {activeToast.advancement.type === 'challenge'
                  ? '★ 도전 과제 달성!'
                  : activeToast.advancement.type === 'goal'
                  ? '◆ 목표 과제 달성!'
                  : '✔ 발전 과제 달성!'}
              </span>
              <h4 className="text-sm font-bold font-minecraft text-white truncate drop-shadow-xs">
                {activeToast.advancement.name}
              </h4>
              <div className="flex items-center gap-2 mt-0.5 text-[11px] font-minecraft">
                <span className="text-emerald-400 font-bold">
                  +{activeToast.advancement.rewardXp} EXP
                </span>
                {activeToast.advancement.rewardTitle && (
                  <span className="text-purple-300 font-semibold truncate">
                    [{activeToast.advancement.rewardTitle}]
                  </span>
                )}
              </div>
            </div>

            {/* Close toast button */}
            <button
              onClick={() => setActiveToast(null)}
              className="text-stone-400 hover:text-white p-1 ml-auto text-xs font-minecraft cursor-pointer"
              aria-label="알림 닫기"
            >
              ✕
            </button>
          </div>
        </aside>
      )}

      {/* Advancement Tree Header & Progress Tracker */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold text-yellow-600 dark:text-yellow-400 font-minecraft">
              ◆ IN-GAME ADVANCEMENT CHECKLIST
            </span>
            <span className="text-[10px] font-minecraft px-1.5 py-0.5 rounded-xs bg-purple-900/60 text-purple-300 border border-purple-700">
              보상 애니메이션 탑재
            </span>
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-stone-900 dark:text-white font-minecraft">
            모험가 발전 과제 & 도전 과제 달성 트리
          </h3>
          <p className="text-xs text-stone-600 dark:text-stone-400 mt-1 font-normal">
            과제를 클릭하여 달성하면 마인크래프트 특유의 팝업 토스트와 경험치 팡파레 효과가 재생됩니다.
          </p>
        </div>

        {/* Level & XP HUD Counter */}
        <div className="flex items-center gap-3 bg-stone-950 p-2.5 px-3.5 rounded-sm border-2 border-stone-700 mc-slot shrink-0">
          <div className="text-center pr-2 border-r border-stone-800">
            <span className="text-[9px] font-minecraft text-stone-400 block uppercase">레벨</span>
            <span className="text-base font-bold font-minecraft text-emerald-400 drop-shadow-[0_0_6px_rgba(52,211,153,0.8)]">
              Lv. {playerLevel}
            </span>
          </div>

          <div className="w-32 sm:w-40">
            <div className="flex items-center justify-between text-[10px] font-minecraft text-stone-300 mb-1">
              <span>EXP</span>
              <span className="text-emerald-400 font-bold">
                {totalEarnedXp} / {totalPossibleXp}
              </span>
            </div>
            <div className="w-full h-2 mc-xp-container rounded-xs overflow-hidden">
              <div
                className="h-full mc-xp-fill transition-all duration-500"
                style={{ width: `${completionPercentage}%` }}
              />
            </div>
          </div>

          <div className="text-center pl-2 border-l border-stone-800">
            <span className="text-[9px] font-minecraft text-stone-400 block">달성률</span>
            <span className="text-xs font-bold font-minecraft text-yellow-300">
              {completionPercentage}%
            </span>
          </div>
        </div>
      </div>

      {/* Tabs & Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 p-2 rounded-sm bg-stone-200/90 dark:bg-stone-900/90 border-2 border-stone-400 dark:border-stone-700 mc-slot">
        
        {/* Dimension Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-3 py-1.5 text-xs font-minecraft font-bold rounded-xs transition-transform cursor-pointer mc-btn ${
              activeTab === 'all'
                ? 'bg-yellow-600 text-stone-950 border border-yellow-400 shadow-xs'
                : 'bg-stone-300 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-400 dark:hover:bg-stone-700'
            }`}
          >
            전체 과제 ({MINECRAFT_ADVANCEMENTS.length})
          </button>
          <button
            onClick={() => setActiveTab('overworld')}
            className={`px-3 py-1.5 text-xs font-minecraft font-bold rounded-xs transition-transform cursor-pointer mc-btn ${
              activeTab === 'overworld'
                ? 'bg-emerald-600 text-white border border-emerald-400 shadow-xs'
                : 'bg-stone-300 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-400 dark:hover:bg-stone-700'
            }`}
          >
            오버월드
          </button>
          <button
            onClick={() => setActiveTab('nether')}
            className={`px-3 py-1.5 text-xs font-minecraft font-bold rounded-xs transition-transform cursor-pointer mc-btn ${
              activeTab === 'nether'
                ? 'bg-amber-600 text-white border border-amber-400 shadow-xs'
                : 'bg-stone-300 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-400 dark:hover:bg-stone-700'
            }`}
          >
            네더
          </button>
          <button
            onClick={() => setActiveTab('the_end')}
            className={`px-3 py-1.5 text-xs font-minecraft font-bold rounded-xs transition-transform cursor-pointer mc-btn ${
              activeTab === 'the_end'
                ? 'bg-purple-600 text-white border border-purple-400 shadow-xs'
                : 'bg-stone-300 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-400 dark:hover:bg-stone-700'
            }`}
          >
            디 엔드
          </button>
          <button
            onClick={() => setActiveTab('trials')}
            className={`px-3 py-1.5 text-xs font-minecraft font-bold rounded-xs transition-transform cursor-pointer mc-btn ${
              activeTab === 'trials'
                ? 'bg-sky-600 text-white border border-sky-400 shadow-xs'
                : 'bg-stone-300 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-400 dark:hover:bg-stone-700'
            }`}
          >
            최신 드롭 & 심연
          </button>
        </div>

        {/* Sound Toggle & Reset */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setSoundEnabled(prev => !prev)}
            title={soundEnabled ? '효과음 끄기' : '효과음 켜기'}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-xs bg-stone-300 dark:bg-stone-800 text-stone-700 dark:text-stone-300 text-xs font-minecraft border border-stone-400 dark:border-stone-600 mc-btn cursor-pointer"
          >
            {soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-emerald-500" /> : <VolumeX className="w-3.5 h-3.5 text-stone-500" />}
            <span className="hidden sm:inline">{soundEnabled ? '사운드 ON' : '사운드 OFF'}</span>
          </button>

          <button
            onClick={resetAllAdvancements}
            title="모든 과제 초기화"
            className="px-2.5 py-1.5 rounded-xs bg-stone-300 dark:bg-stone-800 text-stone-700 dark:text-stone-300 text-xs font-minecraft border border-stone-400 dark:border-stone-600 mc-btn cursor-pointer"
          >
            초기화
          </button>

          <button
            onClick={unlockAllAdvancements}
            title="모든 과제 잠금 해제"
            className="px-2.5 py-1.5 rounded-xs bg-yellow-500 hover:bg-yellow-400 text-stone-950 font-bold text-xs font-minecraft border border-yellow-300 mc-btn cursor-pointer"
          >
            전체 달성
          </button>
        </div>

      </div>

      {/* Advancement Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {filteredAdvancements.map((adv) => {
          const isUnlocked = unlockedIds.includes(adv.id);
          const isBurstTarget = burstTargetId === adv.id;

          return (
            <div
              key={adv.id}
              role="button"
              tabIndex={0}
              aria-pressed={isUnlocked}
              onClick={() => toggleAdvancement(adv)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggleAdvancement(adv);
                }
              }}
              className={`relative p-3.5 rounded-xs transition-all cursor-pointer flex flex-col justify-between mc-slot focus:outline-none focus:ring-2 focus:ring-yellow-400 ${getFrameStyle(
                adv.type,
                isUnlocked
              )} ${isUnlocked ? 'hover:scale-[1.02]' : 'hover:opacity-100 hover:border-stone-500'}`}
            >
              {/* Particle Burst Orbs when this card is unlocked */}
              {isBurstTarget && isUnlocked && (
                <div key={burstKey} className="absolute inset-0 pointer-events-none overflow-hidden z-20">
                  <div className="absolute top-1/2 left-1/4 w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399] animate-ping" />
                  <div className="absolute top-1/3 right-1/4 w-2 h-2 rounded-full bg-yellow-300 shadow-[0_0_8px_#fde047] animate-ping" style={{ animationDelay: '100ms' }} />
                  <div className="absolute bottom-1/4 left-1/2 w-1.5 h-1.5 rounded-full bg-purple-400 shadow-[0_0_8px_#c084fc] animate-ping" style={{ animationDelay: '200ms' }} />
                </div>
              )}

              <div>
                {/* Header: Icon + Category Badge + Checkbox */}
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2.5">
                    <div className={`w-9 h-9 rounded-xs flex items-center justify-center text-lg mc-slot shrink-0 ${
                      isUnlocked 
                        ? 'bg-stone-900 border border-stone-600' 
                        : 'bg-stone-950/70 border border-stone-800'
                    }`}>
                      {adv.icon}
                    </div>

                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className={`text-[9px] font-minecraft font-bold uppercase px-1 rounded-xs ${
                          adv.type === 'challenge'
                            ? 'bg-purple-900 text-purple-300 border border-purple-600'
                            : adv.type === 'goal'
                            ? 'bg-yellow-900 text-yellow-300 border border-yellow-600'
                            : 'bg-stone-800 text-stone-300'
                        }`}>
                          {adv.type === 'challenge' ? '★ 도전' : adv.type === 'goal' ? '◆ 목표' : '✔ 일반'}
                        </span>
                        <span className="text-[10px] text-stone-500 font-minecraft">
                          {adv.dimension === 'overworld' ? '지상' : adv.dimension === 'nether' ? '네더' : adv.dimension === 'the_end' ? '엔드' : '1.21'}
                        </span>
                      </div>
                      <h4 className={`text-xs sm:text-sm font-bold font-minecraft leading-snug ${
                        isUnlocked ? 'text-white' : 'text-stone-400'
                      }`}>
                        {adv.name}
                      </h4>
                    </div>
                  </div>

                  {/* Interactive Status Indicator */}
                  <div className={`w-6 h-6 rounded-xs flex items-center justify-center text-xs font-minecraft font-bold shrink-0 transition-transform ${
                    isUnlocked
                      ? 'bg-emerald-500 text-stone-950 border border-emerald-300 shadow-xs'
                      : 'bg-stone-800/80 text-stone-500 border border-stone-700'
                  }`}>
                    {isUnlocked ? '✓' : ''}
                  </div>
                </div>

                <p className={`text-[11px] leading-relaxed mb-3 font-normal ${
                  isUnlocked ? 'text-stone-300' : 'text-stone-500'
                }`}>
                  {adv.description}
                </p>
              </div>

              {/* Reward info line */}
              <div className="pt-2 border-t border-stone-800/80 flex items-center justify-between text-[10px] font-minecraft">
                <div className="flex items-center gap-1.5">
                  <span className="text-emerald-400 font-bold">+{adv.rewardXp} EXP</span>
                  {adv.rewardTitle && (
                    <span className="text-purple-300 font-semibold truncate max-w-[120px]">
                      칭호: {adv.rewardTitle}
                    </span>
                  )}
                </div>

                <span className={`font-semibold ${isUnlocked ? 'text-emerald-400' : 'text-stone-500'}`}>
                  {isUnlocked ? '[달성 완료]' : '[미달성 - 클릭]'}
                </span>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
