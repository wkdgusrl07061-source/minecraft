import React, { useState } from 'react';
import { STRUCTURES_DATA, StructureInfo } from '../data/minecraftAdventureData';
import { Skull, Key, Sparkles, ChevronRight, Swords, Compass, Shield } from 'lucide-react';

interface DungeonsSectionProps {
  onSelectStructure: (structure: StructureInfo) => void;
}

export const DungeonsSection: React.FC<DungeonsSectionProps> = ({ onSelectStructure }) => {
  const [selectedDimension, setSelectedDimension] = useState<'all' | 'overworld' | 'nether' | 'the_end'>('all');

  const filteredStructures = STRUCTURES_DATA.filter(
    (s) => selectedDimension === 'all' || s.dimension === selectedDimension
  );

  return (
    <section id="dungeons" className="w-full py-16 md:py-24 backdrop-soft-blur bg-white/70 dark:bg-slate-950/55 text-stone-900 dark:text-stone-100 border-b-2 border-stone-300 dark:border-indigo-950/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-amber-700 dark:text-amber-400 mb-2 font-minecraft">
              <span>◆ [CHAPTER 04] 고위험 던전 & 전설의 유적</span>
              <span aria-hidden="true" className="text-stone-400 dark:text-stone-600">·</span>
              <span>DUNGEONS & ANCIENT STRONGHOLDS</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-stone-950 dark:text-white mb-2 font-minecraft" style={{ textWrap: 'balance' }}>
              목숨을 건 탐험과 최고 등급의 전리품
            </h2>
            <p className="text-stone-700 dark:text-stone-300 text-sm sm:text-base max-w-2xl font-normal">
              마인크래프트의 던전들은 무작정 돌진하는 자에게 죽음을, 치밀하게 장비를 준비한 모험가에게는 
              비행의 날개와 최강의 무기, 영구적인 부활의 기적을 선사합니다.
            </p>
          </div>

          {/* Dimension filter: Minecraft 3D Beveled Buttons */}
          <div className="flex items-center gap-2 p-1.5 backdrop-soft-blur bg-stone-200/90 dark:bg-stone-950/90 rounded-sm border-2 border-stone-400 dark:border-stone-700 shadow-md">
            <button
              onClick={() => setSelectedDimension('all')}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-sm mc-btn transition-transform cursor-pointer whitespace-nowrap font-minecraft ${
                selectedDimension === 'all'
                  ? 'bg-amber-600 text-white border-2 border-amber-400 shadow-sm'
                  : 'bg-stone-300 dark:bg-stone-800 text-stone-800 dark:text-stone-200 hover:bg-stone-400 dark:hover:bg-stone-700 border border-stone-400 dark:border-stone-600'
              }`}
            >
              전체 ({STRUCTURES_DATA.length})
            </button>
            <button
              onClick={() => setSelectedDimension('overworld')}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-sm mc-btn transition-transform cursor-pointer whitespace-nowrap font-minecraft ${
                selectedDimension === 'overworld'
                  ? 'bg-amber-600 text-white border-2 border-amber-400 shadow-sm'
                  : 'bg-stone-300 dark:bg-stone-800 text-stone-800 dark:text-stone-200 hover:bg-stone-400 dark:hover:bg-stone-700 border border-stone-400 dark:border-stone-600'
              }`}
            >
              오버월드
            </button>
            <button
              onClick={() => setSelectedDimension('nether')}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-sm mc-btn transition-transform cursor-pointer whitespace-nowrap font-minecraft ${
                selectedDimension === 'nether'
                  ? 'bg-amber-600 text-white border-2 border-amber-400 shadow-sm'
                  : 'bg-stone-300 dark:bg-stone-800 text-stone-800 dark:text-stone-200 hover:bg-stone-400 dark:hover:bg-stone-700 border border-stone-400 dark:border-stone-600'
              }`}
            >
              네더
            </button>
            <button
              onClick={() => setSelectedDimension('the_end')}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-sm mc-btn transition-transform cursor-pointer whitespace-nowrap font-minecraft ${
                selectedDimension === 'the_end'
                  ? 'bg-amber-600 text-white border-2 border-amber-400 shadow-sm'
                  : 'bg-stone-300 dark:bg-stone-800 text-stone-800 dark:text-stone-200 hover:bg-stone-400 dark:hover:bg-stone-700 border border-stone-400 dark:border-stone-600'
              }`}
            >
              엔드
            </button>
          </div>
        </div>

        {/* Structures Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStructures.map((structure) => {
            const isDeadly = structure.dangerRating === '치명적' || structure.dangerRating === '매우 위험';

            return (
              <div
                key={structure.id}
                className="rounded-sm backdrop-soft-blur bg-white/95 dark:bg-stone-900/95 border-2 border-stone-300 dark:border-stone-700 mc-advancement overflow-hidden hover:border-amber-500 transition-all flex flex-col justify-between group shadow-md"
              >
                <div>
                  {/* Image header if available */}
                  {structure.image ? (
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-stone-100 dark:bg-stone-950 border-b-2 border-stone-300 dark:border-stone-700">
                      <img
                        src={structure.image}
                        alt={structure.name}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/30 to-transparent" />
                      
                      {/* Danger rating tag */}
                      <div className="absolute top-3 right-3 px-2.5 py-1 rounded-sm bg-stone-950/90 border border-stone-600 mc-slot text-xs font-minecraft font-bold flex items-center gap-1.5 shadow-sm">
                        <Skull className={`w-3.5 h-3.5 ${isDeadly ? 'text-red-400 drop-shadow-[0_0_3px_rgba(239,68,68,0.8)]' : 'text-amber-400'}`} />
                        <span className={isDeadly ? 'text-red-400' : 'text-amber-400'}>위험: {structure.dangerRating}</span>
                      </div>

                      <div className="absolute bottom-3 left-4 right-4">
                        <span className="text-[11px] font-minecraft text-amber-400 font-bold block">
                          [{structure.dimension === 'overworld' ? '오버월드 던전' : structure.dimension === 'nether' ? '네더 요새' : '엔드 공허 유적'}]
                        </span>
                        <h3 className="text-lg font-bold text-white leading-tight font-minecraft drop-shadow-sm">{structure.name}</h3>
                      </div>
                    </div>
                  ) : (
                    <div className="p-5 pb-3 border-b-2 border-stone-300 dark:border-stone-700 bg-stone-100/90 dark:bg-stone-900/90">
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-[11px] font-minecraft font-bold text-amber-700 dark:text-amber-400">
                          [{structure.dimension === 'overworld' ? '오버월드' : structure.dimension === 'nether' ? '네더' : '엔드'}] · {structure.addedVersion}
                        </span>
                        <div className="text-xs font-minecraft font-bold flex items-center gap-1">
                          <Skull className={`w-3.5 h-3.5 ${isDeadly ? 'text-red-600 dark:text-red-400' : 'text-amber-600 dark:text-amber-400'}`} />
                          <span className={isDeadly ? 'text-red-600 dark:text-red-400' : 'text-amber-600 dark:text-amber-400'}>{structure.dangerRating}</span>
                        </div>
                      </div>
                      <h3 className="text-lg font-bold text-stone-900 dark:text-white font-minecraft">{structure.name}</h3>
                      <span className="text-xs text-stone-500 dark:text-stone-400 font-minecraft">{structure.englishName}</span>
                    </div>
                  )}

                  {/* Body Info */}
                  <div className="p-5 space-y-4">
                    <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed line-clamp-2">
                      {structure.description}
                    </p>

                    {/* Threat & Exclusive Loot in Minecraft Slots */}
                    <div className="space-y-3 pt-3 border-t border-stone-200 dark:border-stone-800 text-xs">
                      <div>
                        <span className="text-stone-500 dark:text-stone-400 font-bold font-minecraft block mb-1 text-[11px]">
                          💀 보스 및 주요 위협
                        </span>
                        <div className="p-2 rounded-sm bg-red-50/80 dark:bg-red-950/30 border border-red-300 dark:border-red-900 mc-slot text-red-900 dark:text-red-300 font-minecraft text-xs font-semibold">
                          {structure.bossOrMainThreat}
                        </div>
                      </div>

                      <div>
                        <span className="text-stone-500 dark:text-stone-400 font-bold font-minecraft block mb-1.5 text-[11px]">
                          🏆 던전 독점 전리품 (Loot Table)
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {structure.exclusiveLoot.map((loot) => (
                            <span
                              key={loot}
                              className="px-2 py-0.5 rounded-sm bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 mc-slot text-amber-900 dark:text-amber-300 font-minecraft text-[11px] font-semibold"
                            >
                              ★ {loot}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <span className="text-stone-500 dark:text-stone-400 font-bold font-minecraft block mb-1.5 text-[11px]">
                          🛡 권장 공략 장비
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {structure.recommendedEquipment.slice(0, 3).map((eq) => (
                            <span
                              key={eq}
                              className="px-2 py-0.5 rounded-sm bg-stone-100 dark:bg-stone-950 border border-stone-300 dark:border-stone-800 mc-slot text-sky-800 dark:text-sky-300 font-minecraft text-[11px]"
                            >
                              {eq}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Tactical Strategy preview in Minecraft Journal Box */}
                    <div className="p-3 rounded-sm bg-stone-100 dark:bg-stone-950 border border-stone-300 dark:border-stone-800 text-xs mc-slot">
                      <strong className="text-stone-900 dark:text-amber-400 block mb-0.5 font-minecraft text-[11px]">
                        📜 [원정대 공략 노트]
                      </strong>
                      <span className="text-stone-700 dark:text-stone-300 line-clamp-2">{structure.explorationStrategy}</span>
                    </div>
                  </div>
                </div>

                {/* Footer action: Minecraft Button */}
                <div className="p-5 pt-0">
                  <button
                    onClick={() => onSelectStructure(structure)}
                    className="w-full py-2.5 px-4 rounded-sm bg-stone-200 dark:bg-stone-800 hover:bg-amber-600 hover:text-white dark:hover:bg-amber-600 text-stone-900 dark:text-stone-100 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer border-2 border-stone-400 dark:border-stone-700 mc-btn font-minecraft"
                  >
                    <span>[ 던전 비밀 공략집 펼치기 ]</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
