import React, { useState, useMemo } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  AreaChart,
  Area,
  CartesianGrid,
  Cell,
} from 'recharts';
import { BIOMES_DATA } from '../data/minecraftAdventureData';
import { useAdventureProgress } from '../context/AdventureProgressContext';
import { Compass, Mountain, RotateCcw } from 'lucide-react';

interface CustomTooltipProps {
  active?: boolean;
  payload?: any[];
  label?: string;
}

// Minecraft styled lore tooltip for Recharts
const MinecraftChartTooltip: React.FC<CustomTooltipProps> = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="p-3 rounded-xs mc-tooltip text-xs font-minecraft border-2 border-purple-800 shadow-xl z-50">
        <p className="text-yellow-300 font-bold mb-1.5 border-b border-purple-900/60 pb-1">
          {label}
        </p>
        <div className="space-y-1">
          {payload.map((entry: any, index: number) => (
            <div key={`item-${index}`} className="flex items-center justify-between gap-3 text-stone-200">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-xs inline-block" style={{ backgroundColor: entry.color || entry.fill }} />
                <span>{entry.name}:</span>
              </span>
              <span className="font-bold text-emerald-400">
                {entry.value} {entry.unit || ''}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return null;
};

export const ExplorerDashboardSection: React.FC = () => {
  const {
    visitedBiomeIds,
    toggleBiomeVisited,
    markAllBiomesVisited: markAllVisited,
    resetBiomesToDefault,
  } = useAdventureProgress();

  // 1. Dimension Discovery Progress Data for BarChart
  const dimensionStats = useMemo(() => {
    const dimensions = [
      { id: 'overworld', name: '오버월드', total: 0, visited: 0, color: '#10b981' },
      { id: 'nether', name: '네더', total: 0, visited: 0, color: '#f59e0b' },
      { id: 'the_end', name: '디 엔드', total: 0, visited: 0, color: '#a855f7' },
    ];

    BIOMES_DATA.forEach((biome) => {
      const dim = dimensions.find((d) => d.id === biome.dimension);
      if (dim) {
        dim.total += 1;
        if (visitedBiomeIds.includes(biome.id)) {
          dim.visited += 1;
        }
      }
    });

    return dimensions.map((d) => ({
      name: d.name,
      발견율: Math.round((d.visited / (d.total || 1)) * 100),
      탐사완료: d.visited,
      미개척: d.total - d.visited,
      total: d.total,
      fillColor: d.color,
    }));
  }, [visitedBiomeIds]);

  // Overall KPIs
  const totalBiomes = BIOMES_DATA.length;
  const discoveredCount = visitedBiomeIds.length;
  const overallPercentage = Math.round((discoveredCount / totalBiomes) * 100);

  // 2. Explorer Competency Radar Data
  const radarData = useMemo(() => {
    const hasDeepDark = visitedBiomeIds.includes('deep_dark');
    const hasNether = visitedBiomeIds.includes('nether_wastes') || visitedBiomeIds.includes('soul_sand_valley');
    const hasEnd = visitedBiomeIds.includes('end_highlands');
    const hasLush = visitedBiomeIds.includes('lush_caves');
    const hasPeaks = visitedBiomeIds.includes('jagged_peaks');

    return [
      { subject: '심연 잠입', value: hasDeepDark ? 95 : 30, fullMark: 100 },
      { subject: '고공 활강', value: hasPeaks || hasEnd ? 90 : 40, fullMark: 100 },
      { subject: '지옥 생존', value: hasNether ? 85 : 35, fullMark: 100 },
      { subject: '공허 정복', value: hasEnd ? 100 : 25, fullMark: 100 },
      { subject: '지하자원 채광', value: hasLush ? 80 : 50, fullMark: 100 },
      { subject: '위험 대응력', value: Math.min(100, Math.round(overallPercentage * 1.05) + 15), fullMark: 100 },
    ];
  }, [visitedBiomeIds, overallPercentage]);

  // 3. Altitude (Y-Level) Hazard & Exploration Time Profile for AreaChart
  const altitudeProfileData = [
    { level: 'Y=256 뾰족산', safeRatio: 35, dangerHazard: 65, altitude: 256 },
    { level: 'Y=120 운무림', safeRatio: 70, dangerHazard: 30, altitude: 120 },
    { level: 'Y=64 지표면', safeRatio: 85, dangerHazard: 15, altitude: 64 },
    { level: 'Y=10 무성한동굴', safeRatio: 60, dangerHazard: 40, altitude: 10 },
    { level: 'Y=-30 심층암', safeRatio: 30, dangerHazard: 70, altitude: -30 },
    { level: 'Y=-58 깊은어둠', safeRatio: 5, dangerHazard: 95, altitude: -58 },
  ];

  return (
    <section id="dashboard" className="w-full py-16 md:py-24 backdrop-soft-blur bg-white/70 dark:bg-slate-950/55 text-stone-900 dark:text-stone-100 border-b-2 border-stone-300 dark:border-indigo-950/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-400 mb-2 font-minecraft">
              <span>◆ [CHAPTER 06] 탐험 통계 & 바이옴 발견율 대시보드</span>
              <span aria-hidden="true" className="text-stone-400 dark:text-stone-600">·</span>
              <span>METRICS & DISCOVERY RADAR</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-stone-950 dark:text-white mb-2 font-minecraft" style={{ textWrap: 'balance' }}>
              나만의 마인크래프트 탐험 진척도 & 바이옴 정복율
            </h2>
            <p className="text-stone-700 dark:text-stone-300 text-sm sm:text-base max-w-2xl font-normal">
              오버월드, 네더, 디 엔드 3대 차원의 미개척 생태계 발견 현황과 생존 위험도 프로필을 
              Recharts 기반의 인터랙티브 대시보드로 시각화하여 탐험 진행률을 한눈에 파악하세요.
            </p>
          </div>

          {/* Quick All / Reset Toggle */}
          <div className="flex items-center gap-2 p-1.5 backdrop-soft-blur bg-stone-200/90 dark:bg-stone-950/90 rounded-sm border-2 border-stone-400 dark:border-stone-700 shadow-md">
            <button
              onClick={() => markAllVisited(discoveredCount < totalBiomes)}
              className="px-3.5 py-1.5 rounded-sm bg-emerald-600 hover:bg-emerald-500 text-stone-950 font-bold text-xs transition-transform cursor-pointer shadow-xs mc-btn font-minecraft border border-emerald-400"
            >
              {discoveredCount === totalBiomes ? '전체 초기화' : '전체 바이옴 정복'}
            </button>
            <button
              onClick={resetBiomesToDefault}
              className="flex items-center gap-1 px-3 py-1.5 rounded-sm bg-stone-300 dark:bg-stone-800 hover:bg-stone-400 dark:hover:bg-stone-700 text-stone-700 dark:text-stone-300 text-xs font-minecraft transition-colors cursor-pointer border border-stone-400 dark:border-stone-600 mc-btn"
              title="초기 샘플 데이터 복원"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>기본값</span>
            </button>
          </div>
        </div>

        {/* ======================================================== */}
        {/* ROW 1: 4 KEY MINECRAFT STAT KPI CARDS                    */}
        {/* ======================================================== */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          
          <div className="p-4 rounded-sm bg-white/90 dark:bg-stone-900/90 border-2 border-stone-300 dark:border-stone-700 mc-advancement shadow-md flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xs bg-emerald-100 dark:bg-emerald-950/60 border border-emerald-400 flex items-center justify-center text-emerald-600 dark:text-emerald-400 text-xl font-minecraft mc-slot shrink-0">
              🗺
            </div>
            <div>
              <span className="text-[10px] font-minecraft font-bold text-stone-500 dark:text-stone-400 uppercase block">
                전체 발견율
              </span>
              <div className="flex items-baseline gap-1.5">
                <span className="text-xl sm:text-2xl font-bold font-minecraft text-emerald-600 dark:text-emerald-400">
                  {overallPercentage}%
                </span>
                <span className="text-[11px] font-minecraft text-stone-500">
                  ({discoveredCount}/{totalBiomes})
                </span>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-sm bg-white/90 dark:bg-stone-900/90 border-2 border-stone-300 dark:border-stone-700 mc-advancement shadow-md flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xs bg-amber-100 dark:bg-amber-950/60 border border-amber-400 flex items-center justify-center text-amber-600 dark:text-amber-400 text-xl font-minecraft mc-slot shrink-0">
              🧭
            </div>
            <div>
              <span className="text-[10px] font-minecraft font-bold text-stone-500 dark:text-stone-400 uppercase block">
                누적 탐험 거리
              </span>
              <div className="flex items-baseline gap-1.5">
                <span className="text-xl sm:text-2xl font-bold font-minecraft text-amber-600 dark:text-amber-400">
                  {(discoveredCount * 6420).toLocaleString()}
                </span>
                <span className="text-[11px] font-minecraft text-stone-500">
                  블록
                </span>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-sm bg-white/90 dark:bg-stone-900/90 border-2 border-stone-300 dark:border-stone-700 mc-advancement shadow-md flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xs bg-purple-100 dark:bg-purple-950/60 border border-purple-400 flex items-center justify-center text-purple-600 dark:text-purple-400 text-xl font-minecraft mc-slot shrink-0">
              👑
            </div>
            <div>
              <span className="text-[10px] font-minecraft font-bold text-stone-500 dark:text-stone-400 uppercase block">
                발전 과제 등급
              </span>
              <div className="flex items-baseline gap-1.5">
                <span className="text-xl sm:text-2xl font-bold font-minecraft text-purple-600 dark:text-purple-400">
                  {overallPercentage === 100 ? '차원 지배자' : overallPercentage >= 70 ? '마스터 탐험가' : '방랑 개척자'}
                </span>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-sm bg-white/90 dark:bg-stone-900/90 border-2 border-stone-300 dark:border-stone-700 mc-advancement shadow-md flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xs bg-red-100 dark:bg-red-950/60 border border-red-400 flex items-center justify-center text-red-600 dark:text-red-400 text-xl font-minecraft mc-slot shrink-0">
              ⚔
            </div>
            <div>
              <span className="text-[10px] font-minecraft font-bold text-stone-500 dark:text-stone-400 uppercase block">
                평균 위험도 극복
              </span>
              <div className="flex items-baseline gap-1.5">
                <span className="text-xl sm:text-2xl font-bold font-minecraft text-red-600 dark:text-red-400">
                  LV. {(3.2 + (discoveredCount * 0.2)).toFixed(1)}
                </span>
                <span className="text-[11px] font-minecraft text-stone-500">
                  / 5.0
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* 100% Discovery Achievement Banner */}
        {overallPercentage === 100 && (
          <div className="mb-8 p-4 rounded-sm bg-stone-950 text-white border-2 border-yellow-500 mc-slot flex flex-wrap items-center justify-between gap-3 shadow-xl">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🏆</span>
              <div>
                <span className="text-xs font-minecraft font-bold text-yellow-400 block">
                  ★ 특별 발전 과제 달성: 모험의 시간 (Adventuring Time)
                </span>
                <span className="text-xs text-stone-300 font-minecraft">
                  모든 미개척 바이옴을 발견하여 발전 과제 트리의 [모험의 시간]도 자동 해금되었습니다!
                </span>
              </div>
            </div>
            <span className="px-3 py-1 rounded-xs bg-yellow-500 text-stone-950 font-minecraft font-bold text-xs mc-btn">
              100% COMPLETE
            </span>
          </div>
        )}

        {/* ======================================================== */}
        {/* ROW 2: RECHARTS VISUALIZATION GRIDS                      */}
        {/* ======================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
          
          {/* Chart 1: BarChart for Dimension Discovery Rate */}
          <div className="lg:col-span-7 p-5 sm:p-6 rounded-sm bg-white/95 dark:bg-stone-900/95 border-2 border-stone-400 dark:border-stone-700 mc-advancement shadow-md flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-xs bg-emerald-500 shadow-xs" />
                  <h3 className="text-sm sm:text-base font-bold font-minecraft text-stone-900 dark:text-white">
                    3대 차원별 바이옴 정복률 (%)
                  </h3>
                </div>
                <span className="text-[11px] font-minecraft text-stone-500 dark:text-stone-400">
                  오버월드 · 네더 · 엔드
                </span>
              </div>
              <p className="text-xs text-stone-600 dark:text-stone-400 mb-6 font-normal">
                각 차원별 등록된 총 바이옴 대비 플레이어의 방문 완료 비율을 막대그래프로 비교합니다.
              </p>
            </div>

            <div className="w-full h-64 sm:h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={dimensionStats}
                  margin={{ top: 10, right: 20, left: -10, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#52525b" opacity={0.25} />
                  <XAxis
                    dataKey="name"
                    stroke="#71717a"
                    tick={{ fontFamily: 'Galmuri11, monospace', fontSize: 12 }}
                  />
                  <YAxis
                    stroke="#71717a"
                    domain={[0, 100]}
                    unit="%"
                    tick={{ fontFamily: 'Galmuri11, monospace', fontSize: 11 }}
                  />
                  <Tooltip content={<MinecraftChartTooltip />} />
                  <Legend
                    wrapperStyle={{ fontFamily: 'Galmuri11, monospace', fontSize: '11px', paddingTop: '10px' }}
                  />
                  <Bar dataKey="발견율" name="차원 정복율" unit="%" radius={[2, 2, 0, 0]}>
                    {dimensionStats.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fillColor} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-3 border-t border-stone-200 dark:border-stone-800 text-center font-minecraft text-xs">
              {dimensionStats.map((d) => (
                <div key={d.name} className="p-2 rounded-xs bg-stone-100 dark:bg-stone-950 border border-stone-300 dark:border-stone-800 mc-slot">
                  <span className="text-stone-500 text-[10px] block">{d.name}</span>
                  <strong className="text-stone-900 dark:text-white">{d.탐사완료}/{d.total} 개</strong>
                  <span className="text-[10px] block font-bold" style={{ color: d.fillColor }}>{d.발견율}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Chart 2: RadarChart for Explorer Competencies */}
          <div className="lg:col-span-5 p-5 sm:p-6 rounded-sm bg-white/95 dark:bg-stone-900/95 border-2 border-stone-400 dark:border-stone-700 mc-advancement shadow-md flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-xs bg-purple-500 shadow-xs" />
                  <h3 className="text-sm sm:text-base font-bold font-minecraft text-stone-900 dark:text-white">
                    원정대 환경 적응 레이더
                  </h3>
                </div>
                <span className="text-[11px] font-minecraft text-purple-600 dark:text-purple-400 font-bold">
                  RADAR
                </span>
              </div>
              <p className="text-xs text-stone-600 dark:text-stone-400 mb-4 font-normal">
                탐험한 바이옴 지형과 유적 성향에 기반한 6대 모험 생존 적응력 분석.
              </p>
            </div>

            <div className="w-full h-64 sm:h-72">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
                  <PolarGrid stroke="#71717a" opacity={0.3} />
                  <PolarAngleAxis
                    dataKey="subject"
                    stroke="#a1a1aa"
                    tick={{ fontFamily: 'Galmuri11, monospace', fontSize: 11 }}
                  />
                  <PolarRadiusAxis
                    angle={30}
                    domain={[0, 100]}
                    stroke="#52525b"
                    tick={false}
                  />
                  <Radar
                    name="탐험 적응도"
                    dataKey="value"
                    stroke="#10b981"
                    fill="#10b981"
                    fillOpacity={0.45}
                  />
                  <Tooltip content={<MinecraftChartTooltip />} />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            <div className="p-2.5 rounded-xs bg-stone-100 dark:bg-stone-950 border border-stone-300 dark:border-stone-800 text-[11px] font-minecraft text-stone-600 dark:text-stone-400 flex items-center justify-between mc-slot">
              <span>최고 적응 영역:</span>
              <strong className="text-emerald-600 dark:text-emerald-400">
                {radarData.reduce((prev, curr) => (curr.value > prev.value ? curr : prev)).subject}
              </strong>
            </div>
          </div>

        </div>

        {/* ======================================================== */}
        {/* ROW 3: ALTITUDE Y-LEVEL HAZARD AREA CHART + BIOME TOGGLE */}
        {/* ======================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
          
          {/* Chart 3: Altitude Y-Level Profile AreaChart */}
          <div className="lg:col-span-6 p-5 sm:p-6 rounded-sm bg-white/95 dark:bg-stone-900/95 border-2 border-stone-400 dark:border-stone-700 mc-advancement shadow-md">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Mountain className="w-4 h-4 text-sky-500" />
                <h3 className="text-sm sm:text-base font-bold font-minecraft text-stone-900 dark:text-white">
                  Y좌표 고도/심도별 위험도 & 안전 구역 프로필
                </h3>
              </div>
              <span className="text-[10px] font-minecraft text-amber-600 dark:text-amber-400">
                [ALTITUDE STATS]
              </span>
            </div>
            <p className="text-xs text-stone-600 dark:text-stone-400 mb-5 font-normal">
              Y=320 하늘 높은 설산 정상부터 Y=-58 고대 도시 심연 바닥까지의 고도별 위험도 지수 추이입니다.
            </p>

            <div className="w-full h-56 sm:h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={altitudeProfileData}
                  margin={{ top: 10, right: 10, left: -15, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="dangerGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0.05} />
                    </linearGradient>
                    <linearGradient id="safeGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#38bdf8" stopOpacity={0.05} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#52525b" opacity={0.2} />
                  <XAxis
                    dataKey="level"
                    stroke="#71717a"
                    tick={{ fontFamily: 'Galmuri11, monospace', fontSize: 10 }}
                  />
                  <YAxis
                    stroke="#71717a"
                    domain={[0, 100]}
                    unit="%"
                    tick={{ fontFamily: 'Galmuri11, monospace', fontSize: 10 }}
                  />
                  <Tooltip content={<MinecraftChartTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="dangerHazard"
                    name="위험도 (낙하/몬스터)"
                    stroke="#ef4444"
                    fillOpacity={1}
                    fill="url(#dangerGradient)"
                  />
                  <Area
                    type="monotone"
                    dataKey="safeRatio"
                    name="안전 거점 확보율"
                    stroke="#38bdf8"
                    fillOpacity={1}
                    fill="url(#safeGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Interactive Biome Discovery Checklist / Simulator Grid */}
          <div className="lg:col-span-6 p-5 sm:p-6 rounded-sm bg-white/95 dark:bg-stone-900/95 border-2 border-stone-400 dark:border-stone-700 mc-advancement shadow-md flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Compass className="w-4 h-4 text-emerald-500" />
                  <h3 className="text-sm sm:text-base font-bold font-minecraft text-stone-900 dark:text-white">
                    실시간 바이옴 탐사 체크보드 (Simulator)
                  </h3>
                </div>
                <span className="text-[10px] font-minecraft text-emerald-600 dark:text-emerald-400 font-bold">
                  {discoveredCount} / {totalBiomes} 방문
                </span>
              </div>
              <p className="text-xs text-stone-600 dark:text-stone-400 mb-4 font-normal">
                아래 바이옴을 클릭하여 방문 상태를 토글하면 상단 통계 차트와 발견율이 실시간으로 갱신됩니다.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-64 overflow-y-auto pr-1 scrollbar-thin">
              {BIOMES_DATA.map((biome) => {
                const isVisited = visitedBiomeIds.includes(biome.id);

                return (
                  <button
                    key={biome.id}
                    onClick={() => toggleBiomeVisited(biome.id)}
                    className={`p-2 rounded-xs border text-left transition-all cursor-pointer flex items-center justify-between mc-slot ${
                      isVisited
                        ? 'bg-emerald-50/90 dark:bg-emerald-950/40 border-emerald-400 text-stone-900 dark:text-white'
                        : 'bg-stone-100/70 dark:bg-stone-950/60 border-stone-300 dark:border-stone-800 text-stone-500 dark:text-stone-400 hover:border-stone-400'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <div className={`w-4 h-4 rounded-xs flex items-center justify-center font-minecraft text-[10px] font-bold shrink-0 ${
                        isVisited ? 'bg-emerald-600 text-stone-950' : 'bg-stone-300 dark:bg-stone-800 text-stone-400'
                      }`}>
                        {isVisited ? '✓' : ''}
                      </div>
                      <span className="text-xs font-minecraft font-semibold truncate">
                        {biome.name.split('(')[0].trim()}
                      </span>
                    </div>

                    <span className={`text-[10px] font-minecraft px-1.5 py-0.5 rounded-xs shrink-0 ${
                      biome.dimension === 'overworld'
                        ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                        : biome.dimension === 'nether'
                        ? 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300'
                        : 'bg-purple-100 dark:bg-purple-950 text-purple-800 dark:text-purple-300'
                    }`}>
                      {biome.dimension === 'overworld' ? '지상' : biome.dimension === 'nether' ? '네더' : '엔드'}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="pt-3 mt-3 border-t border-stone-200 dark:border-stone-800 flex items-center justify-between text-[11px] font-minecraft text-stone-500 dark:text-stone-400">
              <span>TIP: 고대 도시(Deep Dark)와 엔드 섬 발견 시 레이더 점수가 급상승합니다!</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
