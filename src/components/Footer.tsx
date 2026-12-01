import React from 'react';
import { Compass } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="w-full backdrop-soft-blur bg-white/85 dark:bg-slate-950/75 text-stone-600 dark:text-stone-400 border-t-2 border-stone-300 dark:border-indigo-950/80 py-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-stone-200 dark:border-stone-900">
          
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-sm bg-emerald-600 border border-emerald-400 flex items-center justify-center text-stone-950 mc-btn">
              <Compass className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-sm font-bold text-stone-900 dark:text-white block font-minecraft">
                마인크래프트 모험 백서 // ADVENTURE CODEX
              </span>
              <span className="text-xs text-stone-500 font-minecraft">Minecraft Voxel Exploration Guide</span>
            </div>
          </div>

          <nav className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs text-stone-600 dark:text-stone-400 font-minecraft">
            <button 
              onClick={() => onNavigate('hero')}
              className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors cursor-pointer"
            >
              [맨 위로]
            </button>
            <button 
              onClick={() => onNavigate('overview')}
              className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors cursor-pointer"
            >
              [개요]
            </button>
            <button 
              onClick={() => onNavigate('biomes')}
              className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors cursor-pointer"
            >
              [바이옴]
            </button>
            <button 
              onClick={() => onNavigate('monsters')}
              className="hover:text-red-400 text-red-500 transition-colors cursor-pointer"
            >
              [몹 & 엔티티]
            </button>
            <button 
              onClick={() => onNavigate('dungeons')}
              className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors cursor-pointer"
            >
              [던전]
            </button>
            <button 
              onClick={() => onNavigate('gear')}
              className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors cursor-pointer"
            >
              [유물/장비]
            </button>
            <button 
              onClick={() => onNavigate('dashboard')}
              className="text-emerald-600 dark:text-emerald-400 font-bold hover:underline transition-colors cursor-pointer"
            >
              [탐사 대시보드]
            </button>
            <button 
              onClick={() => onNavigate('purchase')}
              className="text-amber-600 dark:text-amber-400 font-bold hover:underline transition-colors cursor-pointer"
            >
              [게임 구매]
            </button>
          </nav>

        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500 font-minecraft">
          <p className="leading-relaxed">
            본 웹사이트는 마인크래프트(Minecraft) 탐험과 모험을 사랑하는 게이머들을 위한 비공식 가이드입니다. 
            Minecraft 및 관련 상표는 Mojang AB 및 Microsoft의 자산입니다.
          </p>
          <div className="flex items-center gap-1.5 shrink-0 text-stone-500 dark:text-stone-400">
            <span>Built for Adventurers</span>
            <span className="text-red-500">♥</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
