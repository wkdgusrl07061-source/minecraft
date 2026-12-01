import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { OverviewSection } from './components/OverviewSection';
import { BiomesSection } from './components/BiomesSection';
import { DungeonsSection } from './components/DungeonsSection';
import { MonsterBestiarySection } from './components/MonsterBestiarySection';
import { RelicsAndGearSection } from './components/RelicsAndGearSection';
import { ExplorerDashboardSection } from './components/ExplorerDashboardSection';
import { PurchaseSection } from './components/PurchaseSection';
import { DetailModal } from './components/DetailModal';
import { MonsterDetailModal } from './components/MonsterDetailModal';
import { RecipeCodexModal } from './components/RecipeCodexModal';
import { Footer } from './components/Footer';
import { BiomeInfo, StructureInfo, AdventureItem } from './data/minecraftAdventureData';
import { MobInfo } from './data/minecraftMobsData';
import { APP_IMAGES } from './assets/images';
import { AdventureProgressProvider, useAdventureProgress } from './context/AdventureProgressContext';
import { Sun, Moon, Sparkles, Eye, SlidersHorizontal, X } from 'lucide-react';

type ModalState = 
  | { type: 'biome'; data: BiomeInfo }
  | { type: 'structure'; data: StructureInfo }
  | { type: 'item'; data: AdventureItem }
  | null;

