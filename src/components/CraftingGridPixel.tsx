import React from 'react';
import { CraftingRecipe } from '../data/minecraftRecipesData';

interface CraftingGridPixelProps {
  recipe: CraftingRecipe;
}

// Pixel art representations for ingredients
export const renderIngredientPixelIcon = (itemName: string | null) => {
  if (!itemName) return null;

  switch (itemName) {
    case '다이아몬드':
      return (
        <div className="flex flex-col items-center justify-center">
          <div className="w-5 h-5 relative flex items-center justify-center">
            {/* Pixel diamond shape */}
            <div className="w-4 h-4 rotate-45 bg-sky-400 border border-sky-200 shadow-[0_0_6px_#38bdf8] flex items-center justify-center">
              <div className="w-1.5 h-1.5 bg-white/80" />
            </div>
          </div>
          <span className="text-[9px] font-minecraft text-sky-300 mt-1 truncate max-w-[54px] text-center">다이아</span>
        </div>
      );

    case '금괴':
      return (
        <div className="flex flex-col items-center justify-center">
          <div className="w-6 h-3 bg-amber-400 border border-amber-200 shadow-[0_0_6px_#fbbf24] rounded-xs flex items-center justify-center">
            <div className="w-3 h-1 bg-yellow-100/90" />
          </div>
          <span className="text-[9px] font-minecraft text-amber-300 mt-1 truncate max-w-[54px] text-center">금괴</span>
        </div>
      );

    case '금 조각':
      return (
        <div className="flex flex-col items-center justify-center">
          <div className="w-3 h-3 bg-amber-400 border border-yellow-200 shadow-[0_0_4px_#fbbf24] rotate-12 flex items-center justify-center">
            <div className="w-1 h-1 bg-white" />
          </div>
          <span className="text-[9px] font-minecraft text-amber-300 mt-1 truncate max-w-[54px] text-center">금조각</span>
        </div>
      );

    case '사과':
      return (
        <div className="flex flex-col items-center justify-center">
          <div className="w-5 h-5 relative flex items-center justify-center">
            <div className="w-1 h-1.5 bg-amber-800 -top-1 absolute" />
            <div className="w-4 h-4 bg-red-600 rounded-xs border border-red-400 shadow-[0_0_4px_#ef4444]" />
          </div>
          <span className="text-[9px] font-minecraft text-red-300 mt-1 truncate max-w-[54px] text-center">사과</span>
        </div>
      );

    case '당근':
      return (
        <div className="flex flex-col items-center justify-center">
          <div className="w-4 h-5 relative flex items-center justify-center">
            <div className="w-1.5 h-1.5 bg-emerald-500 -top-0.5 absolute" />
            <div className="w-2.5 h-4 bg-orange-500 rounded-b-xs border border-orange-300" />
          </div>
          <span className="text-[9px] font-minecraft text-orange-300 mt-1 truncate max-w-[54px] text-center">당근</span>
        </div>
      );

    case '막대기':
      return (
        <div className="flex flex-col items-center justify-center">
          <div className="w-1 h-6 bg-amber-800 border-x border-amber-950 rotate-45" />
          <span className="text-[9px] font-minecraft text-amber-300 mt-0.5 truncate max-w-[54px] text-center">막대기</span>
        </div>
      );

    case '철괴':
      return (
        <div className="flex flex-col items-center justify-center">
          <div className="w-6 h-3 bg-slate-300 border border-white shadow-[0_0_4px_#cbd5e1] rounded-xs flex items-center justify-center">
            <div className="w-3 h-1 bg-white" />
          </div>
          <span className="text-[9px] font-minecraft text-slate-200 mt-1 truncate max-w-[54px] text-center">철괴</span>
        </div>
      );

    case '나무 판자':
      return (
        <div className="flex flex-col items-center justify-center">
          <div className="w-5 h-5 bg-amber-700 border border-amber-500 flex flex-col justify-between p-0.5">
            <div className="w-full h-0.5 bg-amber-900" />
            <div className="w-full h-0.5 bg-amber-900" />
          </div>
          <span className="text-[9px] font-minecraft text-amber-300 mt-1 truncate max-w-[54px] text-center">판자</span>
        </div>
      );

    case '브리즈 막대':
      return (
        <div className="flex flex-col items-center justify-center">
          <div className="w-2 h-6 bg-gradient-to-t from-sky-500 via-indigo-300 to-white border border-sky-300 shadow-[0_0_6px_#38bdf8] rotate-12" />
          <span className="text-[9px] font-minecraft text-sky-300 mt-1 truncate max-w-[54px] text-center">브리즈봉</span>
        </div>
      );

    case '무거운 핵심':
      return (
        <div className="flex flex-col items-center justify-center">
          <div className="w-5 h-5 bg-slate-700 border-2 border-sky-400 shadow-[0_0_8px_#38bdf8] flex items-center justify-center">
            <div className="w-2 h-2 bg-sky-300" />
          </div>
          <span className="text-[9px] font-minecraft text-sky-200 mt-1 truncate max-w-[54px] text-center">무거운핵</span>
        </div>
      );

    case '반향 조각':
      return (
        <div className="flex flex-col items-center justify-center">
          <div className="w-4 h-5 bg-cyan-600 border border-cyan-300 shadow-[0_0_8px_#06b6d4] rotate-12 flex items-center justify-center">
            <div className="w-1.5 h-2 bg-cyan-200" />
          </div>
          <span className="text-[9px] font-minecraft text-cyan-300 mt-1 truncate max-w-[54px] text-center">반향조각</span>
        </div>
      );

    case '나침반':
      return (
        <div className="flex flex-col items-center justify-center">
          <div className="w-5 h-5 rounded-full bg-slate-800 border-2 border-slate-400 flex items-center justify-center shadow-[0_0_4px_#94a3b8]">
            <div className="w-1 h-3 bg-red-500" />
          </div>
          <span className="text-[9px] font-minecraft text-red-300 mt-1 truncate max-w-[54px] text-center">나침반</span>
        </div>
      );

    case '자수정 조각':
      return (
        <div className="flex flex-col items-center justify-center">
          <div className="w-3.5 h-5 bg-purple-500 border border-purple-200 shadow-[0_0_6px_#c084fc] rotate-6 flex items-center justify-center">
            <div className="w-1 h-2 bg-white/80" />
          </div>
          <span className="text-[9px] font-minecraft text-purple-300 mt-1 truncate max-w-[54px] text-center">자수정</span>
        </div>
      );

    case '구리 주괴':
      return (
        <div className="flex flex-col items-center justify-center">
          <div className="w-6 h-3 bg-orange-700 border border-orange-400 shadow-[0_0_4px_#ea580c] rounded-xs flex items-center justify-center">
            <div className="w-3 h-1 bg-orange-300" />
          </div>
          <span className="text-[9px] font-minecraft text-orange-300 mt-1 truncate max-w-[54px] text-center">구리</span>
        </div>
      );

    case '화약':
      return (
        <div className="flex flex-col items-center justify-center">
          <div className="w-5 h-4 bg-slate-600 border border-slate-400 rounded-xs flex items-center justify-center">
            <span className="text-[8px] text-slate-300">░</span>
          </div>
          <span className="text-[9px] font-minecraft text-slate-300 mt-1 truncate max-w-[54px] text-center">화약</span>
        </div>
      );

    case '종이':
      return (
        <div className="flex flex-col items-center justify-center">
          <div className="w-4 h-5 bg-stone-100 border border-stone-300 shadow-xs flex flex-col justify-evenly p-0.5">
            <div className="w-full h-0.5 bg-stone-300" />
            <div className="w-full h-0.5 bg-stone-300" />
          </div>
          <span className="text-[9px] font-minecraft text-stone-300 mt-1 truncate max-w-[54px] text-center">종이</span>
        </div>
      );

    case '엔더 진주':
      return (
        <div className="flex flex-col items-center justify-center">
          <div className="w-5 h-5 rounded-full bg-teal-800 border-2 border-teal-400 shadow-[0_0_6px_#14b8a6] flex items-center justify-center">
            <div className="w-1.5 h-1.5 rounded-full bg-teal-200" />
          </div>
          <span className="text-[9px] font-minecraft text-teal-300 mt-1 truncate max-w-[54px] text-center">엔더진주</span>
        </div>
      );

    case '블레이즈 가루':
      return (
        <div className="flex flex-col items-center justify-center">
          <div className="w-4 h-4 bg-amber-500 border border-yellow-300 rotate-45 shadow-[0_0_6px_#f59e0b] flex items-center justify-center">
            <div className="w-1.5 h-1.5 bg-red-600" />
          </div>
          <span className="text-[9px] font-minecraft text-amber-300 mt-1 truncate max-w-[54px] text-center">블레이즈</span>
        </div>
      );

    case '네더라이트 강화 형판':
      return (
        <div className="flex flex-col items-center justify-center">
          <div className="w-4 h-5 bg-stone-700 border-2 border-stone-400 flex items-center justify-center">
            <span className="text-[8px] text-amber-300 font-minecraft">▤</span>
          </div>
          <span className="text-[9px] font-minecraft text-stone-300 mt-1 truncate max-w-[54px] text-center">형판</span>
        </div>
      );

    case '다이아몬드 검':
      return (
        <div className="flex flex-col items-center justify-center">
          <div className="w-1.5 h-5 bg-sky-400 border border-sky-200 shadow-[0_0_6px_#38bdf8] rotate-45" />
          <span className="text-[9px] font-minecraft text-sky-300 mt-1 truncate max-w-[54px] text-center">다이아검</span>
        </div>
      );

    case '네더라이트 주괴':
      return (
        <div className="flex flex-col items-center justify-center">
          <div className="w-6 h-3 bg-stone-900 border border-stone-600 shadow-[0_0_6px_#44403c] rounded-xs flex items-center justify-center">
            <div className="w-3 h-1 bg-stone-700" />
          </div>
          <span className="text-[9px] font-minecraft text-stone-400 mt-1 truncate max-w-[54px] text-center">네더주괴</span>
        </div>
      );

    case '가죽':
      return (
        <div className="flex flex-col items-center justify-center">
          <div className="w-5 h-5 bg-amber-800 border border-amber-500 rounded-xs flex items-center justify-center">
            <div className="w-2.5 h-2.5 bg-amber-700" />
          </div>
          <span className="text-[9px] font-minecraft text-amber-300 mt-1 truncate max-w-[54px] text-center">가죽</span>
        </div>
      );

    case '철 조각':
      return (
        <div className="flex flex-col items-center justify-center">
          <div className="w-3 h-3 bg-slate-300 border border-white shadow-[0_0_4px_#cbd5e1] rotate-12 flex items-center justify-center">
            <div className="w-1 h-1 bg-white" />
          </div>
          <span className="text-[9px] font-minecraft text-slate-200 mt-1 truncate max-w-[54px] text-center">철조각</span>
        </div>
      );

    case '깎인 석재 벽돌':
      return (
        <div className="flex flex-col items-center justify-center">
          <div className="w-5 h-5 bg-stone-500 border border-stone-300 flex items-center justify-center">
            <div className="w-2.5 h-2.5 border border-stone-700 bg-stone-400" />
          </div>
          <span className="text-[9px] font-minecraft text-stone-300 mt-1 truncate max-w-[54px] text-center">석재벽돌</span>
        </div>
      );

    case '셜커 껍데기':
      return (
        <div className="flex flex-col items-center justify-center">
          <div className="w-5 h-4 bg-purple-600 border border-purple-300 rounded-t-sm shadow-[0_0_6px_#a855f7] flex items-center justify-center">
            <div className="w-3 h-1.5 bg-purple-900" />
          </div>
          <span className="text-[9px] font-minecraft text-purple-300 mt-1 truncate max-w-[54px] text-center">셜커껍질</span>
        </div>
      );

    case '상자':
      return (
        <div className="flex flex-col items-center justify-center">
          <div className="w-5 h-5 bg-amber-700 border border-amber-400 flex flex-col items-center justify-center">
            <div className="w-full h-0.5 bg-amber-950" />
            <div className="w-1.5 h-1.5 bg-slate-200 mt-0.5" />
          </div>
          <span className="text-[9px] font-minecraft text-amber-300 mt-1 truncate max-w-[54px] text-center">상자</span>
        </div>
      );

    case '흑요석':
      return (
        <div className="flex flex-col items-center justify-center">
          <div className="w-5 h-5 bg-indigo-950 border border-purple-500/70 flex items-center justify-center">
            <div className="w-2 h-2 bg-purple-800/70" />
          </div>
          <span className="text-[9px] font-minecraft text-purple-300 mt-1 truncate max-w-[54px] text-center">흑요석</span>
        </div>
      );

    case '엔더의 눈':
      return (
        <div className="flex flex-col items-center justify-center">
          <div className="w-5 h-5 rounded-full bg-teal-900 border border-teal-400 flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-orange-400" />
          </div>
          <span className="text-[9px] font-minecraft text-teal-300 mt-1 truncate max-w-[54px] text-center">엔더눈</span>
        </div>
      );

    case '유리':
      return (
        <div className="flex flex-col items-center justify-center">
          <div className="w-5 h-5 bg-sky-200/35 border border-sky-200 flex items-center justify-center">
            <div className="w-2 h-0.5 bg-white/80 -rotate-45" />
          </div>
          <span className="text-[9px] font-minecraft text-sky-200 mt-1 truncate max-w-[54px] text-center">유리</span>
        </div>
      );

    case '양털':
      return (
        <div className="flex flex-col items-center justify-center">
          <div className="w-5 h-5 bg-stone-100 border border-stone-300 flex items-center justify-center">
            <div className="w-2.5 h-2.5 bg-stone-200" />
          </div>
          <span className="text-[9px] font-minecraft text-stone-200 mt-1 truncate max-w-[54px] text-center">양털</span>
        </div>
      );

    case '깃털':
      return (
        <div className="flex flex-col items-center justify-center">
          <div className="w-2 h-5 bg-stone-100 border border-stone-300 rotate-45 flex items-end justify-center">
            <div className="w-0.5 h-2 bg-stone-400" />
          </div>
          <span className="text-[9px] font-minecraft text-stone-200 mt-1 truncate max-w-[54px] text-center">깃털</span>
        </div>
      );

    default:
      return (
        <div className="flex flex-col items-center justify-center">
          <div className="w-4 h-4 bg-emerald-500/80 rounded-xs flex items-center justify-center text-white text-[10px]">
            ★
          </div>
          <span className="text-[9px] font-minecraft text-stone-300 mt-1 truncate max-w-[54px] text-center">{itemName}</span>
        </div>
      );
  }
};

