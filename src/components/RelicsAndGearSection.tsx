import React, { useState, useRef } from 'react';
import {
  RELICS_AND_GEAR,
  EXPEDITION_CHECKLIST,
  ARCHETYPES,
  AdventureItem,
  ChecklistItem,
} from '../data/minecraftAdventureData';
import { CRAFTING_RECIPES } from '../data/minecraftRecipesData';
import { renderOutputPixelArt, renderPixelArtByType } from './CraftingGridPixel';
import { useAdventureProgress } from '../context/AdventureProgressContext';
import {
  ChevronDown,
  ChevronUp,
  Check,
  RotateCcw,
  Backpack,
  Compass,
  Sparkles,
} from 'lucide-react';
import { APP_IMAGES } from '../assets/images';

interface RelicsAndGearSectionProps {
  onSelectItem: (item: AdventureItem) => void;
  onOpenRecipeModal: (recipeId?: string) => void;
}

const SHELF_INITIAL_COUNT = 12;

export const RelicsAndGearSection: React.FC<RelicsAndGearSectionProps> = ({
  onSelectItem,
  onOpenRecipeModal,
}) => {
  const {
    checkedChecklistIds,
    toggleChecklistItem,
    markAllChecklist,
    resetChecklist,
  } = useAdventureProgress();

  const [selectedCategory, setSelectedCategory] = useState<'all' | 'mobility' | 'combat' | 'survival' | 'utility'>('all');
  const [activeItem, setActiveItem] = useState<AdventureItem>(RELICS_AND_GEAR[0]);
  const [showAllShelfRecipes, setShowAllShelfRecipes] = useState<boolean>(false);

  const [prepTab, setPrepTab] = useState<'checklist' | 'loadouts'>('checklist');
  const [checklistFilter, setChecklistFilter] = useState<'all' | ChecklistItem['category']>('all');
  const [selectedArchetypeId, setSelectedArchetypeId] = useState<string>(ARCHETYPES[0].id);

  const inspectorRef = useRef<HTMLDivElement>(null);

  const filteredItems = RELICS_AND_GEAR.filter(
    (item) => selectedCategory === 'all' || item.category === selectedCategory
  );

  const categoryCounts = {
    all: RELICS_AND_GEAR.length,
    mobility: RELICS_AND_GEAR.filter((i) => i.category === 'mobility').length,
    combat: RELICS_AND_GEAR.filter((i) => i.category === 'combat').length,
    survival: RELICS_AND_GEAR.filter((i) => i.category === 'survival').length,
    utility: RELICS_AND_GEAR.filter((i) => i.category === 'utility').length,
  };

  const visibleShelfRecipes = showAllShelfRecipes
    ? CRAFTING_RECIPES
    : CRAFTING_RECIPES.slice(0, SHELF_INITIAL_COUNT);

  const matchingRecipe = activeItem.recipeId
    ? CRAFTING_RECIPES.find((r) => r.id === activeItem.recipeId)
    : undefined;

  const getRarityStyle = (rarity: AdventureItem['rarity']) => {
    switch (rarity) {
      case '전설':
        return 'bg-amber-950/90 text-amber-300 border-amber-500/80';
      case '에픽':
        return 'bg-purple-950/90 text-purple-300 border-purple-500/80';
      case '희귀':
        return 'bg-sky-950/90 text-sky-300 border-sky-500/80';
      default:
        return 'bg-stone-800 text-stone-200 border-stone-600';
    }
  };

  const getCardRarityText = (rarity: AdventureItem['rarity']) => {
    switch (rarity) {
      case '전설':
        return 'text-amber-600 dark:text-amber-400';
      case '에픽':
        return 'text-purple-600 dark:text-purple-400';
      case '희귀':
        return 'text-sky-600 dark:text-sky-400';
      default:
        return 'text-stone-600 dark:text-stone-400';
    }
  };

  const handleSelectCatalogItem = (item: AdventureItem) => {
    setActiveItem(item);
    if (window.innerWidth < 1024 && inspectorRef.current) {
      inspectorRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  const filteredChecklist = EXPEDITION_CHECKLIST.filter(
    (entry) => checklistFilter === 'all' || entry.category === checklistFilter
  );

  const checklistCompletion = Math.round(
    (checkedChecklistIds.filter((id) => EXPEDITION_CHECKLIST.some((c) => c.id === id)).length /
      EXPEDITION_CHECKLIST.length) *
      100
  );

  const activeArchetype = ARCHETYPES.find((a) => a.id === selectedArchetypeId) || ARCHETYPES[0];

  return (
    <section id="gear" className="w-full py-16 md:py-24 backdrop-soft-blur bg-white/70 dark:bg-slate-950/55 text-stone-900 dark:text-stone-100 border-b-2 border-stone-300 dark:border-indigo-950/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header with Recipe Codex Trigger Button */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-bold text-purple-700 dark:text-purple-400 mb-2 font-minecraft">
              <span>◆ [CHAPTER 05] 전설적 유물 & 원정 장비</span>
              <span aria-hidden="true" className="text-stone-400 dark:text-stone-600">·</span>
              <span>{RELICS_AND_GEAR.length} RELICS · {CRAFTING_RECIPES.length} RECIPES · CHECKLIST</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-stone-950 dark:text-white mb-2 font-minecraft" style={{ textWrap: 'balance' }}>
              생존율을 극대화하고 탐험의 차원을 바꾸는 도구
            </h2>
            <p className="text-stone-700 dark:text-stone-300 text-sm sm:text-base leading-relaxed font-normal">
              마인크래프트의 진짜 재미는 다이아몬드 풀세트를 맞춘 이후부터 시작됩니다. 
              하늘을 비행하는 겉날개, 낙하 충격을 파괴력으로 전환하는 철퇴, 인벤토리를 무한히 넓히는 셜커 상자, 
              그리고 원정 출발 전 인벤토리 체크리스트까지 한곳에서 준비하세요.
            </p>
          </div>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => onOpenRecipeModal('diamond_sword')}
              className="flex items-center gap-2.5 px-4 py-3 rounded-sm bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 hover:from-emerald-500 hover:to-teal-600 text-stone-950 font-bold text-xs shadow-lg mc-btn font-minecraft border-2 border-emerald-400 cursor-pointer transition-transform group"
            >
              <div className="w-6 h-6 rounded-xs bg-stone-950/60 border border-emerald-300 flex items-center justify-center text-white">
                ⚒
              </div>
              <div className="text-left">
                <span className="block text-[10px] text-emerald-950 font-black">CRAFTING GUIDE ({CRAFTING_RECIPES.length}종)</span>
                <span className="block text-xs text-white group-hover:underline">3×3 작업대 레시피 도감 열기</span>
              </div>
            </button>
          </div>
        </div>

        {/* ======================================================== */}
        {/* INTERACTIVE CRAFTABLE ADVENTURE GEAR SHELF (ALL RECIPES) */}
        {/* ======================================================== */}
        <div className="mb-12 p-5 sm:p-6 rounded-sm backdrop-soft-blur bg-stone-100/90 dark:bg-stone-900/90 border-2 border-stone-400 dark:border-stone-700 mc-advancement shadow-md">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-stone-300 dark:border-stone-800">
            <div className="flex items-center gap-2">
              <span className="text-xs font-minecraft font-bold text-emerald-700 dark:text-emerald-400">
                ✦ [ESSENTIAL RECIPES]
              </span>
              <h3 className="text-sm sm:text-base font-bold text-stone-900 dark:text-white font-minecraft">
                모험 필수 조합 아이템 빠른 도감 ({visibleShelfRecipes.length} / {CRAFTING_RECIPES.length}종)
              </h3>
            </div>
            <span className="text-[11px] font-minecraft text-stone-500 dark:text-stone-400">
              아이템을 클릭하면 3×3 픽셀 조합법 창이 바로 열립니다
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {visibleShelfRecipes.map((recipe) => (
              <button
                key={recipe.id}
                type="button"
                onClick={() => onOpenRecipeModal(recipe.id)}
                className="p-3 rounded-xs bg-white dark:bg-stone-950 border-2 border-stone-300 dark:border-stone-800 hover:border-emerald-500 hover:bg-emerald-50/50 dark:hover:bg-stone-800 transition-all cursor-pointer flex flex-col items-center justify-between group mc-btn text-center"
              >
                <div className="w-12 h-12 rounded-xs bg-stone-100 dark:bg-stone-900 border border-stone-300 dark:border-stone-700 mc-slot pixelated flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                  {renderOutputPixelArt(recipe)}
                </div>

                <div className="w-full">
                  <h4 className="text-xs font-bold text-stone-900 dark:text-white font-minecraft truncate">
                    {recipe.name}
                  </h4>
                  <span className="text-[10px] text-stone-500 dark:text-stone-400 font-minecraft block truncate">
                    {recipe.englishName}
                  </span>
                </div>

                <div className="mt-2 w-full pt-1.5 border-t border-stone-200 dark:border-stone-800 text-[10px] font-minecraft text-emerald-600 dark:text-emerald-400 font-bold group-hover:underline">
                  [조합법 ⚒]
                </div>
              </button>
            ))}
          </div>

          {CRAFTING_RECIPES.length > SHELF_INITIAL_COUNT && (
            <div className="mt-4 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAllShelfRecipes((prev) => !prev)}
                className="px-4 py-2 rounded-xs bg-stone-200 dark:bg-stone-800 hover:bg-stone-300 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-200 border border-stone-400 dark:border-stone-600 font-minecraft text-xs font-bold flex items-center gap-1.5 mc-btn cursor-pointer"
              >
                {showAllShelfRecipes ? (
                  <>
                    <span>주요 12개만 간략히 보기</span>
                    <ChevronUp className="w-3.5 h-3.5" />
                  </>
                ) : (
                  <>
                    <span>최신 26.x / 유틸 레시피 포함 전체 {CRAFTING_RECIPES.length}종 펼치기 (+{CRAFTING_RECIPES.length - SHELF_INITIAL_COUNT}개)</span>
                    <ChevronDown className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        {/* ======================================================== */}
        {/* FEATURED SHOWCASE + REAL DATA ITEM TOOLTIP INSPECTOR     */}
        {/* ======================================================== */}
        <div
          ref={inspectorRef}
          className="mb-12 rounded-sm backdrop-soft-blur bg-white/95 dark:bg-stone-900/95 border-2 border-stone-400 dark:border-stone-700 mc-advancement overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-lg"
        >
          {/* Left: High-Fidelity Studio Image + Selected Item HUD Overlay */}
          <div className="lg:col-span-5 relative aspect-[4/3] lg:aspect-auto bg-stone-100 dark:bg-stone-950 overflow-hidden border-b-2 lg:border-b-0 lg:border-r-2 border-stone-300 dark:border-stone-700">
            <img
              src={APP_IMAGES.relicsTrialGear}
              alt="마인크래프트 모험 유물 아트워크"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/95 via-stone-950/35 to-transparent pointer-events-none" />
            <div className="absolute top-3 left-3 px-2.5 py-1 rounded-xs bg-stone-950/85 border border-stone-600 text-[10px] font-minecraft text-emerald-300 font-bold">
              ✦ {activeItem.versionAdded}
            </div>
            <div className="absolute bottom-4 left-4 right-4 text-xs text-stone-200 font-minecraft">
              <div className="flex items-center gap-2.5 mb-1.5">
                <div className="w-10 h-10 rounded-xs bg-stone-950/90 border border-stone-600 mc-slot pixelated flex items-center justify-center shrink-0">
                  {renderPixelArtByType(activeItem.iconType)}
                </div>
                <div className="min-w-0">
                  <span className="font-bold text-amber-300 block text-sm truncate">
                    [INSPECTING] {activeItem.name}
                  </span>
                  <span className="text-[11px] text-stone-300 block truncate">
                    {activeItem.durabilityLabel}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Active Item Inspector styled as Minecraft Item Lore Tooltip */}
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-5 bg-stone-50/70 dark:bg-stone-950/60">
            <div>
              {/* Item Header in Minecraft Tooltip style */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4 p-3 rounded-sm bg-stone-900 text-white mc-slot border border-stone-700">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-12 h-12 rounded-sm bg-stone-950 border border-stone-600 mc-slot pixelated flex items-center justify-center shrink-0">
                    {renderPixelArtByType(activeItem.iconType)}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold text-yellow-300 font-minecraft truncate">{activeItem.name}</h3>
                    <span className="text-xs text-stone-400 font-minecraft">{activeItem.englishName}</span>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span className={`inline-block text-xs font-minecraft font-bold px-2 py-0.5 rounded-sm border ${getRarityStyle(activeItem.rarity)}`}>
                    {activeItem.rarity} 등급
                  </span>

                  {activeItem.durabilityPercent !== null ? (
                    <div className="mt-1.5 flex flex-col items-end">
                      <span className="text-[10px] font-minecraft text-stone-300 mb-0.5">
                        {activeItem.durabilityLabel}
                      </span>
                      <div className="w-24 h-1.5 bg-stone-800 rounded-xs overflow-hidden border border-stone-700">
                        <div
                          className={`h-full transition-all duration-300 ${
                            activeItem.durabilityPercent >= 85
                              ? 'bg-emerald-400'
                              : activeItem.durabilityPercent >= 60
                              ? 'bg-sky-400'
                              : 'bg-amber-400'
                          }`}
                          style={{ width: `${activeItem.durabilityPercent}%` }}
                        />
                      </div>
                    </div>
                  ) : (
                    <span className="block text-[10px] font-minecraft text-amber-300 mt-1.5">
                      ◆ {activeItem.durabilityLabel}
                    </span>
                  )}
                </div>
              </div>

              <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed mb-4 font-normal">
                {activeItem.description}
              </p>

              {/* Recommended Enchantments Chips */}
              {activeItem.recommendedEnchantments.length > 0 && (
                <div className="mb-4 flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-minecraft font-bold text-indigo-700 dark:text-indigo-400 mr-1">
                    📖 추천 세팅:
                  </span>
                  {activeItem.recommendedEnchantments.map((ench) => (
                    <span
                      key={ench}
                      className="px-2 py-0.5 rounded-xs bg-indigo-100/90 dark:bg-indigo-950/60 border border-indigo-300 dark:border-indigo-700 text-indigo-900 dark:text-indigo-200 text-[10px] font-minecraft font-bold"
                    >
                      ✦ {ench}
                    </span>
                  ))}
                </div>
              )}

              {/* In-game Tooltip Lore breakdown */}
              <div className="space-y-2.5 text-xs">
                <div className="p-3 rounded-sm bg-stone-100 dark:bg-stone-900 border border-stone-300 dark:border-stone-800 mc-slot">
                  <span className="text-emerald-700 dark:text-emerald-400 font-bold font-minecraft block mb-1">
                    ⛏ 획득처 및 제작 방법
                  </span>
                  <p className="text-stone-700 dark:text-stone-300 leading-relaxed">{activeItem.howToGet}</p>
                </div>

                <div className="p-3 rounded-sm bg-stone-100 dark:bg-stone-900 border border-stone-300 dark:border-stone-800 mc-slot">
                  <span className="text-sky-700 dark:text-sky-400 font-bold font-minecraft block mb-1">
                    ⚔ 실전 모험 활용법
                  </span>
                  <p className="text-stone-700 dark:text-stone-300 leading-relaxed">{activeItem.adventureUsage}</p>
                </div>

                <div className="p-3 rounded-sm bg-purple-50 dark:bg-purple-950/40 border border-purple-300 dark:border-purple-800/80 mc-slot">
                  <span className="text-purple-800 dark:text-purple-300 font-bold font-minecraft block mb-1">
                    ✨ 베테랑 모험가 팁 (Pro-tip)
                  </span>
                  <p className="text-purple-950 dark:text-purple-200 leading-relaxed">{activeItem.proTip}</p>
                </div>
              </div>
            </div>

            <div className="pt-1 flex flex-col sm:flex-row gap-2.5">
              {matchingRecipe ? (
                <button
                  type="button"
                  onClick={() => onOpenRecipeModal(matchingRecipe.id)}
                  className="flex-1 py-3 px-4 rounded-sm bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold text-xs transition-transform cursor-pointer shadow-md mc-btn font-minecraft border-2 border-amber-400 flex items-center justify-center gap-1.5"
                >
                  <span>⚒</span>
                  <span>[ 3×3 작업대 조합법 보기 ]</span>
                </button>
              ) : (
                <div className="flex-1 py-3 px-4 rounded-sm bg-stone-200 dark:bg-stone-800 text-stone-700 dark:text-stone-300 font-bold text-xs font-minecraft border-2 border-stone-300 dark:border-stone-700 flex items-center justify-center gap-1.5">
                  <span>🧭</span>
                  <span>파밍 / 드롭 전용 유물 (제작 불가)</span>
                </div>
              )}

              <button
                type="button"
                onClick={() => onSelectItem(activeItem)}
                className="flex-1 py-3 px-4 rounded-sm bg-emerald-600 hover:bg-emerald-500 text-stone-950 font-bold text-xs transition-transform cursor-pointer shadow-md mc-btn font-minecraft border-2 border-emerald-400"
              >
                [ {activeItem.name.split('(')[0].trim()} 상세 스펙 창 ]
              </button>
            </div>
          </div>
        </div>

        {/* ======================================================== */}
        {/* RELIC CATALOG FILTER & GRID (14 ITEMS, PIXEL ICONS)      */}
        {/* ======================================================== */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h3 className="text-lg font-bold text-stone-900 dark:text-white font-minecraft">
            ◆ 모험 필수 유물 카탈로그 [ITEM REGISTRY · {filteredItems.length}종]
          </h3>

          <div className="flex flex-wrap items-center gap-1.5 p-1.5 backdrop-soft-blur bg-stone-200/90 dark:bg-stone-900/90 rounded-sm border-2 border-stone-400 dark:border-stone-700 shadow-md">
            {(
              [
                { id: 'all', label: `전체 (${categoryCounts.all})` },
                { id: 'mobility', label: `기동 & 비행 (${categoryCounts.mobility})` },
                { id: 'combat', label: `전투 & 강타 (${categoryCounts.combat})` },
                { id: 'survival', label: `생존 & 부활 (${categoryCounts.survival})` },
                { id: 'utility', label: `탐사 & 유틸리티 (${categoryCounts.utility})` },
              ] as const
            ).map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 text-xs font-bold rounded-sm mc-btn transition-transform cursor-pointer whitespace-nowrap font-minecraft ${
                  selectedCategory === cat.id
                    ? 'bg-purple-600 text-white border border-purple-400 shadow-xs'
                    : 'bg-stone-300 dark:bg-stone-800 text-stone-800 dark:text-stone-200 hover:bg-stone-400 dark:hover:bg-stone-700'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-14">
          {filteredItems.map((item) => {
            const isSelected = activeItem.id === item.id;
            const linkedRecipe = item.recipeId
              ? CRAFTING_RECIPES.find((r) => r.id === item.recipeId)
              : undefined;

            return (
              <div
                key={item.id}
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                aria-label={`${item.name} 인스펙터에서 보기`}
                onClick={() => handleSelectCatalogItem(item)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleSelectCatalogItem(item);
                  }
                }}
                className={`p-4 rounded-sm border-2 transition-all cursor-pointer flex flex-col justify-between mc-slot focus:outline-none focus:ring-2 focus:ring-purple-400 ${
                  isSelected
                    ? 'bg-stone-100 dark:bg-stone-900 border-purple-500 shadow-md ring-2 ring-purple-400/40'
                    : 'bg-white/90 dark:bg-stone-900/80 border-stone-300 dark:border-stone-800 hover:border-purple-400'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-11 h-11 rounded-sm bg-stone-200 dark:bg-stone-950 border border-stone-400 dark:border-stone-700 mc-slot pixelated flex items-center justify-center shrink-0">
                        {renderPixelArtByType(item.iconType)}
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-sm font-bold text-stone-900 dark:text-white font-minecraft truncate">{item.name}</h4>
                        <span className="text-[10px] text-stone-500 dark:text-stone-400 font-minecraft block truncate">
                          {item.durabilityLabel}
                        </span>
                      </div>
                    </div>
                    <span className={`text-[11px] font-minecraft font-bold shrink-0 ${getCardRarityText(item.rarity)}`}>
                      {item.rarity}
                    </span>
                  </div>

                  <p className="text-xs text-stone-600 dark:text-stone-300 line-clamp-2 mb-3">
                    {item.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-stone-200 dark:border-stone-800 flex items-center justify-between gap-2 text-[11px] text-stone-500 dark:text-stone-400 font-minecraft">
                  <span className="truncate">획득: {item.howToGet.split('(')[0].split('에서')[0]}</span>
                  <div className="flex items-center gap-2 shrink-0">
                    {linkedRecipe && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenRecipeModal(linkedRecipe.id);
                        }}
                        className="text-amber-600 dark:text-amber-400 font-bold hover:underline cursor-pointer"
                        title="3×3 조합법 열기"
                      >
                        [조합법 ⚒]
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectItem(item);
                      }}
                      className="text-purple-600 dark:text-purple-400 font-bold hover:underline cursor-pointer"
                    >
                      상세 →
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* ======================================================== */}
        {/* EXPEDITION INVENTORY CHECKLIST & ARCHETYPE LOADOUTS      */}
        {/* ======================================================== */}
        <div className="p-5 sm:p-7 rounded-sm backdrop-soft-blur bg-stone-100/95 dark:bg-stone-900/90 border-2 border-stone-400 dark:border-stone-700 mc-advancement shadow-lg">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 mb-5 border-b border-stone-300 dark:border-stone-800">
            <div>
              <span className="text-xs font-minecraft font-bold text-emerald-700 dark:text-emerald-400 block mb-1">
                ◆ [EXPEDITION PREP] 실전 원정 준비 워크벤치
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-stone-950 dark:text-white font-minecraft">
                출발 전 인벤토리 체크리스트 & 모험가 스타일별 추천 세팅
              </h3>
            </div>

            <div className="flex items-center gap-2 p-1 rounded-xs bg-stone-200 dark:bg-stone-950 border border-stone-400 dark:border-stone-700">
              <button
                type="button"
                onClick={() => setPrepTab('checklist')}
                className={`px-3.5 py-2 rounded-xs font-minecraft text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors ${
                  prepTab === 'checklist'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-stone-700 dark:text-stone-300 hover:bg-stone-300 dark:hover:bg-stone-800'
                }`}
              >
                <Backpack className="w-3.5 h-3.5" />
                <span>원정 체크리스트 ({checklistCompletion}%)</span>
              </button>
              <button
                type="button"
                onClick={() => setPrepTab('loadouts')}
                className={`px-3.5 py-2 rounded-xs font-minecraft text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors ${
                  prepTab === 'loadouts'
                    ? 'bg-purple-600 text-white shadow-xs'
                    : 'text-stone-700 dark:text-stone-300 hover:bg-stone-300 dark:hover:bg-stone-800'
                }`}
              >
                <Compass className="w-3.5 h-3.5" />
                <span>직업별 추천 로드아웃 ({ARCHETYPES.length})</span>
              </button>
            </div>
          </div>

          {prepTab === 'checklist' ? (
            <div className="space-y-4">
              {/* Progress Bar & Filter Controls */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5 text-xs font-minecraft">
                  {(
                    [
                      { id: 'all', label: '전체' },
                      { id: 'essentials', label: '기초 생존' },
                      { id: 'combat', label: '전투 장비' },
                      { id: 'spelunking', label: '지하 동굴' },
                      { id: 'nether_end', label: '네더·엔드' },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setChecklistFilter(tab.id)}
                      className={`px-2.5 py-1 rounded-xs border cursor-pointer transition-colors ${
                        checklistFilter === tab.id
                          ? 'bg-stone-900 dark:bg-white text-white dark:text-stone-950 border-stone-600 font-bold'
                          : 'bg-white dark:bg-stone-950 text-stone-700 dark:text-stone-300 border-stone-300 dark:border-stone-700 hover:border-emerald-500'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs font-minecraft">
                  <div className="flex items-center gap-2 mr-2">
                    <span className="text-stone-600 dark:text-stone-300 font-bold">
                      준비 완료: {checkedChecklistIds.length} / {EXPEDITION_CHECKLIST.length}
                    </span>
                    <div className="w-28 h-2.5 bg-stone-300 dark:bg-stone-800 rounded-xs overflow-hidden border border-stone-400 dark:border-stone-700">
                      <div
                        className="h-full bg-emerald-500 transition-all duration-300"
                        style={{ width: `${checklistCompletion}%` }}
                      />
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => markAllChecklist(true)}
                    className="px-2.5 py-1 rounded-xs bg-emerald-600/20 text-emerald-800 dark:text-emerald-300 border border-emerald-500/50 hover:bg-emerald-600/30 cursor-pointer font-bold"
                  >
                    전체 챙김
                  </button>
                  <button
                    type="button"
                    onClick={resetChecklist}
                    className="px-2.5 py-1 rounded-xs bg-stone-200 dark:bg-stone-800 text-stone-700 dark:text-stone-300 border border-stone-400 dark:border-stone-600 hover:bg-stone-300 cursor-pointer flex items-center gap-1"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>초기화</span>
                  </button>
                </div>
              </div>

              {/* Checklist Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {filteredChecklist.map((entry) => {
                  const isChecked = checkedChecklistIds.includes(entry.id);
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      role="checkbox"
                      aria-checked={isChecked}
                      onClick={() => toggleChecklistItem(entry.id)}
                      className={`p-3.5 rounded-xs border-2 text-left transition-all cursor-pointer flex items-start gap-3 mc-slot ${
                        isChecked
                          ? 'bg-emerald-50/90 dark:bg-emerald-950/30 border-emerald-500'
                          : 'bg-white dark:bg-stone-950 border-stone-300 dark:border-stone-800 hover:border-emerald-400'
                      }`}
                    >
                      <div
                        className={`w-5 h-5 mt-0.5 rounded-xs border-2 flex items-center justify-center shrink-0 transition-colors ${
                          isChecked
                            ? 'bg-emerald-500 border-emerald-300 text-stone-950'
                            : 'bg-stone-100 dark:bg-stone-900 border-stone-400 dark:border-stone-600'
                        }`}
                      >
                        {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span
                            className={`text-xs font-bold font-minecraft ${
                              isChecked
                                ? 'line-through text-emerald-800 dark:text-emerald-300'
                                : 'text-stone-900 dark:text-white'
                            }`}
                          >
                            {entry.name}
                          </span>
                          <span
                            className={`text-[10px] font-minecraft px-1.5 py-0.5 rounded-xs shrink-0 font-bold ${
                              entry.importance === '필수'
                                ? 'bg-red-100 dark:bg-red-950/60 text-red-700 dark:text-red-300 border border-red-300 dark:border-red-700'
                                : 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-700'
                            }`}
                          >
                            {entry.importance}
                          </span>
                        </div>
                        <span className="text-[10px] font-minecraft text-emerald-700 dark:text-emerald-400 font-bold block mb-1">
                          권장 수량: {entry.countOrNote}
                        </span>
                        <p className="text-[11px] text-stone-600 dark:text-stone-400 leading-relaxed">
                          {entry.reason}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* Left: Archetype selector */}
              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                {ARCHETYPES.map((arch) => {
                  const isActive = arch.id === activeArchetype.id;
                  return (
                    <button
                      key={arch.id}
                      type="button"
                      onClick={() => setSelectedArchetypeId(arch.id)}
                      className={`p-3.5 rounded-xs border-2 text-left transition-all cursor-pointer mc-btn ${
                        isActive
                          ? 'bg-purple-600 text-white border-purple-300 shadow-md'
                          : 'bg-white dark:bg-stone-950 text-stone-800 dark:text-stone-200 border-stone-300 dark:border-stone-800 hover:border-purple-400'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-xs font-bold font-minecraft">{arch.name}</span>
                        <span
                          className={`text-[10px] font-minecraft px-1.5 py-0.5 rounded-xs font-bold ${
                            isActive
                              ? 'bg-purple-900 text-amber-300'
                              : 'bg-purple-100 dark:bg-purple-950 text-purple-800 dark:text-purple-300'
                          }`}
                        >
                          {arch.badge}
                        </span>
                      </div>
                      <span
                        className={`text-[11px] block ${
                          isActive ? 'text-purple-100' : 'text-stone-500 dark:text-stone-400'
                        }`}
                      >
                        {arch.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Right: Selected Archetype Detail Card */}
              <div className="lg:col-span-7 p-5 rounded-sm bg-white dark:bg-stone-950 border-2 border-purple-400/70 dark:border-purple-800 mc-slot flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-minecraft font-bold px-2.5 py-0.5 rounded-xs bg-purple-900 text-amber-300 border border-purple-500">
                      ★ {activeArchetype.badge}
                    </span>
                    <span className="text-xs font-minecraft text-stone-500 dark:text-stone-400">
                      {activeArchetype.title}
                    </span>
                  </div>
                  <h4 className="text-lg sm:text-xl font-bold text-stone-950 dark:text-white font-minecraft mb-2">
                    {activeArchetype.name}
                  </h4>
                  <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed mb-3">
                    {activeArchetype.description}
                  </p>
                  <blockquote className="p-3 rounded-xs bg-purple-50 dark:bg-purple-950/30 border-l-4 border-purple-500 text-xs italic text-purple-900 dark:text-purple-200 font-minecraft">
                    {activeArchetype.playstyleQuote}
                  </blockquote>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3.5 rounded-xs bg-stone-100 dark:bg-stone-900 border border-stone-300 dark:border-stone-800 mc-slot">
                    <span className="text-emerald-700 dark:text-emerald-400 font-bold font-minecraft block mb-2">
                      🌍 주력 탐사 바이옴
                    </span>
                    <ul className="space-y-1 text-stone-700 dark:text-stone-300 font-minecraft text-[11px]">
                      {activeArchetype.recommendedBiomes.map((b) => (
                        <li key={b}>• {b}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-3.5 rounded-xs bg-stone-100 dark:bg-stone-900 border border-stone-300 dark:border-stone-800 mc-slot">
                    <span className="text-amber-700 dark:text-amber-400 font-bold font-minecraft block mb-2 flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>핵심 추천 장비 세팅</span>
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {activeArchetype.coreEquipment.map((eq) => (
                        <span
                          key={eq}
                          className="px-2 py-1 rounded-xs bg-white dark:bg-stone-950 border border-amber-400/50 text-stone-800 dark:text-stone-200 font-minecraft text-[10px] font-bold"
                        >
                          ✦ {eq}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

      </div>
    </section>
  );
};
