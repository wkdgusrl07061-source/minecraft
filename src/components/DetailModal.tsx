import React, { useEffect } from 'react';
import { X, Check } from 'lucide-react';
import { BiomeInfo, StructureInfo, AdventureItem } from '../data/minecraftAdventureData';
import { MobInfo } from '../data/minecraftMobsData';
import { CRAFTING_RECIPES } from '../data/minecraftRecipesData';
import { renderPixelArtByType } from './CraftingGridPixel';
import { findMobByLabel } from '../utils/crossLinkHelpers';
import { useAdventureProgress } from '../context/AdventureProgressContext';

type ModalData = 
  | { type: 'biome'; data: BiomeInfo }
  | { type: 'structure'; data: StructureInfo }
  | { type: 'item'; data: AdventureItem };

interface DetailModalProps {
  modalData: ModalData | null;
  onClose: () => void;
  onOpenRecipe?: (recipeId: string) => void;
  onSelectMob?: (mob: MobInfo) => void;
}

export const DetailModal: React.FC<DetailModalProps> = ({ modalData, onClose, onOpenRecipe, onSelectMob }) => {
  const { visitedBiomeIds, toggleBiomeVisited } = useAdventureProgress();
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (modalData) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [modalData, onClose]);

  if (!modalData) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-soft-blur animate-in fade-in duration-200">
      
      {/* Backdrop */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Modal Card: Minecraft GUI Window style */}
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-stone-100 dark:bg-stone-900 border-4 border-stone-400 dark:border-stone-700 rounded-sm mc-gui-window shadow-2xl text-stone-900 dark:text-stone-100 z-10 flex flex-col">
        
        {/* Header Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between p-4 border-b-2 border-stone-300 dark:border-stone-700 bg-stone-200/95 dark:bg-stone-950/95 backdrop-soft-blur">
          <div className="flex items-center gap-2">
            <span className="text-xs font-minecraft font-bold px-2 py-0.5 rounded-sm bg-emerald-600 text-stone-950 border border-emerald-400 uppercase">
              {modalData.type === 'biome' ? '◆ BIOME DOSSIER' : modalData.type === 'structure' ? '◆ DUNGEON INTEL' : '◆ ARTIFACT SPEC'}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1 rounded-sm text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white bg-stone-300 dark:bg-stone-800 border border-stone-400 dark:border-stone-600 mc-btn transition-transform cursor-pointer font-minecraft"
            aria-label="닫기"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content based on type */}
        <div className="p-6 space-y-5">
          
          {/* BIOME MODAL */}
          {modalData.type === 'biome' && (
            <>
              {modalData.data.image && (
                <div className="relative aspect-[16/9] w-full rounded-sm overflow-hidden border-2 border-stone-400 dark:border-stone-700">
                  <img
                    src={modalData.data.image}
                    alt={modalData.data.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4">
                    <span className="text-xs font-minecraft text-emerald-400 block mb-0.5">
                      [{modalData.data.dimension === 'overworld' ? '오버월드' : modalData.data.dimension === 'nether' ? '네더' : '엔드'}]
                    </span>
                    <h2 className="text-xl font-bold text-white font-minecraft">{modalData.data.name}</h2>
                  </div>
                </div>
              )}

              {!modalData.data.image && (
                <div>
                  <h2 className="text-2xl font-bold text-stone-900 dark:text-white font-minecraft">{modalData.data.name}</h2>
                  <span className="text-xs text-stone-500 dark:text-stone-400 font-minecraft">{modalData.data.englishName}</span>
                </div>
              )}

              <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed font-normal">
                {modalData.data.description}
              </p>

              <div className="p-4 rounded-sm bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-800 mc-slot">
                <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 block mb-1 font-minecraft">
                  ✦ 탐험 가치 & 특색 (Adventure Appeal)
                </span>
                <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-200">{modalData.data.adventureAppeal}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-4 rounded-sm bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-800 mc-slot">
                  <span className="text-amber-700 dark:text-amber-400 font-bold block mb-2 font-minecraft">
                    ⚠ 핵심 위협 및 몬스터
                  </span>
                  <ul className="space-y-1.5 text-stone-700 dark:text-stone-300">
                    {modalData.data.keyHazards.map((h, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-amber-500 font-minecraft">▪</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-sm bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-800 mc-slot">
                  <span className="text-sky-700 dark:text-sky-400 font-bold block mb-2 font-minecraft">
                    ⛏ 주요 자원 & 유적
                  </span>
                  <ul className="space-y-1.5 text-stone-700 dark:text-stone-300">
                    {modalData.data.keyResources.map((r, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-sky-500 font-minecraft">▪</span>
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Signature Mobs Cross-Link */}
              {modalData.data.signatureMobs.length > 0 && (
                <div className="p-4 rounded-sm bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-800 mc-slot">
                  <span className="text-red-700 dark:text-red-400 font-bold block mb-2 font-minecraft text-xs">
                    🐾 서식 몹 & 엔티티 (클릭 시 백과 이동)
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {modalData.data.signatureMobs.map((mobLabel) => {
                      const linked = onSelectMob ? findMobByLabel(mobLabel) : null;
                      if (linked && onSelectMob) {
                        return (
                          <button
                            key={mobLabel}
                            type="button"
                            onClick={() => {
                              onClose();
                              onSelectMob(linked);
                            }}
                            className="px-2.5 py-1 rounded-xs bg-emerald-500/15 hover:bg-emerald-500 text-emerald-800 dark:text-emerald-300 hover:text-stone-950 border border-emerald-500/50 text-xs font-minecraft font-bold cursor-pointer transition-colors"
                          >
                            {mobLabel} ↗
                          </button>
                        );
                      }
                      return (
                        <span
                          key={mobLabel}
                          className="px-2.5 py-1 rounded-xs bg-stone-200/80 dark:bg-stone-900 border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 text-xs font-minecraft"
                        >
                          {mobLabel}
                        </span>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="p-4 rounded-sm bg-amber-50 dark:bg-amber-950/30 border border-amber-300 dark:border-amber-800/40 text-xs sm:text-sm mc-slot">
                <strong className="text-amber-800 dark:text-amber-400 block mb-1 font-minecraft">
                  📜 모험가 실전 생존 팁
                </strong>
                <p className="text-stone-800 dark:text-stone-300 leading-relaxed">{modalData.data.survivalTip}</p>
              </div>
            </>
          )}

          {/* STRUCTURE MODAL */}
          {modalData.type === 'structure' && (
            <>
              {modalData.data.image && (
                <div className="relative aspect-[16/9] w-full rounded-sm overflow-hidden border-2 border-stone-400 dark:border-stone-700">
                  <img
                    src={modalData.data.image}
                    alt={modalData.data.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4">
                    <span className="text-xs font-minecraft text-amber-400 block mb-0.5">
                      위험 등급: {modalData.data.dangerRating}
                    </span>
                    <h2 className="text-xl font-bold text-white font-minecraft">{modalData.data.name}</h2>
                  </div>
                </div>
              )}

              {!modalData.data.image && (
                <div>
                  <h2 className="text-2xl font-bold text-stone-900 dark:text-white font-minecraft">{modalData.data.name}</h2>
                  <span className="text-xs text-stone-500 dark:text-stone-400 font-minecraft">{modalData.data.englishName} · {modalData.data.addedVersion}</span>
                </div>
              )}

              <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed font-normal">
                {modalData.data.description}
              </p>

              <div className="p-4 rounded-sm bg-red-50 dark:bg-red-950/30 border border-red-300 dark:border-red-800/40 text-xs sm:text-sm mc-slot">
                <span className="text-red-700 dark:text-red-400 font-bold block mb-1 font-minecraft">
                  💀 보스 및 주요 위협 (Main Threat)
                </span>
                <p className="text-stone-800 dark:text-stone-200">{modalData.data.bossOrMainThreat}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-4 rounded-sm bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-800 mc-slot">
                  <span className="text-emerald-700 dark:text-emerald-400 font-bold block mb-2 font-minecraft">
                    🏆 전용 전리품 (Loot Table)
                  </span>
                  <ul className="space-y-1.5 text-stone-700 dark:text-stone-300">
                    {modalData.data.exclusiveLoot.map((loot, i) => (
                      <li key={i} className="flex items-start gap-1.5 font-minecraft">
                        <span className="text-emerald-500">★</span>
                        <span>{loot}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-sm bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-800 mc-slot">
                  <span className="text-sky-700 dark:text-sky-400 font-bold block mb-2 font-minecraft">
                    🛡 권장 장비 세팅
                  </span>
                  <ul className="space-y-1.5 text-stone-700 dark:text-stone-300">
                    {modalData.data.recommendedEquipment.map((eq, i) => (
                      <li key={i} className="flex items-start gap-1.5 font-minecraft">
                        <span className="text-sky-500">▪</span>
                        <span>{eq}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="p-4 rounded-sm bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-800 text-xs sm:text-sm mc-slot">
                <strong className="text-stone-900 dark:text-amber-400 block mb-1 font-minecraft">
                  📜 상세 전술 공략 (Exploration Strategy)
                </strong>
                <p className="text-stone-700 dark:text-stone-300 leading-relaxed">{modalData.data.explorationStrategy}</p>
              </div>
            </>
          )}

          {/* ITEM MODAL */}
          {modalData.type === 'item' && (
            <>
              <div className="p-4 rounded-sm bg-stone-950 text-white mc-slot border border-stone-700 flex items-center gap-4">
                <div className="w-14 h-14 rounded-xs bg-stone-900 border-2 border-stone-600 mc-slot pixelated flex items-center justify-center shrink-0">
                  {renderPixelArtByType(modalData.data.iconType)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="text-xs font-minecraft text-yellow-400 font-bold px-2 py-0.5 rounded-sm bg-stone-800 border border-stone-600">
                      {modalData.data.rarity} 등급
                    </span>
                    <span className="text-xs text-stone-400 font-minecraft uppercase">
                      [{modalData.data.durabilityLabel}]
                    </span>
                    <span className="text-[11px] text-emerald-400 font-minecraft">
                      {modalData.data.versionAdded}
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-yellow-300 font-minecraft truncate">{modalData.data.name}</h2>
                  <span className="text-xs text-stone-400 font-minecraft">{modalData.data.englishName}</span>
                </div>
              </div>

              <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed font-normal">
                {modalData.data.description}
              </p>

              <div className="p-4 rounded-sm bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-800 text-xs sm:text-sm mc-slot">
                <span className="text-emerald-700 dark:text-emerald-400 font-bold block mb-1 font-minecraft">
                  ⛏ 획득 및 제작 방법
                </span>
                <p className="text-stone-800 dark:text-stone-200">{modalData.data.howToGet}</p>
              </div>

              <div className="p-4 rounded-sm bg-stone-50 dark:bg-stone-950 border border-stone-300 dark:border-stone-800 text-xs sm:text-sm mc-slot">
                <span className="text-sky-700 dark:text-sky-400 font-bold block mb-1 font-minecraft">
                  ⚔ 실전 모험 활용법
                </span>
                <p className="text-stone-800 dark:text-stone-200">{modalData.data.adventureUsage}</p>
              </div>

              {modalData.data.recommendedEnchantments.length > 0 && (
                <div className="p-4 rounded-sm bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-300 dark:border-indigo-800/50 text-xs mc-slot">
                  <span className="text-indigo-800 dark:text-indigo-300 font-bold block mb-2 font-minecraft">
                    📖 추천 마법부여 & 세팅 (Recommended Enchantments)
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {modalData.data.recommendedEnchantments.map((ench) => (
                      <span
                        key={ench}
                        className="px-2.5 py-1 rounded-xs bg-white dark:bg-stone-900 border border-indigo-300 dark:border-indigo-700 text-indigo-900 dark:text-indigo-200 font-minecraft font-bold text-[11px]"
                      >
                        ✦ {ench}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="p-4 rounded-sm bg-purple-50 dark:bg-purple-950/40 border border-purple-300 dark:border-purple-800/40 text-xs sm:text-sm mc-slot">
                <span className="text-purple-800 dark:text-purple-300 font-bold block mb-1 font-minecraft">
                  ✨ 전문가 조합 시너지 & 프로 팁
                </span>
                <p className="text-purple-950 dark:text-purple-200 leading-relaxed">{modalData.data.proTip}</p>
              </div>
            </>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t-2 border-stone-300 dark:border-stone-800 bg-stone-200 dark:bg-stone-950 flex flex-wrap items-center justify-between gap-3">
          {modalData.type === 'biome' && (
            <button
              type="button"
              onClick={() => toggleBiomeVisited(modalData.data.id)}
              className={`px-4 py-2 rounded-sm text-xs font-bold transition-transform cursor-pointer border mc-btn font-minecraft flex items-center gap-1.5 ${
                visitedBiomeIds.includes(modalData.data.id)
                  ? 'bg-emerald-500 text-stone-950 border-emerald-300'
                  : 'bg-stone-300 dark:bg-stone-800 text-stone-900 dark:text-stone-100 border-stone-400 dark:border-stone-600 hover:border-emerald-500'
              }`}
            >
              <Check className="w-3.5 h-3.5" />
              <span>{visitedBiomeIds.includes(modalData.data.id) ? '방문 완료 (대시보드 연동됨)' : '+ 방문 완료 체크하기'}</span>
            </button>
          )}

          {modalData.type === 'item' && (() => {
            const matchedRecipe = modalData.data.recipeId
              ? CRAFTING_RECIPES.find((r) => r.id === modalData.data.recipeId)
              : undefined;

            if (matchedRecipe && onOpenRecipe) {
              return (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenRecipe(matchedRecipe.id);
                  }}
                  className="px-4 py-2 rounded-sm bg-amber-600 hover:bg-amber-500 text-stone-950 text-xs font-bold transition-transform cursor-pointer border border-amber-400 mc-btn font-minecraft flex items-center gap-1.5"
                >
                  <span>⚒</span>
                  <span>[ {matchedRecipe.name.split('(')[0].trim()} 조합법 보기 ]</span>
                </button>
              );
            }

            return (
              <span className="px-3 py-1.5 rounded-xs bg-stone-300/80 dark:bg-stone-800 text-stone-700 dark:text-stone-300 text-[11px] font-minecraft border border-stone-400 dark:border-stone-700">
                🧭 파밍 / 드롭 전용 유물 (작업대 제작 불가)
              </span>
            );
          })()}

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-sm bg-stone-300 dark:bg-stone-800 hover:bg-stone-400 dark:hover:bg-stone-700 text-stone-900 dark:text-stone-100 text-xs font-bold transition-transform cursor-pointer border border-stone-400 dark:border-stone-600 mc-btn font-minecraft ml-auto"
          >
            [ 닫기 (ESC) ]
          </button>
        </div>

      </div>
    </div>
  );
};