// Render pixel art by type string (shared across CraftingGridPixel & RelicsAndGearSection)
export const renderPixelArtByType = (type: string) => {
  switch (type) {
    case 'sword':
      return (
        <div className="w-10 h-10 relative flex items-center justify-center">
          <div className="w-2.5 h-7 bg-sky-400 border-2 border-sky-100 shadow-[0_0_12px_#38bdf8] rotate-45 rounded-xs flex flex-col justify-between">
            <div className="w-full h-1 bg-white" />
          </div>
          <div className="w-4 h-1 bg-amber-700 absolute bottom-2 -rotate-45" />
          <div className="w-1.5 h-1.5 bg-amber-900 absolute bottom-0.5 -rotate-45" />
        </div>
      );

    case 'spear':
      return (
        <div className="w-10 h-10 relative flex items-center justify-center">
          <div className="w-1 h-8 bg-amber-800 border border-amber-950 rotate-45" />
          <div className="w-3 h-3 bg-sky-400 border border-sky-100 shadow-[0_0_10px_#38bdf8] rotate-45 absolute top-1 right-1" />
        </div>
      );

    case 'trident':
      return (
        <div className="w-10 h-10 relative flex items-center justify-center">
          <div className="w-1.5 h-7 bg-teal-400 border border-teal-100 shadow-[0_0_10px_#14b8a6] rotate-45" />
          <div className="w-3.5 h-3.5 border-t-2 border-l-2 border-teal-200 rotate-45 absolute top-1.5 right-1.5" />
          <div className="w-1 h-1.5 bg-teal-100 absolute top-1 right-1" />
        </div>
      );

    case 'wings':
      return (
        <div className="w-10 h-10 relative flex items-center justify-center">
          <div className="w-3.5 h-7 bg-slate-500 border-2 border-purple-300 shadow-[0_0_10px_#c084fc] -rotate-18 rounded-xs translate-x-0.5" />
          <div className="w-3.5 h-7 bg-slate-600 border-2 border-purple-300 shadow-[0_0_10px_#c084fc] rotate-18 rounded-xs -translate-x-0.5" />
          <div className="w-2 h-2 bg-purple-300 absolute top-2 rounded-xs" />
        </div>
      );

    case 'totem':
      return (
        <div className="w-10 h-10 relative flex items-center justify-center">
          <div className="w-6 h-8 bg-amber-400 border-2 border-yellow-200 shadow-[0_0_12px_#fbbf24] flex flex-col items-center justify-between p-1">
            <div className="flex gap-1">
              <div className="w-1 h-1 bg-emerald-500" />
              <div className="w-1 h-1 bg-emerald-500" />
            </div>
            <div className="w-3 h-1 bg-amber-600" />
            <div className="w-2.5 h-2 bg-amber-500" />
          </div>
          <div className="w-8 h-1.5 bg-amber-300 border border-yellow-100 absolute top-3.5 -z-10" />
        </div>
      );

    case 'copper':
      return (
        <div className="w-10 h-10 relative flex items-center justify-center">
          <div className="w-7 h-6 bg-orange-600 border-2 border-orange-300 shadow-[0_0_10px_#ea580c] flex flex-col items-center justify-center gap-0.5 relative">
            <div className="w-1 h-2 bg-orange-300 -top-2 absolute border border-orange-200" />
            <div className="flex gap-1.5">
              <div className="w-1.5 h-1.5 bg-teal-300" />
              <div className="w-1.5 h-1.5 bg-teal-300" />
            </div>
            <div className="w-2.5 h-1.5 bg-orange-400" />
          </div>
        </div>
      );

    case 'armor':
      return (
        <div className="w-10 h-10 relative flex items-center justify-center">
          <div className="w-7 h-7 bg-stone-800 border-2 border-purple-400 shadow-[0_0_12px_#a855f7] flex flex-col items-center justify-between p-1">
            <div className="w-3 h-1 bg-stone-950" />
            <div className="w-4 h-1.5 bg-purple-400/80" />
            <div className="w-3 h-1 bg-stone-600" />
          </div>
        </div>
      );

    case 'shulker_box':
      return (
        <div className="w-9 h-9 bg-purple-600 border-2 border-purple-300 shadow-[0_0_12px_#a855f7] flex flex-col justify-between p-1">
          <div className="w-full h-1.5 bg-purple-400" />
          <div className="w-3 h-1.5 bg-purple-900 mx-auto" />
          <div className="w-full h-1 bg-purple-800" />
        </div>
      );

    case 'ender_chest':
      return (
        <div className="w-9 h-9 bg-indigo-950 border-2 border-teal-400 shadow-[0_0_12px_#14b8a6] flex flex-col items-center justify-center relative">
          <div className="w-full h-0.5 bg-purple-700 absolute top-3" />
          <div className="w-2 h-2.5 bg-teal-300 border border-white shadow-[0_0_6px_#2dd4bf]" />
        </div>
      );

    case 'harness':
      return (
        <div className="w-10 h-10 relative flex items-center justify-center">
          <div className="w-8 h-6 bg-amber-800 border-2 border-sky-300 shadow-[0_0_10px_#38bdf8] flex items-center justify-around px-1">
            <div className="w-2.5 h-2.5 bg-sky-300 border border-white" />
            <div className="w-2.5 h-2.5 bg-sky-300 border border-white" />
          </div>
        </div>
      );

    case 'brush':
      return (
        <div className="w-10 h-10 relative flex items-center justify-center">
          <div className="w-2 h-8 rotate-45 flex flex-col">
            <div className="w-full h-3 bg-stone-100 border border-stone-300" />
            <div className="w-full h-2 bg-orange-600 border border-orange-300" />
            <div className="w-1.5 h-3 bg-amber-800 mx-auto" />
          </div>
        </div>
      );

    case 'saddle':
      return (
        <div className="w-10 h-10 relative flex items-center justify-center">
          <div className="w-8 h-5 bg-amber-800 border-2 border-amber-500 rounded-t-sm flex items-center justify-center shadow-md">
            <div className="w-4 h-2 bg-amber-950" />
          </div>
          <div className="w-2 h-2 bg-slate-300 border border-white absolute bottom-1.5" />
        </div>
      );

    case 'nametag':
      return (
        <div className="w-10 h-10 relative flex items-center justify-center">
          <div className="w-7 h-4 bg-stone-200 border-2 border-stone-400 -rotate-12 flex items-center justify-between px-1 shadow-md">
            <div className="w-1.5 h-1.5 rounded-full bg-slate-500" />
            <div className="w-3 h-0.5 bg-stone-500" />
          </div>
        </div>
      );

    case 'lodestone':
      return (
        <div className="w-9 h-9 bg-stone-600 border-2 border-stone-300 shadow-[0_0_10px_#94a3b8] flex items-center justify-center">
          <div className="w-4 h-4 bg-slate-300 border border-stone-700" />
        </div>
      );

    case 'netherite_sword':
      return (
        <div className="w-10 h-10 relative flex items-center justify-center">
          <div className="w-2.5 h-7 bg-stone-900 border-2 border-stone-500 shadow-[0_0_10px_#292524] rotate-45 rounded-xs flex flex-col justify-between">
            <div className="w-full h-1 bg-stone-400" />
          </div>
          <div className="w-4 h-1 bg-stone-700 absolute bottom-2 -rotate-45" />
          <div className="w-1.5 h-1.5 bg-stone-950 absolute bottom-0.5 -rotate-45" />
        </div>
      );

    case 'apple':
      return (
        <div className="w-10 h-10 relative flex items-center justify-center">
          <div className="w-1 h-2 bg-amber-900 -top-0.5 absolute" />
          <div className="w-7 h-7 bg-amber-400 rounded-sm border-2 border-yellow-200 shadow-[0_0_14px_#fbbf24] flex items-center justify-center">
            <div className="w-2.5 h-2.5 bg-white/80 rounded-xs" />
          </div>
        </div>
      );

    case 'carrot':
      return (
        <div className="w-10 h-10 relative flex items-center justify-center">
          <div className="w-2 h-2.5 bg-emerald-500 -top-0.5 absolute" />
          <div className="w-5 h-7 bg-amber-400 rounded-b-sm border-2 border-yellow-200 shadow-[0_0_12px_#fbbf24] flex items-center justify-center">
            <div className="w-1.5 h-2 bg-orange-500/80" />
          </div>
        </div>
      );

    case 'mace':
      return (
        <div className="w-10 h-10 relative flex items-center justify-center">
          <div className="w-6 h-6 bg-slate-700 border-2 border-sky-400 shadow-[0_0_14px_#38bdf8] flex items-center justify-center rotate-45">
            <div className="w-2.5 h-2.5 bg-sky-200" />
          </div>
          <div className="w-1.5 h-6 bg-gradient-to-t from-sky-400 to-indigo-300 absolute -bottom-1 -rotate-45" />
        </div>
      );

    case 'compass':
      return (
        <div className="w-9 h-9 rounded-full bg-slate-900 border-2 border-cyan-400 shadow-[0_0_12px_#06b6d4] flex items-center justify-center relative">
          <div className="w-1 h-5 bg-cyan-300 shadow-[0_0_6px_#06b6d4]" />
          <div className="w-5 h-1 bg-cyan-600/60 absolute" />
        </div>
      );

    case 'shield':
      return (
        <div className="w-8 h-9 bg-amber-800 border-2 border-slate-300 rounded-b-md shadow-[0_0_10px_#94a3b8] flex flex-col items-center justify-center p-0.5">
          <div className="w-6 h-1.5 bg-slate-400 mb-1" />
          <div className="w-1.5 h-4 bg-slate-400" />
        </div>
      );

    case 'spyglass':
    case 'telescope':
      return (
        <div className="w-10 h-10 relative flex items-center justify-center">
          <div className="w-4 h-7 bg-orange-700 border-2 border-orange-400 rotate-45 flex flex-col justify-between">
            <div className="w-full h-1.5 bg-purple-400 shadow-[0_0_6px_#c084fc]" />
            <div className="w-full h-1 bg-orange-900" />
          </div>
        </div>
      );

    case 'rocket':
      return (
        <div className="w-10 h-10 relative flex items-center justify-center">
          <div className="w-4 h-7 bg-red-600 border border-red-300 shadow-[0_0_8px_#ef4444] rounded-t-sm flex flex-col justify-between p-0.5">
            <div className="w-full h-1 bg-white" />
            <div className="w-full h-1 bg-yellow-400" />
          </div>
        </div>
      );

    case 'eye':
      return (
        <div className="w-9 h-9 rounded-full bg-teal-900 border-2 border-teal-400 shadow-[0_0_12px_#14b8a6] flex items-center justify-center">
          <div className="w-3.5 h-3.5 rounded-full bg-orange-500 shadow-[0_0_6px_#f97316] flex items-center justify-center">
            <div className="w-1 h-2 bg-stone-950 rounded-full" />
          </div>
        </div>
      );

    case 'wind':
      return (
        <div className="w-9 h-9 rounded-full bg-sky-500/80 border-2 border-sky-200 shadow-[0_0_14px_#38bdf8] flex items-center justify-center">
          <span className="text-white text-base font-minecraft animate-spin" style={{ animationDuration: '6s' }}>
            🌀
          </span>
        </div>
      );

    case 'bucket':
      return (
        <div className="w-8 h-8 rounded-b-md bg-slate-400 border-2 border-slate-200 flex flex-col justify-between p-0.5 shadow-[0_0_8px_#38bdf8]">
          <div className="w-full h-2 bg-sky-500 shadow-[0_0_4px_#38bdf8]" />
          <div className="w-4 h-0.5 bg-slate-600 mx-auto" />
        </div>
      );

    default:
      return (
        <div className="w-9 h-9 bg-emerald-600 border-2 border-emerald-300 flex items-center justify-center text-white">
          ★
        </div>
      );
  }
};

