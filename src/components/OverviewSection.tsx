import React from 'react';
import { Compass, Flame, Skull, Sparkles, Map, Swords, Pickaxe, Award } from 'lucide-react';
import { AdvancementTracker } from './AdvancementTracker';

export const OverviewSection: React.FC = () => {
  return (
    <section id="overview" className="w-full py-16 md:py-24 backdrop-soft-blur bg-white/60 dark:bg-slate-950/50 text-stone-900 dark:text-stone-100 border-b border-stone-200/80 dark:border-indigo-950/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-400 mb-2 font-minecraft">
            <span>◆ 01. 모험 핵심 루프 (Core Adventure Loop)</span>
            <span aria-hidden="true" className="text-stone-400 dark:text-stone-600">·</span>
            <span>전략 및 게임성 분석</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-stone-950 dark:text-white mb-4 font-minecraft" style={{ textWrap: 'balance' }}>
            왜 게이머들은 마인크래프트를 최고의 모험 RPG라 부르는가?
          </h2>
          <p className="text-stone-700 dark:text-stone-300 leading-relaxed font-normal text-sm sm:text-base">
            마인크래프트를 단지 네모난 블록을 쌓는 캐주얼 게임으로만 알고 계셨나요? 
            실제 서바이벌 모드는 장비 전손의 긴장감, 절차적으로 생성되는 미지의 지하 동굴, 
            그리고 차원을 넘나드는 장대한 원정 루프를 갖춘 정통 하드코어 어드벤처 게임입니다.
          </p>
        </div>

        {/* 4 Pillars of Adventure in Bento/Grid Style with Minecraft Advancement Theme */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          
          <div className="p-5 rounded-sm backdrop-soft-blur bg-white/85 dark:bg-stone-900/90 border-2 border-stone-300 dark:border-stone-700 mc-advancement hover:border-emerald-500/60 transition-colors flex flex-col justify-between shadow-xs">
            <div>
              <div className="w-10 h-10 rounded-sm bg-emerald-100 dark:bg-emerald-950/80 border border-emerald-500/40 mc-slot flex items-center justify-center text-emerald-700 dark:text-emerald-400 mb-4">
                <Map className="w-5 h-5" />
              </div>
              <span className="text-xs font-mono font-bold text-emerald-700 dark:text-emerald-400 font-minecraft">01. EXPANSIVE WORLD</span>
              <h3 className="text-base sm:text-lg font-bold text-stone-900 dark:text-white mt-1 mb-2 font-minecraft">무한 절차적 세계 생성</h3>
              <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed font-normal">
                지구 표면적의 약 8배에 달하는 무한 맵. 플레이어가 발을 딛는 순간마다 예측할 수 없는 깊은 협곡, 고대 유적, 설산 봉우리가 새로 생성됩니다.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-stone-200 dark:border-stone-800 text-xs text-stone-500 dark:text-stone-400 font-minecraft">
              ◆ 세상에 단 하나뿐인 시드 지형
            </div>
          </div>

          <div className="p-5 rounded-sm backdrop-soft-blur bg-white/85 dark:bg-stone-900/90 border-2 border-stone-300 dark:border-stone-700 mc-advancement hover:border-amber-500/60 transition-colors flex flex-col justify-between shadow-xs">
            <div>
              <div className="w-10 h-10 rounded-sm bg-amber-100 dark:bg-amber-950/80 border border-amber-500/40 mc-slot flex items-center justify-center text-amber-700 dark:text-amber-400 mb-4">
                <Skull className="w-5 h-5" />
              </div>
              <span className="text-xs font-mono font-bold text-amber-700 dark:text-amber-400 font-minecraft">02. HIGH RISK & REWARD</span>
              <h3 className="text-base sm:text-lg font-bold text-stone-900 dark:text-white mt-1 mb-2 font-minecraft">짜릿한 하이리스크 하이리턴</h3>
              <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed font-normal">
                사망 시 5분 안에 소지품을 회수하지 못하면 모든 장비가 소멸합니다. 용암과 워든의 위협 속에서 보물 상자를 털어올 때의 아드레날린은 타의 추종을 불허합니다.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-stone-200 dark:border-stone-800 text-xs text-stone-500 dark:text-stone-400 font-minecraft">
              ◆ 소지품 전손 위험과 구원의 나침반
            </div>
          </div>

          <div className="p-5 rounded-sm backdrop-soft-blur bg-white/85 dark:bg-stone-900/90 border-2 border-stone-300 dark:border-stone-700 mc-advancement hover:border-purple-500/60 transition-colors flex flex-col justify-between shadow-xs">
            <div>
              <div className="w-10 h-10 rounded-sm bg-purple-100 dark:bg-purple-950/80 border border-purple-500/40 mc-slot flex items-center justify-center text-purple-700 dark:text-purple-400 mb-4">
                <Flame className="w-5 h-5" />
              </div>
              <span className="text-xs font-mono font-bold text-purple-700 dark:text-purple-400 font-minecraft">03. THREE REALMS</span>
              <h3 className="text-base sm:text-lg font-bold text-stone-900 dark:text-white mt-1 mb-2 font-minecraft">3대 차원 원정 시스템</h3>
              <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed font-normal">
                오버월드의 요새를 찾아 네더의 지옥불을 통과하고, 최종 차원 엔드에서 엔더 드래곤을 격파해 전설의 비행 장비 '겉날개'를 획득하는 명확한 성장 서사.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-stone-200 dark:border-stone-800 text-xs text-stone-500 dark:text-stone-400 font-minecraft">
              ◆ 오버월드 → 네더 → 엔드 차원 이동
            </div>
          </div>

          <div className="p-5 rounded-sm backdrop-soft-blur bg-white/85 dark:bg-stone-900/90 border-2 border-stone-300 dark:border-stone-700 mc-advancement hover:border-sky-500/60 transition-colors flex flex-col justify-between shadow-xs">
            <div>
              <div className="w-10 h-10 rounded-sm bg-sky-100 dark:bg-sky-950/80 border border-sky-500/40 mc-slot flex items-center justify-center text-sky-700 dark:text-sky-400 mb-4">
                <Swords className="w-5 h-5" />
              </div>
              <span className="text-xs font-mono font-bold text-sky-700 dark:text-sky-400 font-minecraft">04. 26.3 GAME DROPS</span>
              <h3 className="text-base sm:text-lg font-bold text-stone-900 dark:text-white mt-1 mb-2 font-minecraft">최신 드롭: 유황 동굴 & 단풍 숲</h3>
              <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed font-normal">
                창백한 정원(크리킹), 구리 골렘, 가속 무기 창(Spear)과 해피 가스트 비행에 이어 26.2 유황 동굴과 26.3 단풍 숲·버려진 야영지까지 연중 지속 진화 중.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-stone-200 dark:border-stone-800 text-xs text-stone-500 dark:text-stone-400 font-minecraft">
              ◆ 26.3 Wilderness Bound 최신 반영
            </div>
          </div>

        </div>

        {/* Side-by-side Adventure Loop Progression Track (Advancement Line) */}
        <div className="p-5 sm:p-7 rounded-sm backdrop-soft-blur bg-white/90 dark:bg-stone-950/90 border-2 border-stone-300 dark:border-stone-700 mc-advancement shadow-md">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 font-minecraft">◆ ADVANCEMENT TREE // 발전 과제 트리</span>
              <h3 className="text-lg sm:text-xl font-bold text-stone-900 dark:text-white mt-0.5 font-minecraft">초보자에서 차원 지배자로 이어지는 모험의 4단계</h3>
            </div>
            <span className="text-xs text-stone-500 dark:text-stone-400 font-minecraft">권장 서바이벌 공략 로드맵</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            
            <div className="p-3.5 rounded-sm bg-stone-50/90 dark:bg-stone-900/80 border border-stone-300 dark:border-stone-700 mc-slot">
              <div className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 font-minecraft text-xs font-bold mb-1">
                <Pickaxe className="w-3.5 h-3.5" />
                <span>[목표 1] 생존 기반</span>
              </div>
              <h4 className="text-xs sm:text-sm font-bold text-stone-900 dark:text-white font-minecraft">지상 탐사 및 첫날밤</h4>
              <p className="text-xs text-stone-600 dark:text-stone-400 mt-1.5 leading-relaxed font-normal">
                나무 채집, 침대 제작, 첫 밤 생존. 인근 마을을 찾아 지도 제작자와 거래하고 지표면 난파선을 인양합니다.
              </p>
            </div>

            <div className="p-3.5 rounded-sm bg-stone-50/90 dark:bg-stone-900/80 border border-stone-300 dark:border-stone-700 mc-slot">
              <div className="flex items-center gap-1.5 text-sky-700 dark:text-sky-400 font-minecraft text-xs font-bold mb-1">
                <Compass className="w-3.5 h-3.5" />
                <span>[목표 2] 심연 채광</span>
              </div>
              <h4 className="text-xs sm:text-sm font-bold text-stone-900 dark:text-white font-minecraft">심층암 & 다이아몬드</h4>
              <p className="text-xs text-stone-600 dark:text-stone-400 mt-1.5 leading-relaxed font-normal">
                Y=-58 깊은 심층암 지대에서 다이아몬드 세트 확보. 무성한 동굴과 폐광을 거치며 인챈트대를 완성합니다.
              </p>
            </div>

            <div className="p-3.5 rounded-sm bg-stone-50/90 dark:bg-stone-900/80 border border-stone-300 dark:border-stone-700 mc-slot">
              <div className="flex items-center gap-1.5 text-amber-700 dark:text-amber-400 font-minecraft text-xs font-bold mb-1">
                <Flame className="w-3.5 h-3.5" />
                <span>[목표 3] 지옥 원정</span>
              </div>
              <h4 className="text-xs sm:text-sm font-bold text-stone-900 dark:text-white font-minecraft">네더 요새 & 바스티온</h4>
              <p className="text-xs text-stone-600 dark:text-stone-400 mt-1.5 leading-relaxed font-normal">
                흑요석 포탈로 네더 요새 진입. 블레이즈 막대와 네더 와트로 화염 저항 포션을 만들고 고대 잔해를 채굴합니다.
              </p>
            </div>

            <div className="p-3.5 rounded-sm bg-stone-50/90 dark:bg-stone-900/80 border border-stone-300 dark:border-stone-700 mc-slot">
              <div className="flex items-center gap-1.5 text-purple-700 dark:text-purple-400 font-minecraft text-xs font-bold mb-1">
                <Award className="w-3.5 h-3.5" />
                <span>[목표 4] 차원 종결</span>
              </div>
              <h4 className="text-xs sm:text-sm font-bold text-stone-900 dark:text-white font-minecraft">엔더 드래곤 & 겉날개</h4>
              <p className="text-xs text-stone-600 dark:text-stone-400 mt-1.5 leading-relaxed font-normal">
                엔더의 눈으로 지하 요새를 추적. 드래곤을 쓰러뜨리고 외곽 엔드 시티에서 겉날개를 탈환하여 자유 비행을 쟁취합니다.
              </p>
            </div>

          </div>
        </div>

        {/* In-Game Minecraft Advancement Tree Checklist & Reward System */}
        <AdvancementTracker />

      </div>
    </section>
  );
};
