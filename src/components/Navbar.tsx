import React, { useState } from 'react';
import { Compass, Moon, Sun, ShoppingBag, Menu, X } from 'lucide-react';

interface NavbarProps {
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onNavigate: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: 'overview', label: '게임 개요' },
  { id: 'biomes', label: '차원 & 바이옴' },
  { id: 'monsters', label: '몹 & 엔티티', highlight: 'red' as const },
  { id: 'dungeons', label: '던전 & 유적' },
  { id: 'gear', label: '모험 장비 & 유물' },
  { id: 'dashboard', label: '★ 탐사 대시보드', highlight: 'emerald' as const },
];

export const Navbar: React.FC<NavbarProps> = ({ darkMode, onToggleDarkMode, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleMobileNavigate = (sectionId: string) => {
    setMobileMenuOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-soft-blur bg-white/85 dark:bg-slate-950/80 border-b border-stone-200/80 dark:border-indigo-900/60 text-stone-800 dark:text-stone-100 transition-colors shadow-xs">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6 py-3.5">
        
        {/* Zone 1: Wordmark */}
        <a 
          href="#hero" 
          onClick={(e) => { e.preventDefault(); handleMobileNavigate('hero'); }}
          className="flex items-center gap-2.5 text-sm sm:text-lg font-bold tracking-tight text-stone-900 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0 group font-minecraft"
        >
          <div className="w-8 h-8 rounded-sm bg-emerald-500/20 dark:bg-emerald-600/30 border-2 border-emerald-500/50 flex items-center justify-center text-emerald-600 dark:text-emerald-400 group-hover:scale-105 transition-transform mc-btn">
            <Compass className="w-4 h-4" />
          </div>
          <span>마인크래프트 모험 백서</span>
        </a>

        {/* Zone 2: Desktop navigation links */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-7 text-xs sm:text-sm font-semibold text-stone-700 dark:text-stone-300 font-minecraft">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                item.highlight === 'red'
                  ? 'text-red-600 dark:text-red-400 hover:text-red-500'
                  : item.highlight === 'emerald'
                  ? 'text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 font-bold'
                  : 'hover:text-emerald-600 dark:hover:text-emerald-400'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Day/Night mode toggle + Primary CTA + Mobile drawer trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={onToggleDarkMode}
            aria-label={darkMode ? "맑은 낮 모드로 전환" : "별빛 밤 모드로 전환"}
            title={darkMode ? "맑은 낮 모드로 전환" : "별빛 밤 모드로 전환"}
            className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-2 text-xs font-bold rounded-sm mc-btn transition-all whitespace-nowrap shrink-0 cursor-pointer font-minecraft ${
              darkMode
                ? 'bg-indigo-950/90 text-indigo-100 border-indigo-400/50 hover:bg-indigo-900'
                : 'bg-amber-50/90 text-amber-900 border-amber-300 hover:bg-amber-100'
            }`}
          >
            {darkMode ? (
              <>
                <Moon className="w-3.5 h-3.5 text-indigo-300" />
                <span className="hidden sm:inline">별빛 밤</span>
              </>
            ) : (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-500" />
                <span className="hidden sm:inline">맑은 낮</span>
              </>
            )}
          </button>

          <button
            onClick={() => handleMobileNavigate('purchase')}
            className="hidden sm:flex items-center gap-2 px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-bold text-stone-950 bg-emerald-400 hover:bg-emerald-300 rounded-sm mc-btn transition-transform whitespace-nowrap shrink-0 cursor-pointer font-minecraft"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>게임 구매하기</span>
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? '모바일 메뉴 닫기' : '모바일 메뉴 열기'}
            className="md:hidden p-2 rounded-sm bg-stone-200/90 dark:bg-stone-800/90 text-stone-800 dark:text-stone-100 border border-stone-400 dark:border-stone-700 mc-btn cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>

      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="모바일 내비게이션 메뉴"
          className="md:hidden border-t border-stone-300 dark:border-indigo-900/70 bg-white/95 dark:bg-slate-950/95 backdrop-soft-blur px-4 py-3 space-y-1.5 animate-in fade-in duration-150"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => handleMobileNavigate(item.id)}
              className={`w-full text-left px-3 py-2.5 rounded-xs font-minecraft text-xs font-bold transition-colors cursor-pointer block ${
                item.highlight === 'red'
                  ? 'text-red-600 dark:text-red-400 bg-red-50/70 dark:bg-red-950/30 hover:bg-red-100 dark:hover:bg-red-900/40'
                  : item.highlight === 'emerald'
                  ? 'text-emerald-700 dark:text-emerald-400 bg-emerald-50/70 dark:bg-emerald-950/30 hover:bg-emerald-100 dark:hover:bg-emerald-900/40'
                  : 'text-stone-800 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800/80'
              }`}
            >
              {item.label}
            </button>
          ))}

          <button
            onClick={() => handleMobileNavigate('purchase')}
            className="w-full mt-2 flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold text-stone-950 bg-emerald-400 hover:bg-emerald-300 rounded-sm mc-btn cursor-pointer font-minecraft"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>게임 구매하기</span>
          </button>
        </nav>
      )}
    </header>
  );
};
