import React, { useState } from 'react';
import { Compass, ShieldAlert, MapPin, ArrowRight, ShoppingBag } from 'lucide-react';
import { APP_IMAGES } from '../assets/images';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const heroImageSrc = APP_IMAGES.heroAdventure;

  return (
    <section id="hero" className="relative w-full overflow-hidden backdrop-soft-blur bg-white/60 dark:bg-slate-950/50 text-stone-900 dark:text-stone-100 py-12 md:py-20 border-b border-stone-200/80 dark:border-indigo-900/50 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Split grid layout: Left Headline & Story, Right Hero Visual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column (7 cols): Editorial & Value Proposition */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            
            {/* Clean unboxed metadata kicker */}
            <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-emerald-700 dark:text-emerald-400 font-minecraft">
              <span>◆ 게이머를 위한 궁극의 오픈월드 탐험서</span>
              <span aria-hidden="true" className="text-stone-400 dark:text-stone-600">·</span>
              <span>Java 26.3 Wilderness Bound 최신 반영</span>
              <span aria-hidden="true" className="text-stone-400 dark:text-stone-600">·</span>
              <span>바닐라 서바이벌 정복</span>
            </div>

            {/* Display Headline with text-wrap: balance */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-stone-950 dark:text-white leading-tight font-minecraft" style={{ textWrap: 'balance' }}>
              단순한 블록 쌓기를 넘어,<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-600 to-sky-600 dark:from-emerald-400 dark:via-teal-300 dark:to-sky-400">
                무한한 미지의 세계를 정복하는 모험
              </span>
            </h1>

            {/* Subtext targeting adventure gamers */}
            <p className="text-sm sm:text-base text-stone-700 dark:text-stone-300 leading-relaxed max-w-2xl font-normal">
              마인크래프트는 거대한 세 개의 차원, 창백한 정원과 유황 동굴, 
              그리고 26.3 최신 단풍 숲과 버려진 야영지까지 숨겨진 정통 오픈월드 생존 어드벤처 RPG입니다. 
              장비를 갖추고, 지도를 펼치며, 미지의 바이옴으로 첫 발을 내딛으세요.
            </p>

            {/* Functional CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => onNavigate('biomes')}
                className="flex items-center gap-2 px-5 py-2.5 rounded-sm bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-bold text-xs sm:text-sm transition-transform mc-btn cursor-pointer whitespace-nowrap font-minecraft"
              >
                <span>차원 & 바이옴 탐험하기</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onNavigate('dungeons')}
                className="flex items-center gap-2 px-5 py-2.5 rounded-sm bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-200 border border-stone-300 dark:border-stone-700 font-bold text-xs sm:text-sm transition-transform mc-btn cursor-pointer whitespace-nowrap font-minecraft"
              >
                <ShieldAlert className="w-4 h-4 text-amber-500 dark:text-amber-400" />
                <span>위험 던전 & 보스 공략</span>
              </button>

              <button
                onClick={() => onNavigate('purchase')}
                className="flex items-center gap-2 px-4 py-2.5 rounded-sm bg-amber-400/90 hover:bg-amber-300 text-stone-950 font-bold text-xs sm:text-sm transition-transform mc-btn cursor-pointer whitespace-nowrap font-minecraft"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>에디션 구매 안내</span>
              </button>
            </div>

          </div>

          {/* Right Column (5 cols): Cinematic 16:9 Image Showcase */}
          <div className="lg:col-span-5">
            <div className="relative rounded-sm overflow-hidden border-2 border-stone-300 dark:border-stone-700 bg-white/80 dark:bg-stone-900 shadow-xl group mc-advancement">
              
              {/* Fallback container if image fails or loading */}
              {!imageLoaded && !imageError && (
                <div className="w-full aspect-[16/9] lg:aspect-[4/3] bg-stone-100 dark:bg-stone-900 animate-pulse flex items-center justify-center text-stone-400 dark:text-stone-600">
                  <Compass className="w-10 h-10 animate-spin text-emerald-500/40" />
                </div>
              )}

              {imageError ? (
                <div className="w-full aspect-[16/9] lg:aspect-[4/3] bg-gradient-to-br from-emerald-100 via-stone-100 to-sky-100 dark:from-stone-900 dark:via-stone-800 dark:to-emerald-950 flex flex-col items-center justify-center p-6 text-center">
                  <Compass className="w-12 h-12 text-emerald-600 dark:text-emerald-400 mb-2" />
                  <span className="text-stone-900 dark:text-white font-semibold font-minecraft">오버월드 미지의 협곡</span>
                  <span className="text-xs text-stone-500 dark:text-stone-400 mt-1">Y=-64에서 Y=320까지 펼쳐지는 대자연</span>
                </div>
              ) : (
                <img
                  src={heroImageSrc}
                  alt="마인크래프트 광활한 산맥과 고대 유적을 바라보는 모험가"
                  referrerPolicy="no-referrer"
                  onLoad={() => setImageLoaded(true)}
                  onError={() => setImageError(true)}
                  className={`w-full aspect-[16/9] lg:aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
                />
              )}

              {/* Measured contrast scrim overlay for typography legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/20 to-transparent pointer-events-none" />

              {/* Caption overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-5 text-left font-minecraft">
                <div className="text-xs font-bold text-emerald-300 flex items-center gap-1.5 mb-1">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>The Overworld Frontier</span>
                </div>
                <p className="text-xs text-stone-100 font-medium">
                  시야 끝자락에 드리운 신비로운 고대 성채와 끝없이 펼쳐지는 침엽수림
                </p>
              </div>

            </div>
          </div>

        </div>

        {/* Full-width 4-column KPI / Adventure Scope Strip formatted as Minecraft HUD Slots */}
        <div className="mt-12 pt-8 border-t border-stone-200/80 dark:border-stone-800/80 grid grid-cols-2 md:grid-cols-4 gap-4 text-center md:text-left font-minecraft">
          
          <div className="p-3.5 rounded-sm bg-white/70 dark:bg-stone-900/80 border border-stone-300 dark:border-stone-700 mc-slot flex flex-col">
            <span className="text-xl sm:text-2xl font-bold font-minecraft text-emerald-600 dark:text-emerald-400 tabular-nums">60,000,000+</span>
            <span className="text-xs text-stone-600 dark:text-stone-400 mt-1">블록 규모의 무한 절차적 월드</span>
          </div>

          <div className="p-3.5 rounded-sm bg-white/70 dark:bg-stone-900/80 border border-stone-300 dark:border-stone-700 mc-slot flex flex-col">
            <span className="text-xl sm:text-2xl font-bold font-minecraft text-sky-600 dark:text-sky-400 tabular-nums">70+</span>
            <span className="text-xs text-stone-600 dark:text-stone-400 mt-1">고유 기후 & 생태계 바이옴</span>
          </div>

          <div className="p-3.5 rounded-sm bg-white/70 dark:bg-stone-900/80 border border-stone-300 dark:border-stone-700 mc-slot flex flex-col">
            <span className="text-xl sm:text-2xl font-bold font-minecraft text-amber-600 dark:text-amber-400 tabular-nums">3 Dimensions</span>
            <span className="text-xs text-stone-600 dark:text-stone-400 mt-1">오버월드 · 네더 · 엔드 차원</span>
          </div>

          <div className="p-3.5 rounded-sm bg-white/70 dark:bg-stone-900/80 border border-stone-300 dark:border-stone-700 mc-slot flex flex-col">
            <span className="text-xl sm:text-2xl font-bold font-minecraft text-purple-600 dark:text-purple-400 tabular-nums">20+ Structures</span>
            <span className="text-xs text-stone-600 dark:text-stone-400 mt-1">고대 도시 · 시련의 회랑 · 야영지</span>
          </div>

        </div>

      </div>
    </section>
  );
};
