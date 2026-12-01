import React, { useState, useEffect } from 'react';
import { MINECRAFT_MOBS_DATA, MobInfo, MobDimension } from '../data/minecraftMobsData';
import { MobPixelAvatar } from './MobPixelAvatar';
import { MonsterDetailModal } from './MonsterDetailModal';
import { playMobSound, subscribeToMobSound, stopMobSound, getMobSoundMeta } from '../utils/minecraftSoundEffects';
import { Heart, ChevronRight, ChevronDown, ChevronUp, Volume2, VolumeX } from 'lucide-react';

type MobCategoryFilter = 'all' | 'hostile' | 'bosses' | 'neutral' | 'passive' | 'entity';

interface MonsterBestiarySectionProps {
  onSelectMob?: (mob: MobInfo) => void;
  onOpenRecipe?: (recipeId: string) => void;
}

const MOBS_PAGE_SIZE = 16;

export const MonsterBestiarySection: React.FC<MonsterBestiarySectionProps> = ({
  onSelectMob,
  onOpenRecipe,
}) => {
  const [localSelectedMob, setLocalSelectedMob] = useState<MobInfo | null>(null);
  const [activeCategory, setActiveCategory] = useState<MobCategoryFilter>('all');
  const [activeDimension, setActiveDimension] = useState<'all' | MobDimension>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState<number>(MOBS_PAGE_SIZE);
  const [hoverSoundEnabled, setHoverSoundEnabled] = useState(false);
  const [activeSoundMobId, setActiveSoundMobId] = useState<string | null>(null);

  // Reset pagination when filter/search criteria change
  useEffect(() => {
    setVisibleCount(MOBS_PAGE_SIZE);
  }, [activeCategory, activeDimension, searchQuery]);

  // Subscribe to global active mob sound playback
  useEffect(() => {
    const unsubscribe = subscribeToMobSound((mobId) => {
      setActiveSoundMobId(mobId);
    });
    return () => {
      unsubscribe();
      stopMobSound();
    };
  }, []);

  const handleMobCardOpen = (mob: MobInfo) => {
    if (onSelectMob) {
      onSelectMob(mob);
    } else {
      setLocalSelectedMob(mob);
    }
  };

  const isFriendlyOrEntity = (mob: MobInfo) =>
    mob.category.includes('중립') || mob.category.includes('우호') || mob.category.includes('특수 엔티티');

  const categoryCounts = {
    all: MINECRAFT_MOBS_DATA.length,
    hostile: MINECRAFT_MOBS_DATA.filter((m) => !isFriendlyOrEntity(m)).length,
    bosses: MINECRAFT_MOBS_DATA.filter((m) => m.category.includes('보스') || m.category.includes('엘리트')).length,
    neutral: MINECRAFT_MOBS_DATA.filter((m) => m.category.includes('중립')).length,
    passive: MINECRAFT_MOBS_DATA.filter((m) => m.category.includes('우호')).length,
    entity: MINECRAFT_MOBS_DATA.filter((m) => m.category.includes('특수 엔티티')).length,
  };

  const filteredMobs = MINECRAFT_MOBS_DATA.filter((mob) => {
    const matchesCategory =
      activeCategory === 'all'
        ? true
        : activeCategory === 'hostile'
        ? !isFriendlyOrEntity(mob)
        : activeCategory === 'bosses'
        ? mob.category.includes('보스') || mob.category.includes('엘리트')
        : activeCategory === 'neutral'
        ? mob.category.includes('중립')
        : activeCategory === 'passive'
        ? mob.category.includes('우호')
        : mob.category.includes('특수 엔티티');

    const matchesDimension = activeDimension === 'all' ? true : mob.dimension === activeDimension;

    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !q ||
      mob.name.toLowerCase().includes(q) ||
      mob.englishName.toLowerCase().includes(q) ||
      mob.habitat.toLowerCase().includes(q) ||
      mob.summary.toLowerCase().includes(q) ||
      mob.drops.some((d) => d.name.toLowerCase().includes(q)) ||
      (mob.soundLabel && mob.soundLabel.toLowerCase().includes(q));

    return matchesCategory && matchesDimension && matchesSearch;
  });

  const visibleMobs = filteredMobs.slice(0, visibleCount);
  const hasMoreMobs = filteredMobs.length > visibleCount;

  const handlePlaySound = (mobId: string, isHover = false) => {
    playMobSound(mobId, isHover);
  };

  const currentPlayingMeta = activeSoundMobId ? getMobSoundMeta(activeSoundMobId) : null;
  const currentPlayingMob = activeSoundMobId ? MINECRAFT_MOBS_DATA.find((m) => m.id === activeSoundMobId) : null;

  const getCategoryBadgeStyle = (category: string) => {
    if (category.includes('보스')) return 'bg-purple-900 text-purple-200 border border-purple-500/70';
    if (category.includes('엘리트')) return 'bg-red-900 text-red-200 border border-red-500/70';
    if (category.includes('중립')) return 'bg-sky-900 text-sky-200 border border-sky-500/70';
    if (category.includes('우호')) return 'bg-emerald-900 text-emerald-200 border border-emerald-500/70';
    if (category.includes('특수 엔티티')) return 'bg-indigo-900 text-indigo-200 border border-indigo-400/70';
    return 'bg-stone-800 text-stone-300 border border-stone-600';
  };

  return (
    <section id="monsters" className="w-full py-16 md:py-24 backdrop-soft-blur bg-white/70 dark:bg-slate-950/55 text-stone-900 dark:text-stone-100 border-b-2 border-stone-300 dark:border-indigo-950/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-red-600 dark:text-red-400 mb-2 font-minecraft">
              <span>◆ [CHAPTER 03] 전 몹 & 엔티티 통합 백과사전</span>
              <span aria-hidden="true" className="text-stone-400 dark:text-stone-600">·</span>
              <span>{MINECRAFT_MOBS_DATA.length} JAVA MOBS & ENTITIES · SOUND SYNTHESIS</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-stone-950 dark:text-white mb-2 font-minecraft" style={{ textWrap: 'balance' }}>
              적대 몹부터 동반자·주민·특수 엔티티까지 통합 도감
            </h2>
            <p className="text-stone-700 dark:text-stone-300 text-sm sm:text-base max-w-2xl font-normal">
              보스·적대적 몬스터는 물론 철/구리 골렘, 알레이, 해피 가스트, 앵무조개, 주민, 엔드 수정, 경험치 오브 등 
              자바 에디션 26.3 기준 {MINECRAFT_MOBS_DATA.length}종 몹 & 엔티티와 시그니처 사운드를 한곳에서 탐색하세요.
            </p>
          </div>

          {/* Quick Search Input */}
          <div className="w-full md:w-80">
            <div className="relative mc-slot rounded-sm overflow-hidden border-2 border-stone-400 dark:border-stone-700 bg-stone-50 dark:bg-stone-900">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="/entity 검색 (이름, 사운드, 아이템)..."
                aria-label="몹 및 엔티티 검색"
                className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-transparent text-stone-900 dark:text-white placeholder-stone-500 focus:outline-none font-minecraft"
              />
              <span className="absolute right-3 top-2.5 text-stone-400 text-xs font-minecraft select-none">
                [TAB]
              </span>
            </div>
          </div>
        </div>

        {/* Filter Row 1: Category / Disposition Filter + Sound Hover Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 backdrop-soft-blur bg-stone-200/90 dark:bg-stone-900/90 rounded-sm border-2 border-stone-400 dark:border-stone-700 shadow-md">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-3 py-1.5 text-xs font-minecraft font-bold rounded-xs transition-transform cursor-pointer mc-btn ${
                activeCategory === 'all'
                  ? 'bg-stone-900 dark:bg-white text-white dark:text-stone-950 border border-stone-600 shadow-xs'
                  : 'bg-stone-300 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-400 dark:hover:bg-stone-700'
              }`}
            >
              전체 통합 ({categoryCounts.all})
            </button>
            <button
              onClick={() => setActiveCategory('hostile')}
              className={`px-3 py-1.5 text-xs font-minecraft font-bold rounded-xs transition-transform cursor-pointer mc-btn ${
                activeCategory === 'hostile'
                  ? 'bg-red-600 text-white border border-red-400 shadow-xs'
                  : 'bg-stone-300 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-400 dark:hover:bg-stone-700'
              }`}
            >
              적대적 몬스터 ({categoryCounts.hostile})
            </button>
            <button
              onClick={() => setActiveCategory('bosses')}
              className={`px-3 py-1.5 text-xs font-minecraft font-bold rounded-xs transition-transform cursor-pointer mc-btn ${
                activeCategory === 'bosses'
                  ? 'bg-purple-600 text-white border border-purple-400 shadow-xs'
                  : 'bg-stone-300 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-400 dark:hover:bg-stone-700'
              }`}
            >
              ★ 보스 & 엘리트 ({categoryCounts.bosses})
            </button>
            <button
              onClick={() => setActiveCategory('neutral')}
              className={`px-3 py-1.5 text-xs font-minecraft font-bold rounded-xs transition-transform cursor-pointer mc-btn ${
                activeCategory === 'neutral'
                  ? 'bg-sky-600 text-white border border-sky-400 shadow-xs'
                  : 'bg-stone-300 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-400 dark:hover:bg-stone-700'
              }`}
            >
              중립 & 동반자 ({categoryCounts.neutral})
            </button>
            <button
              onClick={() => setActiveCategory('passive')}
              className={`px-3 py-1.5 text-xs font-minecraft font-bold rounded-xs transition-transform cursor-pointer mc-btn ${
                activeCategory === 'passive'
                  ? 'bg-emerald-600 text-white border border-emerald-400 shadow-xs'
                  : 'bg-stone-300 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-400 dark:hover:bg-stone-700'
              }`}
            >
              우호 & 주민 ({categoryCounts.passive})
            </button>
            <button
              onClick={() => setActiveCategory('entity')}
              className={`px-3 py-1.5 text-xs font-minecraft font-bold rounded-xs transition-transform cursor-pointer mc-btn ${
                activeCategory === 'entity'
                  ? 'bg-indigo-600 text-white border border-indigo-400 shadow-xs'
                  : 'bg-stone-300 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-400 dark:hover:bg-stone-700'
              }`}
            >
              특수 엔티티 ({categoryCounts.entity})
            </button>
          </div>

          {/* Sound Hover Option Button */}
          <button
            onClick={() => setHoverSoundEnabled(!hoverSoundEnabled)}
            className={`px-3.5 py-2 rounded-xs border text-xs font-minecraft font-bold flex items-center gap-2 transition-all mc-btn cursor-pointer ${
              hoverSoundEnabled
                ? 'bg-amber-600/90 text-white border-amber-400 shadow-sm'
                : 'bg-stone-300 dark:bg-stone-800 text-stone-700 dark:text-stone-300 border-stone-400 dark:border-stone-600'
            }`}
            title="사운드 버튼에 마우스를 올렸을 때 몹 고유 사운드를 자동 재생할지 설정합니다 (기본: 클릭 시 재생)"
          >
            {hoverSoundEnabled ? <Volume2 className="w-3.5 h-3.5 text-yellow-300 animate-pulse" /> : <VolumeX className="w-3.5 h-3.5 text-stone-400" />}
            <span>[버튼 호버 자동 재생: {hoverSoundEnabled ? 'ON' : 'OFF'}]</span>
          </button>
        </div>

        {/* Filter Row 2: Dimension Sub-Filter */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex flex-wrap items-center gap-1.5 text-xs font-minecraft">
            <span className="text-stone-500 dark:text-stone-400 mr-1 font-bold">차원 필터:</span>
            {(
              [
                { id: 'all', label: '전 차원' },
                { id: 'overworld', label: '오버월드' },
                { id: 'nether', label: '네더' },
                { id: 'the_end', label: '디 엔드' },
                { id: 'trials', label: '시련 & 최신 드롭' },
              ] as const
            ).map((dim) => (
              <button
                key={dim.id}
                onClick={() => setActiveDimension(dim.id)}
                className={`px-2.5 py-1 rounded-xs border transition-colors cursor-pointer ${
                  activeDimension === dim.id
                    ? 'bg-emerald-600 text-white border-emerald-400 font-bold'
                    : 'bg-stone-200/80 dark:bg-stone-900/80 text-stone-600 dark:text-stone-300 border-stone-300 dark:border-stone-700 hover:border-emerald-500'
                }`}
              >
                {dim.label}
              </button>
            ))}
          </div>
          <span className="text-xs font-minecraft text-stone-500 dark:text-stone-400">
            표시 중: <strong className="text-stone-900 dark:text-white">{visibleMobs.length}</strong> / {filteredMobs.length}종
          </span>
        </div>

        {/* Live Audio Playback Banner (Active Sound Status) */}
        {activeSoundMobId && currentPlayingMeta && currentPlayingMob && (
          <div className="mb-6 p-3 rounded-sm bg-amber-500/15 border-2 border-amber-500 text-amber-900 dark:text-amber-200 flex items-center justify-between text-xs font-minecraft animate-in fade-in duration-150 shadow-md">
            <div className="flex items-center gap-2.5">
              <div className="w-6 h-6 rounded-xs bg-amber-600 text-white flex items-center justify-center text-sm shadow-xs animate-bounce">
                {currentPlayingMeta.icon}
              </div>
              <div>
                <span className="font-bold text-amber-700 dark:text-amber-400">
                  🔊 사운드 재생 중: [{currentPlayingMob.name}]
                </span>
                <span className="mx-1 text-stone-400">·</span>
                <span className="font-semibold">{currentPlayingMob.soundLabel || currentPlayingMeta.label}</span>
                <span className="ml-2 text-stone-600 dark:text-stone-300 italic">
                  "{currentPlayingMob.soundQuote || currentPlayingMeta.quote}"
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1 text-amber-600 dark:text-amber-400 text-sm font-bold">
              <span className="inline-block w-1 h-3 bg-amber-500 animate-pulse" />
              <span className="inline-block w-1 h-5 bg-amber-500 animate-pulse delay-75" />
              <span className="inline-block w-1 h-3.5 bg-amber-500 animate-pulse delay-150" />
            </div>
          </div>
        )}

        {/* Mob & Entity Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {visibleMobs.map((mob) => {
            const isPlaying = activeSoundMobId === mob.id;
            const soundMeta = getMobSoundMeta(mob.id);
            const friendly = isFriendlyOrEntity(mob);
            const isEntity = mob.category.includes('특수 엔티티');

            return (
              <div
                key={mob.id}
                role="button"
                tabIndex={0}
                onClick={() => handleMobCardOpen(mob)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleMobCardOpen(mob);
                  }
                }}
                aria-label={`${mob.name} 상세 정보 보기`}
                className={`p-4 rounded-sm backdrop-soft-blur bg-white/95 dark:bg-stone-900/95 border-2 transition-all cursor-pointer flex flex-col justify-between group shadow-md mc-advancement focus:outline-none focus:ring-2 focus:ring-emerald-400 ${
                  isPlaying
                    ? 'border-amber-500 ring-2 ring-amber-400/50 scale-[1.02]'
                    : isEntity
                    ? 'border-stone-300 dark:border-stone-700 hover:border-indigo-500 hover:scale-[1.02]'
                    : friendly
                    ? 'border-stone-300 dark:border-stone-700 hover:border-emerald-500 hover:scale-[1.02]'
                    : 'border-stone-300 dark:border-stone-700 hover:border-red-500 hover:scale-[1.02]'
                }`}
              >
                <div>
                  {/* Header: Pixel Avatar + Name & HP */}
                  <div className="flex items-center gap-3 mb-2.5">
                    <div className="shrink-0 p-1 bg-stone-100 dark:bg-stone-950 border border-stone-300 dark:border-stone-700 rounded-xs mc-slot group-hover:scale-110 transition-transform">
                      <MobPixelAvatar type={mob.pixelArtType} size="md" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className={`text-[9px] font-minecraft font-bold px-1.5 py-0.5 rounded-xs truncate ${getCategoryBadgeStyle(mob.category)}`}>
                          {mob.category.includes('특수 엔티티') ? '엔티티' : mob.category.split(' ')[0]}
                        </span>
                        <span className="text-[10px] text-stone-500 font-minecraft shrink-0">
                          {mob.dimension === 'overworld' ? '지상' : mob.dimension === 'nether' ? '네더' : mob.dimension === 'the_end' ? '엔드' : '시련'}
                        </span>
                      </div>

                      <h3 className="text-sm font-bold font-minecraft text-stone-900 dark:text-white truncate mt-0.5">
                        {mob.name}
                      </h3>
                      
                      {/* HP heart badge */}
                      <div className="flex items-center gap-1 text-[10px] font-minecraft text-red-600 dark:text-red-400 font-bold">
                        <Heart className="w-2.5 h-2.5 fill-red-500 text-red-500" />
                        <span>{isEntity ? `내구/HP ${mob.health}` : `${mob.health} HP`}</span>
                      </div>
                    </div>
                  </div>

                  {/* Mob Signature Sound Effect Button (hover playback restricted strictly to this button when enabled) */}
                  <div className="mb-2.5">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handlePlaySound(mob.id, false);
                      }}
                      onMouseEnter={(e) => {
                        e.stopPropagation();
                        if (hoverSoundEnabled) {
                          handlePlaySound(mob.id, true);
                        }
                      }}
                      className={`w-full py-1.5 px-2 rounded-xs flex items-center justify-between text-[10px] font-minecraft transition-all mc-btn cursor-pointer ${
                        isPlaying
                          ? 'bg-amber-600 text-white border border-amber-300 shadow-sm'
                          : 'bg-stone-200 dark:bg-stone-800 text-stone-800 dark:text-stone-200 border border-stone-300 dark:border-stone-700 hover:bg-amber-100 dark:hover:bg-amber-950/40 hover:border-amber-500'
                      }`}
                      title={`클릭하여 ${mob.name} 사운드 재생`}
                    >
                      <div className="flex items-center gap-1.5 min-w-0">
                        <Volume2 className={`w-3.5 h-3.5 shrink-0 ${isPlaying ? 'text-yellow-300 animate-pulse' : 'text-stone-500'}`} />
                        <span className="truncate font-bold">
                          {mob.soundLabel || soundMeta.label}
                        </span>
                      </div>
                      <div className="shrink-0 flex items-center gap-1 text-[9px]">
                        {isPlaying ? (
                          <span className="flex items-center gap-0.5 text-yellow-200 font-bold">
                            <span className="inline-block w-1 h-2 bg-yellow-300 animate-pulse" />
                            <span className="inline-block w-1 h-3 bg-yellow-300 animate-pulse delay-75" />
                            <span className="inline-block w-1 h-2 bg-yellow-300 animate-pulse delay-150" />
                            <span className="ml-0.5">재생 중</span>
                          </span>
                        ) : (
                          <span className="text-stone-500 dark:text-stone-400 group-hover:text-amber-600 dark:group-hover:text-amber-400">
                            ▶ 듣기
                          </span>
                        )}
                      </div>
                    </button>
                  </div>

                  {/* Summary Lore snippet */}
                  <p className="text-[11px] text-stone-600 dark:text-stone-300 leading-relaxed line-clamp-2 mb-2.5 font-normal">
                    {mob.summary}
                  </p>

                  {/* Quick Highlight preview */}
                  <div className={`p-2 rounded-xs mc-slot text-[10px] mb-2.5 border ${
                    friendly
                      ? 'bg-emerald-50/80 dark:bg-stone-950 border-emerald-300 dark:border-stone-800'
                      : 'bg-amber-50/80 dark:bg-stone-950 border-amber-300 dark:border-stone-800'
                  }`}>
                    <strong className={`block font-minecraft mb-0.5 ${
                      friendly
                        ? 'text-emerald-800 dark:text-emerald-400'
                        : 'text-amber-800 dark:text-amber-400'
                    }`}>
                      {friendly ? '💡 핵심 활용 & 상호작용' : '🎯 핵심 약점'}
                    </strong>
                    <span className="text-stone-700 dark:text-stone-300 line-clamp-1">
                      {mob.weaknesses[0]?.split(':')[0] || '상세 정보'}
                    </span>
                  </div>
                </div>

                {/* Card Footer: Drops & Trigger */}
                <div className="pt-2 border-t border-stone-200 dark:border-stone-800 flex items-center justify-between text-[11px] font-minecraft">
                  <div className="flex items-center gap-1 text-stone-600 dark:text-stone-400 truncate max-w-[130px]">
                    <span>{friendly ? '핵심:' : '드롭:'}</span>
                    <span className="font-bold text-stone-800 dark:text-stone-200 truncate">
                      {mob.drops[0]?.name}
                    </span>
                  </div>

                  <span className={`font-bold group-hover:underline flex items-center gap-0.5 shrink-0 ${
                    isEntity
                      ? 'text-indigo-600 dark:text-indigo-400'
                      : friendly
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-red-600 dark:text-red-400'
                  }`}>
                    <span>{friendly ? '상세정보' : '공략집'}</span>
                    <ChevronRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Pagination Controls */}
        {filteredMobs.length > MOBS_PAGE_SIZE && (
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {hasMoreMobs ? (
              <>
                <button
                  onClick={() => setVisibleCount((prev) => prev + MOBS_PAGE_SIZE)}
                  className="px-5 py-2.5 rounded-sm bg-red-600 hover:bg-red-500 text-white border-2 border-red-400 font-minecraft text-xs font-bold flex items-center gap-2 mc-btn shadow-md cursor-pointer"
                >
                  <span>+{Math.min(MOBS_PAGE_SIZE, filteredMobs.length - visibleCount)}개 더 보기 ({visibleCount} / {filteredMobs.length})</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setVisibleCount(filteredMobs.length)}
                  className="px-4 py-2.5 rounded-sm bg-stone-200 dark:bg-stone-800 hover:bg-stone-300 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-200 border border-stone-400 dark:border-stone-600 font-minecraft text-xs font-bold mc-btn cursor-pointer"
                >
                  전체 모두 펼치기 ({filteredMobs.length})
                </button>
              </>
            ) : (
              <button
                onClick={() => setVisibleCount(MOBS_PAGE_SIZE)}
                className="px-5 py-2.5 rounded-sm bg-stone-200 dark:bg-stone-800 hover:bg-stone-300 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-200 border border-stone-400 dark:border-stone-600 font-minecraft text-xs font-bold flex items-center gap-2 mc-btn cursor-pointer"
              >
                <span>16개만 간략히 보기</span>
                <ChevronUp className="w-4 h-4" />
              </button>
            )}
          </div>
        )}

        {filteredMobs.length === 0 && (
          <div className="text-center py-12 text-stone-500 font-minecraft">
            검색 결과와 일치하는 몹 또는 엔티티가 없습니다.
          </div>
        )}

      </div>

      {/* Standalone Fallback Mob Detail Modal (when not lifted to App) */}
      {!onSelectMob && (
        <MonsterDetailModal
          mob={localSelectedMob}
          onClose={() => setLocalSelectedMob(null)}
          onOpenRecipe={onOpenRecipe}
        />
      )}
    </section>
  );
};
