import React, { useEffect, useState } from 'react';
import { X, Shield, Heart, Volume2 } from 'lucide-react';
import { MobInfo } from '../data/minecraftMobsData';
import { MobPixelAvatar } from './MobPixelAvatar';
import { playMobSound, subscribeToMobSound } from '../utils/minecraftSoundEffects';
import { findRecipeForDropText } from '../utils/crossLinkHelpers';

interface MonsterDetailModalProps {
  mob: MobInfo | null;
  onClose: () => void;
  onOpenRecipe?: (recipeId: string) => void;
}

export const MonsterDetailModal: React.FC<MonsterDetailModalProps> = ({ mob, onClose, onOpenRecipe }) => {
  const [activeTab, setActiveTab] = useState<'weakness' | 'attack' | 'drops' | 'lore'>('weakness');
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!mob) return;
    setActiveTab('weakness');
    const unsub = subscribeToMobSound((activeId) => {
      setIsPlaying(activeId === mob.id);
    });
    return () => unsub();
  }, [mob]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (mob) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mob, onClose]);

  if (!mob) return null;

  const isFriendlyOrEntity =
    mob.category.includes('중립') ||
    mob.category.includes('우호') ||
    mob.category.includes('특수 엔티티');

  const dossierBadgeClass = mob.category.includes('특수 엔티티')
    ? 'bg-indigo-700 border-indigo-500'
    : mob.category.includes('우호')
    ? 'bg-emerald-700 border-emerald-500'
    : mob.category.includes('중립')
    ? 'bg-sky-700 border-sky-500'
    : 'bg-red-700 border-red-500';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/75 backdrop-soft-blur animate-in fade-in duration-200">
      
      {/* Backdrop */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Modal Container: Minecraft Bestiary Codex Window */}
      <div className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto bg-stone-100 dark:bg-stone-900 border-4 border-stone-500 dark:border-stone-700 rounded-sm mc-gui-window shadow-2xl text-stone-900 dark:text-stone-100 z-10 flex flex-col">
        
        {/* Header Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between p-4 border-b-2 border-stone-300 dark:border-stone-700 bg-stone-200/95 dark:bg-stone-950/95 backdrop-soft-blur">
          <div className="flex items-center gap-2.5">
            <span className={`text-xs font-minecraft font-bold px-2 py-0.5 rounded-xs text-white uppercase border ${dossierBadgeClass}`}>
              ◆ MOB & ENTITY DOSSIER
            </span>
            <span className="text-xs text-stone-500 dark:text-stone-400 font-minecraft hidden sm:inline">
              마인크래프트 전 몹 & 엔티티 백과사전
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xs text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white bg-stone-300 dark:bg-stone-800 border border-stone-400 dark:border-stone-600 mc-btn transition-transform cursor-pointer font-minecraft"
            aria-label="닫기"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Mob Hero Profile Header */}
        <div className="p-5 sm:p-6 bg-stone-950 text-white border-b-2 border-stone-800 mc-slot flex flex-col sm:flex-row items-center sm:items-start gap-5">
          <div className="shrink-0 p-1.5 bg-stone-900 border-2 border-stone-700 rounded-xs mc-slot">
            <MobPixelAvatar type={mob.pixelArtType} size="xl" />
          </div>

          <div className="flex-1 text-center sm:text-left min-w-0">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-1.5">
              <span className={`text-[10px] font-minecraft font-bold px-2 py-0.5 rounded-xs ${
                mob.category.includes('보스')
                  ? 'bg-purple-900 text-purple-300 border border-purple-500'
                  : mob.category.includes('엘리트')
                  ? 'bg-red-900 text-red-300 border border-red-500'
                  : mob.category.includes('중립')
                  ? 'bg-sky-900 text-sky-200 border border-sky-500'
                  : mob.category.includes('우호')
                  ? 'bg-emerald-900 text-emerald-200 border border-emerald-500'
                  : mob.category.includes('특수 엔티티')
                  ? 'bg-indigo-900 text-indigo-200 border border-indigo-400'
                  : 'bg-stone-800 text-stone-300 border border-stone-700'
              }`}>
                {mob.category}
              </span>
              <span className="text-xs text-emerald-400 font-minecraft">
                [{mob.dimensionName}]
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold font-minecraft text-yellow-300 mb-0.5">
              {mob.name}
            </h2>
            <span className="text-xs text-stone-400 font-minecraft block mb-3">
              {mob.englishName} · 서식지: {mob.habitat}
            </span>

            {/* Health Bar (Minecraft Hearts) */}
            <div className="p-2 rounded-xs bg-stone-900/90 border border-stone-800 mc-slot inline-flex flex-wrap items-center gap-3 text-xs font-minecraft">
              <div className="flex items-center gap-1.5">
                <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
                <span className="text-stone-300">체력:</span>
                <strong className="text-red-400 font-bold">{mob.health} HP</strong>
                <span className="text-stone-500 text-[10px]">(하트 {mob.heartCount}개)</span>
              </div>
              <span className="text-stone-600">|</span>
              <div className="flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-sky-400" />
                <span className="text-stone-300">방어력:</span>
                <strong className="text-sky-300">{mob.armorPoints} 포인트</strong>
              </div>
            </div>

            {/* Mob Sound Button */}
            <div className="mt-3">
              <button
                type="button"
                onClick={() => playMobSound(mob.id)}
                className={`py-1.5 px-3 rounded-xs flex items-center gap-2 text-xs font-minecraft font-bold transition-all mc-btn cursor-pointer ${
                  isPlaying
                    ? 'bg-amber-600 text-white border border-amber-300 ring-2 ring-amber-400 shadow-md scale-[1.02]'
                    : 'bg-stone-800 hover:bg-amber-950 text-amber-300 border border-amber-500/60 hover:border-amber-400'
                }`}
              >
                <Volume2 className={`w-4 h-4 ${isPlaying ? 'animate-bounce text-yellow-200' : 'text-amber-400'}`} />
                <span>
                  {isPlaying ? '🔊 사운드 재생 중...' : `▶ ${mob.soundLabel || '고유 사운드'} 듣기`}
                </span>
                {mob.soundQuote && (
                  <span className="text-[10px] text-amber-200/80 font-normal ml-1">
                    "{mob.soundQuote}"
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-stone-300 dark:border-stone-800 bg-stone-200/90 dark:bg-stone-950/80 px-4 pt-2 gap-1.5 overflow-x-auto scrollbar-thin">
          <button
            onClick={() => setActiveTab('weakness')}
            className={`px-4 py-2 text-xs font-minecraft font-bold rounded-t-xs transition-colors cursor-pointer border-t-2 border-x-2 whitespace-nowrap ${
              activeTab === 'weakness'
                ? 'bg-stone-100 dark:bg-stone-900 border-amber-500 text-amber-700 dark:text-amber-400'
                : 'border-transparent text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white'
            }`}
          >
            {isFriendlyOrEntity ? '💡 활용 & 관리 전략' : '🎯 치명적 약점 & 카운터'}
          </button>
          <button
            onClick={() => setActiveTab('attack')}
            className={`px-4 py-2 text-xs font-minecraft font-bold rounded-t-xs transition-colors cursor-pointer border-t-2 border-x-2 whitespace-nowrap ${
              activeTab === 'attack'
                ? 'bg-stone-100 dark:bg-stone-900 border-red-500 text-red-700 dark:text-red-400'
                : 'border-transparent text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white'
            }`}
          >
            ⚔ 패턴 & 상호작용 ({mob.attackPatterns.length})
          </button>
          <button
            onClick={() => setActiveTab('drops')}
            className={`px-4 py-2 text-xs font-minecraft font-bold rounded-t-xs transition-colors cursor-pointer border-t-2 border-x-2 whitespace-nowrap ${
              activeTab === 'drops'
                ? 'bg-stone-100 dark:bg-stone-900 border-emerald-500 text-emerald-700 dark:text-emerald-400'
                : 'border-transparent text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white'
            }`}
          >
            📦 드롭 & 보상 ({mob.drops.length})
          </button>
          <button
            onClick={() => setActiveTab('lore')}
            className={`px-4 py-2 text-xs font-minecraft font-bold rounded-t-xs transition-colors cursor-pointer border-t-2 border-x-2 whitespace-nowrap ${
              activeTab === 'lore'
                ? 'bg-stone-100 dark:bg-stone-900 border-purple-500 text-purple-700 dark:text-purple-400'
                : 'border-transparent text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white'
            }`}
          >
            📜 생태 & 배경 설정
          </button>
        </div>

        {/* Modal Tab Content */}
        <div className="p-5 sm:p-6 space-y-4">
          
          {/* TAB 1: WEAKNESSES & COUNTERS */}
          {activeTab === 'weakness' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xs bg-amber-50/90 dark:bg-amber-950/30 border-2 border-amber-300 dark:border-amber-700/60 mc-slot">
                <span className="text-xs font-bold font-minecraft text-amber-800 dark:text-amber-400 block mb-1">
                  💡 [베테랑 모험가 전술 지침]
                </span>
                <p className="text-xs sm:text-sm text-stone-800 dark:text-stone-200 leading-relaxed font-normal">
                  {mob.tacticalStrategy}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold font-minecraft text-stone-900 dark:text-white mb-2 flex items-center gap-1.5">
                  <span className="text-amber-500">{isFriendlyOrEntity ? '💡' : '🎯'}</span>
                  <span>{isFriendlyOrEntity ? '핵심 상호작용 및 유의사항 목록' : '핵심 약점 및 공략 포인트 목록'}</span>
                </h4>
                <div className="space-y-2">
                  {mob.weaknesses.map((weakness, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xs bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-800 mc-slot flex items-start gap-2.5 text-xs"
                    >
                      <span className="w-4 h-4 rounded-xs bg-emerald-600 text-stone-950 font-minecraft font-bold flex items-center justify-center shrink-0 mt-0.5 text-[10px]">
                        ✓
                      </span>
                      <p className="text-stone-700 dark:text-stone-300 leading-relaxed">
                        {weakness}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: ATTACK PATTERNS */}
          {activeTab === 'attack' && (
            <div className="space-y-3">
              <span className="text-xs font-minecraft text-stone-500 dark:text-stone-400 block">
                {isFriendlyOrEntity ? '이 몹 또는 엔티티의 핵심 상호작용 기술과 메커니즘입니다.' : '전투 시 몬스터가 구사하는 주요 공격 기술과 대처법입니다.'}
              </span>
              {mob.attackPatterns.map((atk, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xs bg-stone-50 dark:bg-stone-950 border-2 border-stone-300 dark:border-stone-800 mc-slot space-y-1.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] font-minecraft px-1.5 py-0.5 rounded-xs font-bold ${
                        atk.type === '근접'
                          ? 'bg-red-100 dark:bg-red-950 text-red-800 dark:text-red-300'
                          : atk.type === '원거리'
                          ? 'bg-sky-100 dark:bg-sky-950 text-sky-800 dark:text-sky-300'
                          : atk.type === '소환'
                          ? 'bg-purple-100 dark:bg-purple-950 text-purple-800 dark:text-purple-300'
                          : atk.type === '상호작용'
                          ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                          : atk.type === '폭발'
                          ? 'bg-orange-100 dark:bg-orange-950 text-orange-800 dark:text-orange-300'
                          : 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300'
                      }`}>
                        [{atk.type}]
                      </span>
                      <h4 className="text-sm font-bold font-minecraft text-stone-900 dark:text-white">
                        {atk.name}
                      </h4>
                    </div>
                    <span className={`text-xs font-minecraft font-bold ${
                      atk.type === '상호작용'
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-red-600 dark:text-red-400'
                    }`}>
                      {atk.type === '상호작용' ? '특성:' : '피해량:'} {atk.damage}
                    </span>
                  </div>

                  <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed font-normal pt-1">
                    {atk.description}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* TAB 3: DROPS & LOOT TABLE */}
          {activeTab === 'drops' && (
            <div className="space-y-3">
              <span className="text-xs font-minecraft text-stone-500 dark:text-stone-400 block">
                이 몬스터를 격파했을 때 획득할 수 있는 고유 전리품 목록입니다.
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {mob.drops.map((drop, idx) => {
                  const matchedRecipe = onOpenRecipe
                    ? findRecipeForDropText(`${drop.name} ${drop.usage}`)
                    : null;

                  return (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xs bg-stone-50 dark:bg-stone-950 border-2 border-stone-300 dark:border-stone-800 mc-slot flex items-start gap-3"
                    >
                      <div className="w-10 h-10 rounded-xs bg-stone-200 dark:bg-stone-900 border border-stone-400 dark:border-stone-700 mc-slot flex items-center justify-center text-xl shrink-0">
                        {drop.icon}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-1 mb-0.5">
                          <h4 className="text-xs font-bold font-minecraft text-stone-900 dark:text-white truncate">
                            {drop.name}
                          </h4>
                          <span className="text-[10px] font-minecraft font-bold text-emerald-600 dark:text-emerald-400 shrink-0">
                            {drop.chance}
                          </span>
                        </div>
                        <p className="text-[11px] text-stone-600 dark:text-stone-400 leading-snug">
                          {drop.usage}
                        </p>
                        {matchedRecipe && onOpenRecipe && (
                          <button
                            type="button"
                            onClick={() => {
                              onClose();
                              onOpenRecipe(matchedRecipe.id);
                            }}
                            className="mt-2 px-2 py-0.5 rounded-xs bg-amber-500/15 hover:bg-amber-500 text-amber-800 dark:text-amber-300 hover:text-stone-950 border border-amber-500/50 text-[10px] font-minecraft font-bold cursor-pointer transition-colors"
                          >
                            ⚒ [{matchedRecipe.name} 조합법 보기]
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 4: LORE & HABITAT */}
          {activeTab === 'lore' && (
            <div className="space-y-4 text-xs">
              <div className="p-4 rounded-xs bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-800 mc-slot">
                <span className="text-purple-700 dark:text-purple-400 font-bold font-minecraft block mb-1">
                  📖 생태적 배경 & 설정 (Lore)
                </span>
                <p className="text-stone-700 dark:text-stone-300 leading-relaxed font-normal">
                  {mob.lore}
                </p>
              </div>

              <div className="p-4 rounded-xs bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-800 mc-slot">
                <span className="text-emerald-700 dark:text-emerald-400 font-bold font-minecraft block mb-1">
                  🗺 자연 스폰 조건 및 출몰 지역
                </span>
                <p className="text-stone-700 dark:text-stone-300 leading-relaxed font-normal">
                  {mob.summary}
                </p>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t-2 border-stone-300 dark:border-stone-800 bg-stone-200 dark:bg-stone-950 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xs bg-stone-300 dark:bg-stone-800 hover:bg-stone-400 dark:hover:bg-stone-700 text-stone-900 dark:text-stone-100 text-xs font-bold transition-transform cursor-pointer border border-stone-400 dark:border-stone-600 mc-btn font-minecraft"
          >
            [ 도감 닫기 (ESC) ]
          </button>
        </div>

      </div>
    </div>
  );
};