// Render the craft outcome item pixel art
export const renderOutputPixelArt = (recipe: CraftingRecipe) => {
  return renderPixelArtByType(recipe.pixelArt.type);
};

export const CraftingGridPixel: React.FC<CraftingGridPixelProps> = ({ recipe }) => {
  return (
    <div className="p-4 sm:p-5 rounded-sm bg-stone-300 dark:bg-stone-900 border-3 border-stone-500 dark:border-stone-700 mc-gui-window shadow-xl max-w-full">
      
      {/* Workbench Header Banner */}
      <div className="flex items-center justify-between pb-3 mb-3 border-b-2 border-stone-400 dark:border-stone-800">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-xs bg-amber-800 border border-amber-600 flex items-center justify-center text-white font-minecraft text-xs shadow-xs">
            ⚒
          </div>
          <span className="text-xs font-bold text-stone-800 dark:text-stone-200 font-minecraft">
            {recipe.stationName}
          </span>
        </div>
        <span className="text-[10px] font-minecraft text-stone-600 dark:text-stone-400">
          [RECIPE 3×3]
        </span>
      </div>

      {/* The 3x3 Grid + Arrow + Result Layout */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-7 py-2">
        
        {/* Left: 3x3 Grid of Minecraft Inset Slots */}
        <div className="grid grid-cols-3 gap-1.5 p-2 bg-stone-400/80 dark:bg-stone-950/80 border-2 border-stone-500 dark:border-stone-800 mc-slot rounded-xs pixelated">
          {recipe.grid.map((row, rIdx) =>
            row.map((cellItem, cIdx) => (
              <div
                key={`${rIdx}-${cIdx}`}
                className="w-14 h-14 sm:w-16 sm:h-16 rounded-xs bg-stone-200/90 dark:bg-stone-900/95 border-2 border-stone-400 dark:border-stone-700 mc-slot flex items-center justify-center p-1 relative select-none hover:border-emerald-500 transition-colors"
                title={cellItem || '빈 슬롯'}
              >
                {cellItem ? (
                  renderIngredientPixelIcon(cellItem)
                ) : (
                  <div className="w-2 h-2 rounded-full bg-stone-300 dark:bg-stone-800 opacity-20" />
                )}
              </div>
            ))
          )}
        </div>

        {/* Center: Minecraft Pixel Arrow */}
        <div className="flex flex-col items-center justify-center text-stone-600 dark:text-stone-400 select-none">
          <div className="text-2xl sm:text-3xl font-minecraft font-black tracking-widest text-emerald-600 dark:text-emerald-400 drop-shadow-[0_0_6px_rgba(16,185,129,0.5)]">
            ➜
          </div>
          <span className="text-[9px] font-minecraft mt-0.5 text-stone-500 dark:text-stone-400 uppercase">
            결과물
          </span>
        </div>

        {/* Right: Output Result Slot (Large Minecraft Slot) */}
        <div className="flex flex-col items-center">
          <div className="relative w-20 h-20 sm:w-22 sm:h-22 rounded-xs bg-stone-200/90 dark:bg-stone-900/95 border-3 border-amber-500/80 dark:border-amber-400/80 mc-slot flex items-center justify-center p-2 shadow-md hover:scale-105 transition-transform pixelated">
            {renderOutputPixelArt(recipe)}

            {/* Stack count badge (bottom right) */}
            {recipe.outputCount > 1 && (
              <span className="absolute bottom-1 right-1.5 font-minecraft text-xs font-bold text-white drop-shadow-[1px_1px_0px_#000] z-10">
                {recipe.outputCount}
              </span>
            )}

            {/* Inset slot shine */}
            <div className="absolute top-1 left-1 w-2 h-2 bg-white/40 pointer-events-none" />
          </div>

          <div className="mt-2 text-center">
            <h4 className="text-xs font-bold text-stone-900 dark:text-white font-minecraft">
              {recipe.name}
            </h4>
            <span className="text-[10px] text-amber-600 dark:text-amber-400 font-minecraft font-bold">
              {recipe.outputCount}개 제작 완료
            </span>
          </div>
        </div>

      </div>

    </div>
  );
};