const AppContent: React.FC = () => {
  const {
    daytimeMode,
    toggleDayNight,
    backgroundClarity,
    setBackgroundClarity,
    particlesEnabled,
    setParticlesEnabled,
  } = useAdventureProgress();

  const [modalData, setModalData] = useState<ModalState>(null);
  const [selectedMob, setSelectedMob] = useState<MobInfo | null>(null);
  const [recipeModalOpen, setRecipeModalOpen] = useState<boolean>(false);
  const [selectedRecipeId, setSelectedRecipeId] = useState<string | null>('diamond_sword');
  const [settingsDockOpen, setSettingsDockOpen] = useState<boolean>(false);

  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenRecipeModal = (recipeId?: string) => {
    if (recipeId) {
      setSelectedRecipeId(recipeId);
    }
    setRecipeModalOpen(true);
  };

  const handleSelectMobFromCrossLink = (mob: MobInfo) => {
    setModalData(null);
    setSelectedMob(mob);
  };

  const currentBackdropUrl = daytimeMode ? APP_IMAGES.daylightWorld : APP_IMAGES.nightWorld;

  return (
    <div className={`relative min-h-screen transition-colors duration-300 font-sans selection:bg-emerald-500 selection:text-black ${daytimeMode ? 'text-stone-900 bg-emerald-50/20' : 'text-stone-100 dark bg-slate-950/60'}`}>
      
      {/* ======================================================== */}
      {/* MINECRAFT ATMOSPHERIC FIXED BACKGROUND LAYER             */}
      {/* ======================================================== */}
      <div 
        className="fixed inset-0 pointer-events-none z-0 overflow-hidden" 
        aria-hidden="true"
      >
        {/* Layer 1: Bright Daytime or Moonlit Night Panorama Wallpaper */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-700 scale-102"
          style={{ 
            backgroundImage: `url(${currentBackdropUrl})`,
            filter: daytimeMode 
              ? 'brightness(1.05) saturate(1.08) contrast(1.02)' 
              : 'brightness(1.04) saturate(1.08) contrast(1.03)',
          }}
        />

        {/* Layer 2: Gentle, Soft Scrim Gradient */}
        <div 
          className={`absolute inset-0 transition-all duration-500 ${
            daytimeMode 
              ? backgroundClarity === 'crisp'
                ? 'bg-gradient-to-b from-sky-100/35 via-white/45 to-emerald-100/40'
                : 'bg-gradient-to-b from-sky-100/55 via-white/65 to-emerald-100/60'
              : backgroundClarity === 'crisp'
                ? 'bg-gradient-to-b from-indigo-950/25 via-slate-950/35 to-stone-950/40'
                : 'bg-gradient-to-b from-indigo-950/45 via-slate-950/55 to-stone-950/65'
          }`} 
        />

        {/* Layer 3: Subtle Minecraft Voxel Block Grid Texture */}
        <div 
          className={`absolute inset-0 ${daytimeMode ? 'minecraft-pixel-grid-light opacity-50' : 'minecraft-pixel-grid opacity-55'}`} 
        />

        {/* Layer 4: Ambient Floating Particles */}
        {particlesEnabled && (
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {daytimeMode ? (
              <>
                <div className="absolute left-[12%] w-2 h-2 bg-amber-200/80 rounded-sm shadow-[0_0_8px_#fef08a] animate-spore-1" />
                <div className="absolute left-[35%] w-1.5 h-1.5 bg-yellow-300/90 rounded-sm shadow-[0_0_6px_#fde047] animate-spore-2" />
                <div className="absolute left-[58%] w-2 h-2 bg-emerald-200/80 rounded-sm shadow-[0_0_8px_#a7f3d0] animate-spore-3" />
                <div className="absolute left-[82%] w-1.5 h-1.5 bg-sky-200/90 rounded-sm shadow-[0_0_6px_#bae6fd] animate-spore-4" />
              </>
            ) : (
              <>
                <div className="absolute left-[15%] w-2 h-2 bg-amber-300/90 rounded-sm shadow-[0_0_10px_#fbbf24] animate-spore-1" />
                <div className="absolute left-[40%] w-1.5 h-1.5 bg-sky-300/85 rounded-sm shadow-[0_0_8px_#7dd3fc] animate-spore-2" />
                <div className="absolute left-[65%] w-2 h-2 bg-yellow-200/90 rounded-sm shadow-[0_0_10px_#fde047] animate-spore-3" />
                <div className="absolute left-[85%] w-1.5 h-1.5 bg-emerald-300/80 rounded-sm shadow-[0_0_8px_#6ee7b7] animate-spore-4" />
              </>
            )}
          </div>
        )}
      </div>

      {/* ======================================================== */}
      {/* FLOATING QUICK ACTION & COLLAPSIBLE DISPLAY SETTINGS     */}
      {/* ======================================================== */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2">
        {settingsDockOpen && (
          <div className="p-3 rounded-sm backdrop-soft-blur bg-white/95 dark:bg-stone-900/95 border-2 border-stone-400 dark:border-stone-700 shadow-xl mc-gui-window flex flex-col gap-2 min-w-[205px] animate-in fade-in duration-150">
            <div className="flex items-center justify-between pb-1.5 border-b border-stone-300 dark:border-stone-700 text-[11px] font-minecraft font-bold text-stone-700 dark:text-stone-200">
              <span>화면 분위기 설정</span>
              <button
                type="button"
                onClick={() => setSettingsDockOpen(false)}
                aria-label="화면 설정 닫기"
                className="text-stone-500 hover:text-stone-900 dark:hover:text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={toggleDayNight}
              className={`w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xs text-xs font-minecraft font-bold border cursor-pointer transition-colors ${
                daytimeMode
                  ? 'bg-amber-50 text-amber-900 border-amber-300 hover:bg-amber-100'
                  : 'bg-indigo-950 text-indigo-100 border-indigo-500/60 hover:bg-indigo-900'
              }`}
            >
              <span className="flex items-center gap-1.5">
                {daytimeMode ? <Sun className="w-3.5 h-3.5 text-amber-500" /> : <Moon className="w-3.5 h-3.5 text-yellow-300" />}
                <span>시간대 모드</span>
              </span>
              <span>{daytimeMode ? '맑은 낮' : '별빛 밤'}</span>
            </button>

            <button
              type="button"
              onClick={() => setBackgroundClarity(backgroundClarity === 'crisp' ? 'balanced' : 'crisp')}
              className="w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xs bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-200 border border-stone-300 dark:border-stone-600 text-xs font-minecraft font-bold cursor-pointer"
            >
              <span className="flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>배경 투명도</span>
              </span>
              <span>{backgroundClarity === 'crisp' ? '선명' : '소프트'}</span>
            </button>

            <button
              type="button"
              onClick={() => setParticlesEnabled(!particlesEnabled)}
              className={`w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xs border text-xs font-minecraft font-bold cursor-pointer ${
                particlesEnabled
                  ? 'bg-emerald-600 text-white border-emerald-400'
                  : 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400 border-stone-300 dark:border-stone-600'
              }`}
            >
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>대기 파티클</span>
              </span>
              <span>{particlesEnabled ? 'ON' : 'OFF'}</span>
            </button>
          </div>
        )}

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleOpenRecipeModal('diamond_sword')}
            title="3×3 작업대 레시피 도감 열기"
            aria-label="작업대 조합법 도감 열기"
            className="flex items-center gap-1.5 px-3 py-2 rounded-sm bg-emerald-600 hover:bg-emerald-500 text-stone-950 font-bold border-2 border-emerald-400 backdrop-soft-blur text-xs shadow-lg transition-transform cursor-pointer font-minecraft mc-btn"
          >
            <span>⚒</span>
            <span className="hidden sm:inline">조합법 도감</span>
          </button>

          <button
            type="button"
            onClick={() => setSettingsDockOpen((prev) => !prev)}
            aria-expanded={settingsDockOpen}
            aria-label="화면 분위기 설정 열기"
            title="낮/밤 · 배경 선명도 · 파티클 설정"
            className={`flex items-center gap-1.5 px-3 py-2 rounded-sm border-2 backdrop-soft-blur text-xs shadow-lg transition-all cursor-pointer font-minecraft font-bold mc-btn ${
              settingsDockOpen
                ? 'bg-stone-900 dark:bg-white text-white dark:text-stone-950 border-stone-500'
                : 'bg-white/90 dark:bg-stone-900/90 text-stone-800 dark:text-stone-200 border-stone-400 dark:border-stone-700 hover:border-emerald-500'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">화면 설정</span>
          </button>
        </div>
      </div>

      {/* ======================================================== */}
      {/* APP CONTENT                                              */}
      {/* ======================================================== */}
      <div className="relative z-10">
        <Navbar
          darkMode={!daytimeMode}
          onToggleDarkMode={toggleDayNight}
          onNavigate={handleNavigate}
        />

        <main className="w-full">
          <HeroSection onNavigate={handleNavigate} />

          <OverviewSection />

          <BiomesSection 
            onSelectBiome={(biome) => setModalData({ type: 'biome', data: biome })} 
            onSelectMob={handleSelectMobFromCrossLink}
          />

          <MonsterBestiarySection 
            onSelectMob={handleSelectMobFromCrossLink}
            onOpenRecipe={handleOpenRecipeModal}
          />

          <DungeonsSection 
            onSelectStructure={(structure) => setModalData({ type: 'structure', data: structure })} 
          />

          <RelicsAndGearSection 
            onSelectItem={(item) => setModalData({ type: 'item', data: item })} 
            onOpenRecipeModal={handleOpenRecipeModal}
          />

          <ExplorerDashboardSection />

          <PurchaseSection />
        </main>

        <Footer onNavigate={handleNavigate} />

        {/* Detail Modal for Biomes, Structures & Artifacts */}
        <DetailModal
          modalData={modalData}
          onClose={() => setModalData(null)}
          onOpenRecipe={handleOpenRecipeModal}
          onSelectMob={handleSelectMobFromCrossLink}
        />

        {/* Global Mob Detail Modal (accessible from Biomes & Bestiary) */}
        <MonsterDetailModal
          mob={selectedMob}
          onClose={() => setSelectedMob(null)}
          onOpenRecipe={handleOpenRecipeModal}
        />

        {/* Item Recipe Codex Modal (Pixel Art 3x3 Crafting Table) */}
        <RecipeCodexModal
          isOpen={recipeModalOpen}
          onClose={() => setRecipeModalOpen(false)}
          initialRecipeId={selectedRecipeId}
        />
      </div>

    </div>
  );
};

export default function App() {
  return (
    <AdventureProgressProvider>
      <AppContent />
    </AdventureProgressProvider>
  );
}
