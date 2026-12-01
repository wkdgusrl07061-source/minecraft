import React, { useState, useEffect, useMemo, useRef } from 'react';
import { X, Search, BookOpen, Sparkles, RotateCcw, Filter, Check, Tag } from 'lucide-react';
import { CRAFTING_RECIPES, CraftingRecipe } from '../data/minecraftRecipesData';
import { CraftingGridPixel, renderOutputPixelArt } from './CraftingGridPixel';

interface RecipeCodexModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialRecipeId?: string | null;
}

// Quick preset filter chips for instant one-click filtering
const QUICK_FILTER_CHIPS = [
  { label: '전체', query: '', icon: '📜' },
  { label: '다이아몬드', query: '다이아', icon: '💎' },
  { label: '금 / 황금', query: '금', icon: '🪙' },
  { label: '철 / 무기', query: '철', icon: '⚔️' },
  { label: '사과 / 회복', query: '사과', icon: '🍎' },
  { label: '창 / 브리즈', query: '창', icon: '🔱' },
  { label: '안장 / 이름표', query: '안장', icon: '🐎' },
  { label: '네더라이트', query: '네더라이트', icon: '🖤' },
  { label: '전설 등급', query: '전설', icon: '🌟' },
];

export const RecipeCodexModal: React.FC<RecipeCodexModalProps> = ({
  isOpen,
  onClose,
  initialRecipeId,
}) => {
  const [selectedRecipeId, setSelectedRecipeId] = useState<string>('diamond_sword');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'combat' | 'survival' | 'mobility' | 'utility'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeChip, setActiveChip] = useState<string>('');
  const searchInputRef = useRef<HTMLInputElement>(null);

  // When opened with an initialRecipeId, clear filters so the target recipe is always visible & selected
  useEffect(() => {
    if (isOpen && initialRecipeId) {
      const exists = CRAFTING_RECIPES.some(r => r.id === initialRecipeId);
      if (exists) {
        setSearchQuery('');
        setActiveChip('');
        setSelectedCategory('all');
        setSelectedRecipeId(initialRecipeId);
      }
    }
  }, [initialRecipeId, isOpen]);

  // Focus search input when modal opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 100);
    }
  }, [isOpen]);

  // Keyboard navigation & ESC close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  // Comprehensive multi-field search and category filtering
  const filteredRecipes = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return CRAFTING_RECIPES.filter((recipe) => {
      const matchesCategory =
        selectedCategory === 'all' || recipe.category === selectedCategory;

      if (!matchesCategory) return false;
      if (!query) return true;

      // Match item name (Korean / English)
      const matchesName =
        recipe.name.toLowerCase().includes(query) ||
        recipe.englishName.toLowerCase().includes(query);

      // Match ingredient names
      const matchesIngredients = recipe.ingredients.some(ing =>
        ing.name.toLowerCase().includes(query)
      );

      // Match rarity or station or description
      const matchesRarity = recipe.rarity.toLowerCase().includes(query);
      const matchesStation = recipe.stationName.toLowerCase().includes(query);
      const matchesDescription = recipe.description.toLowerCase().includes(query);

      return matchesName || matchesIngredients || matchesRarity || matchesStation || matchesDescription;
    });
  }, [selectedCategory, searchQuery]);

  // Auto-switch active recipe to first search match so right panel updates immediately
  useEffect(() => {
    if (filteredRecipes.length > 0) {
      const isCurrentInFiltered = filteredRecipes.some(r => r.id === selectedRecipeId);
      if (!isCurrentInFiltered) {
        setSelectedRecipeId(filteredRecipes[0].id);
      }
    }
  }, [filteredRecipes, selectedRecipeId]);

  if (!isOpen) return null;

  const activeRecipe =
    CRAFTING_RECIPES.find(r => r.id === selectedRecipeId) ||
    filteredRecipes[0] ||
    CRAFTING_RECIPES[0];

  const handleChipClick = (chipQuery: string, label: string) => {
    if (activeChip === label) {
      // Toggle off
      setActiveChip('');
      setSearchQuery('');
    } else {
      setActiveChip(label);
      setSearchQuery(chipQuery);
    }
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setActiveChip('');
    searchInputRef.current?.focus();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/75 backdrop-soft-blur animate-in fade-in duration-200">
      
      {/* Backdrop */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Modal Container: Minecraft Recipe Book / GUI Window */}
      <div className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-stone-100 dark:bg-stone-900 border-4 border-stone-500 dark:border-stone-700 rounded-sm mc-gui-window shadow-2xl text-stone-900 dark:text-stone-100 z-10 flex flex-col">
        
        {/* Header Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between p-4 border-b-2 border-stone-300 dark:border-stone-700 bg-stone-200/95 dark:bg-stone-950/95 backdrop-soft-blur">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xs bg-emerald-600 border border-emerald-400 flex items-center justify-center text-stone-950 font-minecraft mc-btn">
              <BookOpen className="w-4 h-4 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm sm:text-base font-bold text-stone-900 dark:text-white font-minecraft">
                  마인크래프트 아이템 레시피 도감 [CRAFTING CODEX]
                </h3>
                <span className="text-[10px] font-minecraft px-1.5 py-0.5 rounded-xs bg-amber-500 text-stone-950 font-bold hidden sm:inline">
                  3×3 그리드
                </span>
              </div>
              <span className="text-[11px] text-stone-500 dark:text-stone-400 font-minecraft">
                원하는 아이템과 재료를 검색하여 3×3 조합법을 실시간으로 확인하세요
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xs text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white bg-stone-300 dark:bg-stone-800 border border-stone-400 dark:border-stone-600 mc-btn transition-transform cursor-pointer font-minecraft"
            aria-label="닫기"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Enhanced Search & Category Filter Toolbar */}
        <div className="p-4 border-b border-stone-300 dark:border-stone-800 bg-stone-50 dark:bg-stone-950/70 space-y-3">
          
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            
            {/* Category Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-3 py-1.5 text-xs font-minecraft font-bold rounded-xs transition-transform cursor-pointer mc-btn ${
                  selectedCategory === 'all'
                    ? 'bg-emerald-600 text-white border border-emerald-400 shadow-xs'
                    : 'bg-stone-200 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-300 dark:hover:bg-stone-700'
                }`}
              >
                전체 ({CRAFTING_RECIPES.length})
              </button>
              <button
                onClick={() => setSelectedCategory('combat')}
                className={`px-3 py-1.5 text-xs font-minecraft font-bold rounded-xs transition-transform cursor-pointer mc-btn ${
                  selectedCategory === 'combat'
                    ? 'bg-amber-600 text-white border border-amber-400 shadow-xs'
                    : 'bg-stone-200 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-300 dark:hover:bg-stone-700'
                }`}
              >
                전투·무기
              </button>
              <button
                onClick={() => setSelectedCategory('survival')}
                className={`px-3 py-1.5 text-xs font-minecraft font-bold rounded-xs transition-transform cursor-pointer mc-btn ${
                  selectedCategory === 'survival'
                    ? 'bg-emerald-600 text-white border border-emerald-400 shadow-xs'
                    : 'bg-stone-200 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-300 dark:hover:bg-stone-700'
                }`}
              >
                생존·회복
              </button>
              <button
                onClick={() => setSelectedCategory('mobility')}
                className={`px-3 py-1.5 text-xs font-minecraft font-bold rounded-xs transition-transform cursor-pointer mc-btn ${
                  selectedCategory === 'mobility'
                    ? 'bg-sky-600 text-white border border-sky-400 shadow-xs'
                    : 'bg-stone-200 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-300 dark:hover:bg-stone-700'
                }`}
              >
                기동·비행
              </button>
              <button
                onClick={() => setSelectedCategory('utility')}
                className={`px-3 py-1.5 text-xs font-minecraft font-bold rounded-xs transition-transform cursor-pointer mc-btn ${
                  selectedCategory === 'utility'
                    ? 'bg-purple-600 text-white border border-purple-400 shadow-xs'
                    : 'bg-stone-200 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-300 dark:hover:bg-stone-700'
                }`}
              >
                탐사·도구
              </button>
            </div>

            {/* Quick Interactive Search Box */}
            <div className="w-full sm:w-72 relative">
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setActiveChip('');
                }}
                placeholder="아이템, 재료 검색 (예: 다이아, 사과, 철)..."
                className="w-full pl-8 pr-16 py-1.5 text-xs bg-white dark:bg-stone-900 border-2 border-stone-300 dark:border-stone-700 rounded-xs text-stone-900 dark:text-white placeholder-stone-400 focus:outline-none focus:border-emerald-500 font-minecraft mc-slot"
              />
              <Search className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 top-2.5" />

              {/* Clear button & match count */}
              <div className="absolute right-2 top-1.5 flex items-center gap-1">
                {searchQuery && (
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setActiveChip('');
                      searchInputRef.current?.focus();
                    }}
                    className="p-0.5 text-stone-400 hover:text-stone-700 dark:hover:text-white cursor-pointer font-minecraft text-xs"
                    title="검색어 지우기"
                  >
                    ✕
                  </button>
                )}
                <span className="text-[10px] font-minecraft px-1 py-0.5 rounded-xs bg-stone-200 dark:bg-stone-800 text-stone-600 dark:text-stone-400">
                  {filteredRecipes.length}건
                </span>
              </div>
            </div>

          </div>

          {/* Quick Filter Tag Chips (Instant one-click shortcuts) */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-[11px] font-minecraft">
            <span className="text-stone-500 dark:text-stone-400 text-[10px] shrink-0 flex items-center gap-1 mr-1">
              <Tag className="w-3 h-3 text-emerald-500" />
              <span>빠른 태그:</span>
            </span>

            {QUICK_FILTER_CHIPS.map((chip) => {
              const isActive = activeChip === chip.label || (chip.query === '' && !searchQuery && !activeChip);

              return (
                <button
                  key={chip.label}
                  onClick={() => handleChipClick(chip.query, chip.label)}
                  className={`px-2.5 py-1 rounded-xs transition-all cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-1 mc-btn ${
                    isActive
                      ? 'bg-emerald-600 text-white font-bold border border-emerald-400 shadow-xs'
                      : 'bg-stone-200 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-300 dark:hover:bg-stone-700 border border-stone-300 dark:border-stone-700'
                  }`}
                >
                  <span>{chip.icon}</span>
                  <span>{chip.label}</span>
                </button>
              );
            })}

            {(searchQuery || selectedCategory !== 'all') && (
              <button
                onClick={handleClearFilters}
                className="ml-auto text-[10px] text-red-600 dark:text-red-400 hover:underline flex items-center gap-1 shrink-0 font-bold cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>필터 초기화</span>
              </button>
            )}
          </div>

        </div>

        {/* Modal Main Content: Split Sidebar + Crafting Table Inspector */}
        <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Column: List of filtered recipes */}
          <div className="lg:col-span-4 flex flex-col space-y-2">
            <div className="flex items-center justify-between text-[11px] font-minecraft font-bold text-stone-600 dark:text-stone-400 mb-1">
              <span>[레시피 검색 목록]</span>
              <span className="text-emerald-600 dark:text-emerald-400">
                {filteredRecipes.length} / {CRAFTING_RECIPES.length}
              </span>
            </div>

            <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-y-auto max-h-[380px] pr-1 pb-2 lg:pb-0 scrollbar-thin">
              {filteredRecipes.map((recipe) => {
                const isSelected = recipe.id === activeRecipe?.id;

                return (
                  <button
                    key={recipe.id}
                    onClick={() => setSelectedRecipeId(recipe.id)}
                    className={`p-2.5 rounded-xs border-2 text-left transition-all cursor-pointer flex items-center justify-between shrink-0 lg:shrink w-56 lg:w-full mc-btn ${
                      isSelected
                        ? 'bg-emerald-100 dark:bg-stone-950 border-emerald-500 text-emerald-950 dark:text-emerald-300 shadow-sm ring-1 ring-emerald-400'
                        : 'bg-white dark:bg-stone-800/80 border-stone-300 dark:border-stone-700 text-stone-800 dark:text-stone-200 hover:border-emerald-400'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-9 h-9 rounded-xs bg-stone-200 dark:bg-stone-900 border border-stone-400 dark:border-stone-700 mc-slot pixelated flex items-center justify-center shrink-0">
                        {renderOutputPixelArt(recipe)}
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-xs font-bold font-minecraft truncate">
                          {recipe.name}
                        </h4>
                        <span className="text-[10px] text-stone-500 dark:text-stone-400 font-minecraft block truncate">
                          {recipe.englishName}
                        </span>
                      </div>
                    </div>

                    <span className="text-[10px] font-minecraft font-bold text-amber-600 dark:text-amber-400 shrink-0 ml-2">
                      {recipe.rarity}
                    </span>
                  </button>
                );
              })}

              {filteredRecipes.length === 0 && (
                <div className="p-6 text-center text-xs font-minecraft text-stone-500 border border-dashed border-stone-400 dark:border-stone-700 rounded-xs flex flex-col items-center justify-center gap-2">
                  <span className="text-2xl">📦</span>
                  <p className="text-stone-700 dark:text-stone-300 font-bold">
                    '{searchQuery}' 레시피를 찾을 수 없습니다.
                  </p>
                  <span className="text-[10px] text-stone-400">
                    다른 키워드로 검색하거나 필터를 초기화하세요.
                  </span>
                  <button
                    onClick={handleClearFilters}
                    className="mt-2 px-3 py-1.5 rounded-xs bg-emerald-600 text-white font-bold text-xs mc-btn cursor-pointer"
                  >
                    [ ↺ 전체 레시피 보기 ]
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: 3x3 Pixel Crafting Grid & In-depth Lore */}
          <div className="lg:col-span-8 flex flex-col space-y-4">
            
            {activeRecipe ? (
              <>
                {/* Active Recipe Banner */}
                <div className="p-4 rounded-xs bg-stone-900 text-white border-2 border-stone-700 mc-slot flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-minecraft font-bold px-2 py-0.5 rounded-xs bg-emerald-700 text-white">
                        {activeRecipe.category === 'combat' ? '전투 무기' : activeRecipe.category === 'survival' ? '생존 회복' : activeRecipe.category === 'mobility' ? '기동 비행' : '탐사 도구'}
                      </span>
                      <span className="text-xs text-yellow-400 font-minecraft font-bold">
                        ★ {activeRecipe.rarity} 등급
                      </span>
                    </div>
                    <h3 className="text-xl font-bold font-minecraft text-yellow-300">
                      {activeRecipe.name}
                    </h3>
                    <span className="text-xs text-stone-400 font-minecraft">
                      {activeRecipe.englishName}
                    </span>
                  </div>

                  <div className="px-3 py-1.5 rounded-xs bg-stone-950 border border-stone-700 font-minecraft text-xs text-emerald-400 self-start sm:self-auto">
                    필요 시설: {activeRecipe.stationName.split('(')[0]}
                  </div>
                </div>

                {/* 3x3 Pixel Crafting Table GUI Grid */}
                <CraftingGridPixel recipe={activeRecipe} />

                {/* Required Ingredients Checklist */}
                <div className="p-4 rounded-xs bg-stone-50 dark:bg-stone-950 border-2 border-stone-300 dark:border-stone-800 mc-slot">
                  <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 font-minecraft block mb-2">
                    📦 필요 조합 재료 (Materials Required)
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {activeRecipe.ingredients.map((ing) => (
                      <div
                        key={ing.name}
                        className="p-2 rounded-xs bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700 mc-slot flex items-center justify-between text-xs font-minecraft"
                      >
                        <div className="flex items-center gap-1.5">
                          <span className="text-sm">{ing.pixelIcon}</span>
                          <span className="text-stone-800 dark:text-stone-200 truncate">{ing.name}</span>
                        </div>
                        <span className="text-emerald-600 dark:text-emerald-400 font-bold ml-1">
                          x{ing.count}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* In-game Crafting Tip & Exploration Lore */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3.5 rounded-xs bg-amber-50 dark:bg-stone-950 border border-amber-300 dark:border-stone-800 mc-slot">
                    <span className="text-amber-800 dark:text-amber-400 font-bold font-minecraft block mb-1">
                      📜 [조합 팁 & 배치법]
                    </span>
                    <p className="text-stone-700 dark:text-stone-300 leading-relaxed font-normal">
                      {activeRecipe.craftingTip}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xs bg-sky-50 dark:bg-stone-950 border border-sky-300 dark:border-stone-800 mc-slot">
                    <span className="text-sky-800 dark:text-sky-400 font-bold font-minecraft block mb-1">
                      ⚔ [실전 모험 활용도]
                    </span>
                    <p className="text-stone-700 dark:text-stone-300 leading-relaxed font-normal">
                      {activeRecipe.description}
                    </p>
                  </div>
                </div>
              </>
            ) : (
              <div className="p-12 text-center text-stone-500 font-minecraft flex flex-col items-center justify-center gap-2">
                <span className="text-3xl">🔍</span>
                <p className="font-bold text-sm">표시할 레시피가 없습니다.</p>
                <button
                  onClick={handleClearFilters}
                  className="mt-2 px-4 py-2 rounded-xs bg-emerald-600 text-white font-bold text-xs mc-btn cursor-pointer"
                >
                  검색 초기화
                </button>
              </div>
            )}

          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t-2 border-stone-300 dark:border-stone-800 bg-stone-200 dark:bg-stone-950 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-[11px] font-minecraft text-stone-600 dark:text-stone-400">
            💡 Tip: 작업대(Crafting Table)는 나무 판자 4개로 2x2 제작창에서 조합합니다.
          </span>
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2 rounded-xs bg-stone-300 dark:bg-stone-800 hover:bg-stone-400 dark:hover:bg-stone-700 text-stone-900 dark:text-stone-100 text-xs font-bold transition-transform cursor-pointer border border-stone-400 dark:border-stone-600 mc-btn font-minecraft"
          >
            [ 도감 닫기 (ESC) ]
          </button>
        </div>

      </div>
    </div>
  );
};
