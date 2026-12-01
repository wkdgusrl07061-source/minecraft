import React, { useState, useEffect } from 'react';
import { BiomeInfo, BIOMES_DATA, DIMENSIONS_DATA } from '../data/minecraftAdventureData';
import { MobInfo } from '../data/minecraftMobsData';
import { findMobByLabel } from '../utils/crossLinkHelpers';
import { useAdventureProgress } from '../context/AdventureProgressContext';
import { ChevronRight, ChevronDown, ChevronUp, Check } from 'lucide-react';

interface BiomesSectionProps {
  onSelectBiome: (biome: BiomeInfo) => void;
  onSelectMob?: (mob: MobInfo) => void;
}

const BIOMES_PAGE_SIZE = 12;

export const BiomesSection: React.FC<BiomesSectionProps> = ({ onSelectBiome, onSelectMob }) => {
  const { visitedBiomeIds, toggleBiomeVisited } = useAdventureProgress();
  const [selectedDimension, setSelectedDimension] = useState<'all' | 'overworld' | 'nether' | 'the_end'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState<number>(BIOMES_PAGE_SIZE);

  useEffect(() => {
    setVisibleCount(BIOMES_PAGE_SIZE);
  }, [selectedDimension, searchQuery]);

  const filteredBiomes = BIOMES_DATA.filter((biome) => {
    const matchesDimension = selectedDimension === 'all' || biome.dimension === selectedDimension;
    const matchesSearch = 
      biome.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      biome.englishName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      biome.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      biome.signatureMobs.some(m => m.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesDimension && matchesSearch;
  });

  const visibleBiomes = filteredBiomes.slice(0, visibleCount);
  const hasMoreBiomes = filteredBiomes.length > visibleCount;
  const activeDimensionInfo = DIMENSIONS_DATA.find(d => d.id === selectedDimension);

  const renderMinecraftHearts = (level: number) => {
    return (
      <div className="flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <span
            key={i}
            className={`inline-block text-sm font-minecraft leading-none select-none ${
              i < level
                ? level >= 5
                  ? 'text-purple-400 drop-shadow-[0_0_4px_rgba(168,85,247,0.8)]'
                  : 'text-red-500 drop-shadow-[0_0_3px_rgba(239,68,68,0.7)]'
                : 'text-stone-400 dark:text-stone-600 opacity-40'
            }`}
          >
            ♥
          </span>
        ))}
      </div>
    );
  };

  return (
    <section id="biomes" className="w-full py-16 md:py-24 backdrop-soft-blur bg-white/70 dark:bg-slate-950/55 text-stone-900 dark:text-stone-100 border-b-2 border-stone-300 dark:border-indigo-950/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-400 mb-2 font-minecraft">
              <span>◆ [CHAPTER 02] 3대 차원 및 미지의 바이옴</span>
              <span aria-hidden="true" className="text-stone-400 dark:text-stone-600">·</span>
              <span>BIOME EXPLORATION ATLAS</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-stone-950 dark:text-white mb-2 font-minecraft" style={{ textWrap: 'balance' }}>
              모험가를 유혹하는 극한의 환경과 생태계
            </h2>
            <p className="text-stone-700 dark:text-stone-300 text-sm sm:text-base max-w-2xl font-normal">
              깊은 어둠의 스컬크 진동 지대부터 끓어오르는 용암 바스티온, 끝없는 공허 위의 엔드 외곽 섬까지. 
              각 바이옴은 고유한 자원과 치명적인 위협을 품고 있습니다.
            </p>
          </div>

          {/* Search bar styled as Minecraft Command Box / Slot */}
          <div className="w-full md:w-80">
            <div className="relative mc-slot rounded-sm overflow-hidden border-2 border-stone-400 dark:border-stone-700 bg-stone-50 dark:bg-stone-900">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="/locate biome 검색 (이름, 몬스터, 자원)..."
                className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-transparent text-stone-900 dark:text-white placeholder-stone-500 focus:outline-none font-minecraft"
              />
              <span className="absolute right-3 top-2.5 text-stone-400 text-xs font-minecraft select-none">
                [F3]
              </span>
            </div>
          </div>
        </div>

        {/* Dimension Filter Tabs (Authentic Minecraft 3D Beveled Buttons) */}
        <div className="flex flex-wrap items-center gap-2 p-2 backdrop-soft-blur bg-stone-200/90 dark:bg-stone-900/90 rounded-sm border-2 border-stone-400 dark:border-stone-700 mb-8 max-w-fit shadow-md">
          <button
            onClick={() => setSelectedDimension('all')}
            className={`px-4 py-2 text-xs font-bold rounded-sm mc-btn transition-transform cursor-pointer whitespace-nowrap shrink-0 font-minecraft ${
              selectedDimension === 'all'
                ? 'bg-emerald-600 text-white border-2 border-emerald-400 shadow-sm'
                : 'bg-stone-300 dark:bg-stone-800 text-stone-800 dark:text-stone-200 hover:bg-stone-400 dark:hover:bg-stone-700 border border-stone-400 dark:border-stone-600'
            }`}
          >
            전체 차원 ({BIOMES_DATA.length})
          </button>

          <button
            onClick={() => setSelectedDimension('overworld')}
            className={`px-4 py-2 text-xs font-bold rounded-sm mc-btn transition-transform cursor-pointer whitespace-nowrap shrink-0 font-minecraft ${
              selectedDimension === 'overworld'
                ? 'bg-emerald-600 text-white border-2 border-emerald-400 shadow-sm'
                : 'bg-stone-300 dark:bg-stone-800 text-stone-800 dark:text-stone-200 hover:bg-stone-400 dark:hover:bg-stone-700 border border-stone-400 dark:border-stone-600'
            }`}
          >
            오버월드 (Overworld)
          </button>

          <button
            onClick={() => setSelectedDimension('nether')}
            className={`px-4 py-2 text-xs font-bold rounded-sm mc-btn transition-transform cursor-pointer whitespace-nowrap shrink-0 font-minecraft ${
              selectedDimension === 'nether'
                ? 'bg-amber-600 text-white border-2 border-amber-400 shadow-sm'
                : 'bg-stone-300 dark:bg-stone-800 text-stone-800 dark:text-stone-200 hover:bg-stone-400 dark:hover:bg-stone-700 border border-stone-400 dark:border-stone-600'
            }`}
          >
            네더 (The Nether)
          </button>

          <button
            onClick={() => setSelectedDimension('the_end')}
            className={`px-4 py-2 text-xs font-bold rounded-sm mc-btn transition-transform cursor-pointer whitespace-nowrap shrink-0 font-minecraft ${
              selectedDimension === 'the_end'
                ? 'bg-purple-600 text-white border-2 border-purple-400 shadow-sm'
                : 'bg-stone-300 dark:bg-stone-800 text-stone-800 dark:text-stone-200 hover:bg-stone-400 dark:hover:bg-stone-700 border border-stone-400 dark:border-stone-600'
            }`}
          >
            엔드 (The End)
          </button>
        </div>

        {/* Quick Climate Preset Chips */}
        <div className="flex flex-wrap items-center gap-1.5 mb-8 text-xs font-minecraft">
          <span className="text-stone-500 dark:text-stone-400 font-bold mr-1">🔍 빠른 탐색:</span>
          {[
            { label: '전체 보기', query: '' },
            { label: '🌸 벚나무', query: '벚나무' },
            { label: '❄️ 얼음·만년설', query: '얼음' },
            { label: '🏜️ 사막·악지', query: '사막' },
            { label: '🦇 깊은 어둠', query: '어둠' },
            { label: '🌿 무성한 동굴', query: '동굴' },
            { label: '🌳 정글·늪지', query: '정글' },
            { label: '🍄 버섯 들판', query: '버섯' },
            { label: '🔥 네더 지옥', query: '네더' },
            { label: '🌌 엔드 공허', query: '엔드' },
          ].map((chip) => (
            <button
              key={chip.label}
              onClick={() => {
                setSelectedDimension('all');
                setSearchQuery(chip.query);
              }}
              className={`px-2.5 py-1 rounded-xs border text-[11px] font-minecraft mc-btn transition-colors cursor-pointer ${
                searchQuery === chip.query
                  ? 'bg-emerald-600 text-white border-emerald-400 font-bold shadow-xs'
                  : 'bg-stone-100 dark:bg-stone-900 text-stone-700 dark:text-stone-300 border-stone-300 dark:border-stone-700 hover:border-emerald-500'
              }`}
            >
              {chip.label}
            </button>
          ))}
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="px-2 py-0.5 rounded-xs text-[10px] text-red-600 dark:text-red-400 hover:underline cursor-pointer"
            >
              [필터 해제 ✕]
            </button>
          )}
        </div>

        {/* Selected Dimension Overview Banner */}
        {activeDimensionInfo && (
          <div className="mb-8 p-5 sm:p-6 rounded-sm backdrop-soft-blur bg-white/90 dark:bg-stone-900/90 border-2 border-stone-400 dark:border-stone-700 mc-advancement flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-md">
            <div>
              <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400 mb-1 font-minecraft">
                ◆ DIMENSION DATA // {activeDimensionInfo.name}
              </div>
              <h3 className="text-lg font-bold text-stone-900 dark:text-white mb-1 font-minecraft">{activeDimensionInfo.tagline}</h3>
              <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 max-w-3xl leading-relaxed">
                {activeDimensionInfo.description}
              </p>
            </div>
            <div className="flex flex-col text-xs space-y-1.5 font-minecraft text-stone-600 dark:text-stone-400 shrink-0 border-t md:border-t-0 md:border-l-2 border-stone-300 dark:border-stone-700 pt-3 md:pt-0 md:pl-5">
              <span>스케일: <strong className="text-stone-900 dark:text-emerald-400">{activeDimensionInfo.scale}</strong></span>
              <span>고도: <strong className="text-stone-900 dark:text-amber-400">{activeDimensionInfo.heightRange}</strong></span>
              <span className="text-red-700 dark:text-red-400">위험: {activeDimensionInfo.primaryHazards}</span>
            </div>
          </div>
        )}

        {/* Biome Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleBiomes.map((biome) => {
            const isVisited = visitedBiomeIds.includes(biome.id);

            return (
            <div
              key={biome.id}
              className="rounded-sm backdrop-soft-blur bg-white/95 dark:bg-stone-900/95 border-2 border-stone-300 dark:border-stone-700 mc-advancement overflow-hidden hover:border-emerald-500 transition-all flex flex-col justify-between group shadow-md"
            >
              <div>
                {/* Visual Header */}
                {biome.image ? (
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-stone-100 dark:bg-stone-950 border-b-2 border-stone-300 dark:border-stone-700">
                    <img
                      src={biome.image}
                      alt={biome.name}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/30 to-transparent" />
                    
                    {/* Visited Toggle Pill */}
                    <button
                      type="button"
                      onClick={() => toggleBiomeVisited(biome.id)}
                      aria-pressed={isVisited}
                      className={`absolute top-3 left-3 px-2.5 py-1 rounded-sm border text-[10px] font-minecraft font-bold flex items-center gap-1 cursor-pointer transition-colors shadow-sm ${
                        isVisited
                          ? 'bg-emerald-500 text-stone-950 border-emerald-300'
                          : 'bg-stone-950/85 text-stone-300 border-stone-600 hover:border-emerald-400 hover:text-white'
                      }`}
                      title="클릭하여 탐사 대시보드 방문 상태 전환"
                    >
                      <Check className={`w-3 h-3 ${isVisited ? 'opacity-100' : 'opacity-40'}`} />
                      <span>{isVisited ? '방문 완료' : '미탐사'}</span>
                    </button>

                    {/* Minecraft Heart Danger meter overlay */}
                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-sm bg-stone-950/90 border border-stone-600 mc-slot text-xs font-minecraft flex items-center gap-1.5 shadow-sm">
                      <span className="text-stone-400 text-[10px]">위험도</span>
                      {renderMinecraftHearts(biome.dangerLevel)}
                    </div>

                    <div className="absolute bottom-3 left-4 right-4">
                      <div className="text-[11px] font-minecraft text-emerald-400 font-bold">
                        [{biome.dimension === 'overworld' ? '오버월드' : biome.dimension === 'nether' ? '네더' : '디 엔드'}]
                      </div>
                      <h3 className="text-lg font-bold text-white leading-snug font-minecraft drop-shadow-sm">{biome.name}</h3>
                    </div>
                  </div>
                ) : (
                  <div className="p-5 pb-3 border-b-2 border-stone-300 dark:border-stone-700 bg-stone-100/90 dark:bg-stone-900/90">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[11px] font-minecraft font-bold text-emerald-700 dark:text-emerald-400">
                        [{biome.dimension === 'overworld' ? '오버월드' : biome.dimension === 'nether' ? '네더' : '디 엔드'}]
                      </span>
                      <div className="flex items-center gap-1.5">
                        <span className="text-stone-500 text-[10px] font-minecraft">위험도</span>
                        {renderMinecraftHearts(biome.dangerLevel)}
                      </div>
                    </div>
                    <h3 className="text-lg font-bold text-stone-900 dark:text-white font-minecraft">{biome.name}</h3>
                    <span className="text-xs text-stone-500 dark:text-stone-400 font-minecraft">{biome.englishName}</span>
                  </div>
                )}

                {/* Content body */}
                <div className="p-5 space-y-4">
                  <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed line-clamp-2">
                    {biome.description}
                  </p>

                  {/* Minecraft Inventory Slot style tags for Mobs and Resources */}
                  <div className="space-y-3 pt-3 border-t border-stone-200 dark:border-stone-800 text-xs">
                    <div>
                      <span className="text-stone-500 dark:text-stone-400 font-bold font-minecraft block mb-1.5 text-[11px]">
                        ⚔ 서식 몬스터 & 생명체
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {biome.signatureMobs.map((mobLabel) => {
                          const linkedMob = onSelectMob ? findMobByLabel(mobLabel) : null;
                          if (linkedMob && onSelectMob) {
                            return (
                              <button
                                key={mobLabel}
                                type="button"
                                onClick={() => onSelectMob(linkedMob)}
                                title={`${linkedMob.name} 몹 백과 열기`}
                                className="px-2 py-0.5 rounded-sm bg-stone-100 dark:bg-stone-950 border border-emerald-400/60 dark:border-emerald-700/70 mc-slot text-emerald-800 dark:text-emerald-300 font-minecraft text-[11px] hover:bg-emerald-500 hover:text-stone-950 transition-colors cursor-pointer"
                              >
                                {mobLabel} ↗
                              </button>
                            );
                          }
                          return (
                            <span
                              key={mobLabel}
                              className="px-2 py-0.5 rounded-sm bg-stone-100 dark:bg-stone-950 border border-stone-300 dark:border-stone-800 mc-slot text-stone-800 dark:text-stone-300 font-minecraft text-[11px]"
                            >
                              {mobLabel}
                            </span>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <span className="text-stone-500 dark:text-stone-400 font-bold font-minecraft block mb-1.5 text-[11px]">
                        ⛏ 주요 채광 & 전리품
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {biome.keyResources.slice(0, 3).map((res) => (
                          <span
                            key={res}
                            className="px-2 py-0.5 rounded-sm bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 mc-slot text-emerald-800 dark:text-emerald-400 font-minecraft text-[11px] font-semibold"
                          >
                            {res}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Minecraft Book/Chat Styled Tip */}
                  <div className="p-3 rounded-sm bg-amber-50/90 dark:bg-stone-950 border border-amber-300 dark:border-stone-800 text-xs mc-slot">
                    <strong className="text-amber-800 dark:text-amber-400 block mb-0.5 font-minecraft text-[11px]">
                      📜 [생존 가이드]
                    </strong>
                    <span className="line-clamp-2 text-stone-700 dark:text-stone-300">{biome.survivalTip}</span>
                  </div>
                </div>
              </div>

              {/* Action button: Minecraft Beveled 3D Button */}
              <div className="p-5 pt-0">
                <button
                  onClick={() => onSelectBiome(biome)}
                  className="w-full py-2.5 px-4 rounded-sm bg-stone-200 dark:bg-stone-800 hover:bg-emerald-600 hover:text-white dark:hover:bg-emerald-600 text-stone-900 dark:text-stone-100 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer border-2 border-stone-400 dark:border-stone-700 mc-btn font-minecraft"
                >
                  <span>[ 세부 공략 도감 열기 ]</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
            );
          })}
        </div>

        {/* Pagination Controls */}
        {filteredBiomes.length > BIOMES_PAGE_SIZE && (
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 font-minecraft">
            {hasMoreBiomes && (
              <>
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + BIOMES_PAGE_SIZE)}
                  className="px-5 py-2.5 rounded-sm bg-emerald-600 hover:bg-emerald-500 text-stone-950 font-bold text-xs flex items-center gap-1.5 mc-btn border-2 border-emerald-400 cursor-pointer"
                >
                  <ChevronDown className="w-4 h-4" />
                  <span>더 많은 바이옴 보기 (남은 {filteredBiomes.length - visibleCount}종)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setVisibleCount(filteredBiomes.length)}
                  className="px-4 py-2.5 rounded-sm bg-stone-200 dark:bg-stone-800 hover:bg-stone-300 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-200 font-bold text-xs mc-btn border-2 border-stone-400 dark:border-stone-600 cursor-pointer"
                >
                  전체 {filteredBiomes.length}종 모두 펼치기
                </button>
              </>
            )}
            {visibleCount > BIOMES_PAGE_SIZE && (
              <button
                type="button"
                onClick={() => setVisibleCount(BIOMES_PAGE_SIZE)}
                className="px-4 py-2.5 rounded-sm bg-stone-200 dark:bg-stone-800 hover:bg-stone-300 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-200 font-bold text-xs flex items-center gap-1 mc-btn border-2 border-stone-400 dark:border-stone-600 cursor-pointer"
              >
                <ChevronUp className="w-4 h-4" />
                <span>12개만 간략히 보기</span>
              </button>
            )}
          </div>
        )}

        {filteredBiomes.length === 0 && (
          <div className="text-center py-12 text-stone-500 font-minecraft">
            검색 결과와 일치하는 바이옴 데이터가 없습니다.
          </div>
        )}

      </div>
    </section>
  );
};
