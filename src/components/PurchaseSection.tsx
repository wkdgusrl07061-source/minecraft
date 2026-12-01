import React, { useState } from 'react';
import {
  ShoppingBag,
  Check,
  ExternalLink,
  Monitor,
  Gamepad2,
  Smartphone,
  Sparkles,
  Users,
  ShieldCheck,
  Copy,
  Layers,
  Compass,
} from 'lucide-react';
import { APP_IMAGES } from '../assets/images';

type PlatformFilter = 'all' | 'pc' | 'console_mobile';
type PurchaseMode = 'buy' | 'gamepass';
type FinderDevice = 'pc' | 'console' | 'mobile';
type FinderStyle = 'mods' | 'crossplay' | 'deluxe';

interface EditionSpec {
  id: string;
  name: string;
  englishName: string;
  platformCategory: 'pc' | 'console_mobile';
  platforms: string;
  priceBuy: string;
  priceNote: string;
  gamePassIncluded: boolean;
  gamePassNote?: string;
  recommended?: boolean;
  summary: string;
  highlights: string[];
  storeLinks: {
    label: string;
    url: string;
    primary?: boolean;
  }[];
  specs: string;
}

const EDITIONS_DATA: EditionSpec[] = [
  {
    id: 'java_bedrock',
    name: 'Java & Bedrock Edition',
    englishName: 'PC Standard Bundle',
    platformCategory: 'pc',
    platforms: 'Windows 10/11 · macOS · Linux',
    priceBuy: '₩36,000',
    priceNote: '1회 구매 영구 소장 · 향후 모든 업데이트 무료',
    gamePassIncluded: true,
    gamePassNote: 'PC Game Pass 구독 시 추가 비용 없이 플레이 가능',
    recommended: true,
    summary:
      '모드와 대형 커스텀 서버를 즐기는 Java 에디션과 콘솔·모바일 친구와 함께하는 Bedrock 에디션을 단 한 번의 구매로 모두 이용할 수 있는 PC 기본 번들입니다.',
    highlights: [
      'Java Edition + Bedrock Edition 통합 런처 제공',
      '26.3 Wilderness Bound 등 모든 신규 게임 드롭 평생 무료',
      '커스텀 스킨 · 셰이더 · 대형 모드팩(Modpack) 지원',
      '크로스 플랫폼 멀티플레이 및 공식 Realms 호환',
    ],
    storeLinks: [
      {
        label: 'Minecraft.net 공식 구매',
        url: 'https://www.minecraft.net/ko-kr/store/minecraft-java-bedrock-edition-pc',
        primary: true,
      },
      {
        label: 'Microsoft Store에서 보기',
        url: 'https://www.xbox.com/ko-KR/games/store/minecraft-java-bedrock-edition-for-pc/9NXP44L49SHJ',
      },
    ],
    specs: 'CPU: Intel i5-4690 / Ryzen 5 1500X 이상 · RAM: 8GB 권장 · GPU: OpenGL 4.4 / DirectX 11 지원',
  },
  {
    id: 'deluxe_pc',
    name: 'Deluxe Collection',
    englishName: 'PC Extended Bundle',
    platformCategory: 'pc',
    platforms: 'Windows 10/11 · 통합 런처 포함',
    priceBuy: '₩49,900',
    priceNote: 'Java & Bedrock 본편 + 마켓플레이스 추가 콘텐츠 포함',
    gamePassIncluded: false,
    gamePassNote: 'PC Game Pass 구독자는 별도 번들 할인 적용 가능',
    summary:
      'Java & Bedrock 본편에 더해 즉시 사용할 수 있는 1,600 마인코인, 엄선된 공식 모험 맵 5종, 텍스처 팩과 캐릭터 꾸미기 아이템이 함께 제공되는 확장 컬렉션입니다.',
    highlights: [
      'Java & Bedrock Edition 정식 본편 전체 포함',
      '1,600 마인코인(Minecoins) 즉시 지급',
      '공식 어드벤처 맵 5종 · 텍스처 팩 1종 포함',
      '스킨 팩 3종 · 캐릭터 생성기 아이템 5종 · 이모트 3종',
    ],
    storeLinks: [
      {
        label: '디럭스 컬렉션 공식 구매',
        url: 'https://www.minecraft.net/ko-kr/store/minecraft-deluxe-collection-pc',
        primary: true,
      },
      {
        label: 'Xbox PC 스토어 확인',
        url: 'https://www.xbox.com/ko-KR/games/store/minecraft-java-bedrock-edition-deluxe-collection/9NQGK1089N3M',
      },
    ],
    specs: 'CPU: Intel i5-4690 / Ryzen 5 1500X 이상 · RAM: 8GB 권장 · 저장공간: 4GB 이상 여유 공간',
  },
  {
    id: 'bedrock_console_mobile',
    name: 'Console & Mobile Edition',
    englishName: 'Bedrock Cross-Play',
    platformCategory: 'console_mobile',
    platforms: 'PS5/PS4 · Xbox · Nintendo Switch · iOS · Android',
    priceBuy: '₩9,900 ~ ₩39,800',
    priceNote: '모바일 ₩9,900 (앱스토어) · 콘솔 스토어별 상이',
    gamePassIncluded: true,
    gamePassNote: 'Xbox Game Pass 콘솔/얼티밋 멤버십에 본편 포함',
    summary:
      '거실 TV 앞의 콘솔이나 이동 중 스마트폰·태블릿에서 언제 어디서나 이어할 수 있으며, PC Bedrock 유저와도 별도 서버 설정 없이 바로 합류할 수 있습니다.',
    highlights: [
      'PC · 콘솔 · 모바일 간 원활한 크로스 플랫폼 멀티플레이',
      '컨트롤러 및 터치 조작 최적화 UI 기본 탑재',
      '마켓플레이스 애드온 · 텍스처 · 리얼름 클라우드 동기화',
      '로컬 분할 화면 협동 플레이 지원 (콘솔 기종별)',
    ],
    storeLinks: [
      {
        label: '전체 플랫폼 스토어 선택',
        url: 'https://www.minecraft.net/ko-kr/get-minecraft',
        primary: true,
      },
      {
        label: 'Google Play / App Store 안내',
        url: 'https://www.minecraft.net/ko-kr/store/minecraft-android-ios',
      },
    ],
    specs: 'iOS 13 이상 / Android 8.0 이상 (RAM 4GB 권장) · PlayStation / Xbox / Switch 최신 펌웨어',
  },
];

export const PurchaseSection: React.FC = () => {
  const [platformFilter, setPlatformFilter] = useState<PlatformFilter>('all');
  const [purchaseMode, setPurchaseMode] = useState<PurchaseMode>('buy');
  const [selectedEditionId, setSelectedEditionId] = useState<string>('java_bedrock');
  const [finderDevice, setFinderDevice] = useState<FinderDevice>('pc');
  const [finderStyle, setFinderStyle] = useState<FinderStyle>('mods');
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [copiedInvite, setCopiedInvite] = useState(false);

  const showcaseImageSrc = APP_IMAGES.editionShowcase;

  const visibleEditions = EDITIONS_DATA.filter(
    (ed) => platformFilter === 'all' || ed.platformCategory === platformFilter
  );

  const selectedEdition =
    EDITIONS_DATA.find((ed) => ed.id === selectedEditionId) || EDITIONS_DATA[0];

  // Edition recommender logic
  const getRecommendedFromFinder = (): EditionSpec => {
    if (finderDevice === 'console' || finderDevice === 'mobile') {
      return EDITIONS_DATA[2];
    }
    if (finderStyle === 'deluxe') {
      return EDITIONS_DATA[1];
    }
    return EDITIONS_DATA[0];
  };

  const finderResult = getRecommendedFromFinder();

  const handleApplyFinderRecommendation = () => {
    setSelectedEditionId(finderResult.id);
    if (finderResult.platformCategory === 'console_mobile') {
      setPlatformFilter('all');
    } else {
      setPlatformFilter('pc');
    }
    const el = document.getElementById('edition-cards-grid');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  const handleCopyInviteText = async () => {
    const inviteMessage = `[마인크래프트 원정대 초대] 추천 에디션: ${selectedEdition.name} (${selectedEdition.platforms}) — 지금 공식 스토어에서 함께 시작해요! ${selectedEdition.storeLinks[0].url}`;
    try {
      await navigator.clipboard.writeText(inviteMessage);
      setCopiedInvite(true);
      window.setTimeout(() => setCopiedInvite(false), 2200);
    } catch {
      setCopiedInvite(true);
      window.setTimeout(() => setCopiedInvite(false), 2200);
    }
  };

  return (
    <section
      id="purchase"
      className="w-full py-16 md:py-24 backdrop-soft-blur bg-white/70 dark:bg-slate-950/55 text-stone-900 dark:text-stone-100 border-b-2 border-stone-300 dark:border-indigo-950/80 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-400 mb-2 font-minecraft">
              <span>◆ [CHAPTER 07] 지금 모험을 시작하세요</span>
              <span aria-hidden="true" className="text-stone-400 dark:text-stone-600">·</span>
              <span>OFFICIAL EDITIONS & BUYER GUIDE</span>
            </div>
            <h2
              className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-stone-950 dark:text-white mb-2 font-minecraft"
              style={{ textWrap: 'balance' }}
            >
              직접 블록을 부수고 전설을 써 내려갈 시간
            </h2>
            <p className="text-stone-700 dark:text-stone-300 text-sm sm:text-base leading-relaxed font-normal">
              가이드를 모두 살펴보셨다면 이제 직접 오버월드의 첫 나무를 캐고, 깊은 어둠과 엔드의 끝까지 탐험할 차례입니다.
              플레이 환경에 맞는 공식 마인크래프트 에디션을 선택하고 안전하게 구매하세요.
            </p>
          </div>

          {/* Purchase Mode Switcher: Buy Forever vs PC Game Pass */}
          <div className="flex items-center gap-1 p-1 rounded-sm bg-stone-200/80 dark:bg-stone-900/90 border border-stone-300 dark:border-stone-700 shrink-0 self-start lg:self-auto font-minecraft">
            <button
              onClick={() => setPurchaseMode('buy')}
              className={`px-3.5 py-2 text-xs font-bold rounded-xs transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                purchaseMode === 'buy'
                  ? 'bg-emerald-500 text-stone-950 shadow-xs'
                  : 'text-stone-700 dark:text-stone-300 hover:text-stone-950 dark:hover:text-white'
              }`}
            >
              영구 소장 구매
            </button>
            <button
              onClick={() => setPurchaseMode('gamepass')}
              className={`px-3.5 py-2 text-xs font-bold rounded-xs transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                purchaseMode === 'gamepass'
                  ? 'bg-emerald-500 text-stone-950 shadow-xs'
                  : 'text-stone-700 dark:text-stone-300 hover:text-stone-950 dark:hover:text-white'
              }`}
            >
              Game Pass 체험
            </button>
          </div>
        </div>

        {/* Top Feature Split: Key Art Showcase + Interactive Edition Recommender */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch mb-12">
          {/* Left 7 cols: Cinematic Official Key Art Banner */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative h-full min-h-[280px] rounded-sm overflow-hidden border-2 border-stone-300 dark:border-stone-700 bg-white/80 dark:bg-stone-900 shadow-lg mc-advancement group">
              {!imageLoaded && !imageError && (
                <div className="absolute inset-0 bg-stone-200 dark:bg-stone-800 animate-pulse flex items-center justify-center">
                  <Compass className="w-10 h-10 text-emerald-500/50 animate-spin" />
                </div>
              )}

              {imageError ? (
                <div className="w-full h-full min-h-[280px] bg-gradient-to-br from-emerald-900 via-teal-900 to-slate-900 flex flex-col items-center justify-center p-8 text-center">
                  <ShoppingBag className="w-12 h-12 text-emerald-400 mb-3" />
                  <span className="text-lg font-bold text-white font-minecraft">
                    Minecraft: Java & Bedrock Edition
                  </span>
                  <span className="text-xs text-stone-300 mt-1">
                    오버월드 · 네더 · 엔드의 무한한 모험을 지금 소장하세요
                  </span>
                </div>
              ) : (
                <img
                  src={showcaseImageSrc}
                  alt="다이아몬드 검과 탐험 지도를 든 마인크래프트 모험가 키 아트"
                  referrerPolicy="no-referrer"
                  onLoad={() => setImageLoaded(true)}
                  onError={() => setImageError(true)}
                  className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-103 ${
                    imageLoaded ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              )}

              {/* Measured Contrast Scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/35 to-transparent pointer-events-none" />

              {/* Bottom Editorial Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 font-minecraft">
                <div className="flex flex-wrap items-center gap-2 text-xs text-emerald-300 font-bold mb-1.5">
                  <span>공식 정품 라이선스</span>
                  <span aria-hidden="true" className="text-stone-400">·</span>
                  <span>Java 26.3+ 무료 업데이트 평생 지원</span>
                  <span aria-hidden="true" className="text-stone-400">·</span>
                  <span>싱글 & 멀티플레이</span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white leading-snug mb-2">
                  한 번의 소장으로 평생 즐기는 끝없는 샌드박스 어드벤처
                </h3>
                <p className="text-xs text-stone-200 leading-relaxed max-w-xl font-sans">
                  정품 계정을 보유하면 마인크래프트 공식 런처에서 최신 Java 26.3 단풍 숲·버려진 야영지, 26.2 유황 동굴, 구리 시대와 시련의 회랑까지 
                  역대 모든 스냅샷과 커뮤니티 모드 서버, 친구와의 Realms 월드를 제약 없이 즐길 수 있습니다.
                </p>
              </div>
            </div>
          </div>

          {/* Right 5 cols: Interactive Edition Finder */}
          <div className="lg:col-span-5 p-5 sm:p-6 rounded-sm bg-white/85 dark:bg-stone-900/90 border-2 border-stone-300 dark:border-stone-700 mc-advancement flex flex-col justify-between gap-5">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <h3 className="text-base sm:text-lg font-bold text-stone-950 dark:text-white font-minecraft flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>나에게 맞는 에디션 찾기</span>
                </h3>
                <span className="text-xs text-stone-500 dark:text-stone-400 font-minecraft">
                  2단계 맞춤 진단
                </span>
              </div>

              {/* Step 1: Device */}
              <div className="mb-4">
                <div className="text-xs font-bold text-stone-700 dark:text-stone-300 mb-2 font-minecraft">
                  01. 주로 플레이할 기기는 무엇인가요?
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => setFinderDevice('pc')}
                    className={`flex flex-col items-center justify-center gap-1 p-2.5 rounded-xs border text-xs font-minecraft font-bold transition-colors cursor-pointer ${
                      finderDevice === 'pc'
                        ? 'bg-emerald-500/20 border-emerald-500 text-emerald-800 dark:text-emerald-300'
                        : 'bg-stone-100 dark:bg-stone-800/80 border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-700'
                    }`}
                  >
                    <Monitor className="w-4 h-4" />
                    <span className="whitespace-nowrap">PC</span>
                  </button>
                  <button
                    onClick={() => setFinderDevice('console')}
                    className={`flex flex-col items-center justify-center gap-1 p-2.5 rounded-xs border text-xs font-minecraft font-bold transition-colors cursor-pointer ${
                      finderDevice === 'console'
                        ? 'bg-emerald-500/20 border-emerald-500 text-emerald-800 dark:text-emerald-300'
                        : 'bg-stone-100 dark:bg-stone-800/80 border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-700'
                    }`}
                  >
                    <Gamepad2 className="w-4 h-4" />
                    <span className="whitespace-nowrap">콘솔</span>
                  </button>
                  <button
                    onClick={() => setFinderDevice('mobile')}
                    className={`flex flex-col items-center justify-center gap-1 p-2.5 rounded-xs border text-xs font-minecraft font-bold transition-colors cursor-pointer ${
                      finderDevice === 'mobile'
                        ? 'bg-emerald-500/20 border-emerald-500 text-emerald-800 dark:text-emerald-300'
                        : 'bg-stone-100 dark:bg-stone-800/80 border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-700'
                    }`}
                  >
                    <Smartphone className="w-4 h-4" />
                    <span className="whitespace-nowrap">모바일</span>
                  </button>
                </div>
              </div>

              {/* Step 2: Style */}
              <div>
                <div className="text-xs font-bold text-stone-700 dark:text-stone-300 mb-2 font-minecraft">
                  02. 어떤 모험 스타일을 선호하시나요?
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <button
                    onClick={() => setFinderStyle('mods')}
                    className={`p-2 rounded-xs border text-xs font-minecraft font-bold transition-colors cursor-pointer whitespace-nowrap ${
                      finderStyle === 'mods'
                        ? 'bg-emerald-500/20 border-emerald-500 text-emerald-800 dark:text-emerald-300'
                        : 'bg-stone-100 dark:bg-stone-800/80 border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-700'
                    }`}
                  >
                    모드 & 대형 서버
                  </button>
                  <button
                    onClick={() => setFinderStyle('crossplay')}
                    className={`p-2 rounded-xs border text-xs font-minecraft font-bold transition-colors cursor-pointer whitespace-nowrap ${
                      finderStyle === 'crossplay'
                        ? 'bg-emerald-500/20 border-emerald-500 text-emerald-800 dark:text-emerald-300'
                        : 'bg-stone-100 dark:bg-stone-800/80 border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-700'
                    }`}
                  >
                    친구와 협동 멀티
                  </button>
                  <button
                    onClick={() => setFinderStyle('deluxe')}
                    className={`p-2 rounded-xs border text-xs font-minecraft font-bold transition-colors cursor-pointer whitespace-nowrap ${
                      finderStyle === 'deluxe'
                        ? 'bg-emerald-500/20 border-emerald-500 text-emerald-800 dark:text-emerald-300'
                        : 'bg-stone-100 dark:bg-stone-800/80 border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-700'
                    }`}
                  >
                    꾸미기 & 추가 맵
                  </button>
                </div>
              </div>
            </div>

            {/* Live Recommendation Result Box */}
            <div className="p-4 rounded-xs bg-stone-100/90 dark:bg-stone-950/80 border border-stone-300 dark:border-stone-700 mc-slot">
              <div className="flex items-center justify-between gap-2 text-xs text-emerald-700 dark:text-emerald-400 font-bold mb-1 font-minecraft">
                <span>맞춤 추천 에디션</span>
                <span className="tabular-nums text-stone-900 dark:text-white">
                  {purchaseMode === 'gamepass' && finderResult.gamePassIncluded
                    ? 'Game Pass 포함'
                    : finderResult.priceBuy}
                </span>
              </div>
              <div className="text-base font-bold text-stone-950 dark:text-white font-minecraft mb-1">
                {finderResult.name}
              </div>
              <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed mb-3">
                {finderDevice === 'pc' && finderStyle === 'crossplay'
                  ? 'PC 번들에 포함된 Bedrock 에디션으로 콘솔·모바일 친구와 즉시 크로스플레이가 가능합니다.'
                  : finderResult.summary}
              </p>
              <button
                onClick={handleApplyFinderRecommendation}
                className="w-full py-2.5 px-4 rounded-sm bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-bold text-xs font-minecraft mc-btn transition-transform cursor-pointer flex items-center justify-center gap-2"
              >
                <Check className="w-4 h-4" />
                <span>이 에디션 선택하고 구매 링크 보기</span>
              </button>
            </div>
          </div>
        </div>

        {/* Platform Filter Tabs */}
        <div
          id="edition-cards-grid"
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6"
        >
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => setPlatformFilter('all')}
              className={`px-3.5 py-2 text-xs font-minecraft font-bold rounded-xs transition-transform cursor-pointer mc-btn whitespace-nowrap shrink-0 ${
                platformFilter === 'all'
                  ? 'bg-emerald-600 text-white border border-emerald-400'
                  : 'bg-stone-200 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-300 dark:hover:bg-stone-700'
              }`}
            >
              전체 에디션 ({EDITIONS_DATA.length})
            </button>
            <button
              onClick={() => setPlatformFilter('pc')}
              className={`px-3.5 py-2 text-xs font-minecraft font-bold rounded-xs transition-transform cursor-pointer mc-btn whitespace-nowrap shrink-0 ${
                platformFilter === 'pc'
                  ? 'bg-emerald-600 text-white border border-emerald-400'
                  : 'bg-stone-200 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-300 dark:hover:bg-stone-700'
              }`}
            >
              PC 전용 번들 (2)
            </button>
            <button
              onClick={() => setPlatformFilter('console_mobile')}
              className={`px-3.5 py-2 text-xs font-minecraft font-bold rounded-xs transition-transform cursor-pointer mc-btn whitespace-nowrap shrink-0 ${
                platformFilter === 'console_mobile'
                  ? 'bg-emerald-600 text-white border border-emerald-400'
                  : 'bg-stone-200 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-300 dark:hover:bg-stone-700'
              }`}
            >
              콘솔 · 모바일 (1)
            </button>
          </div>

          <div className="text-xs text-stone-600 dark:text-stone-400 font-minecraft">
            카드를 클릭하면 하단 공식 스토어 및 사양 안내가 전환됩니다
          </div>
        </div>

        {/* Editions Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
          {visibleEditions.map((edition) => {
            const isSelected = selectedEdition.id === edition.id;
            return (
              <div
                key={edition.id}
                onClick={() => setSelectedEditionId(edition.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedEditionId(edition.id);
                  }
                }}
                className={`p-6 rounded-sm flex flex-col justify-between transition-all cursor-pointer mc-advancement ${
                  isSelected
                    ? 'bg-white dark:bg-stone-900 border-2 border-emerald-500 shadow-lg'
                    : 'bg-white/80 dark:bg-stone-900/85 border border-stone-300 dark:border-stone-700 hover:border-emerald-400/70'
                }`}
              >
                <div>
                  {/* Quiet 1-line metadata kicker (no pill enclosure) */}
                  <div className="flex items-center justify-between gap-2 text-xs font-minecraft mb-2">
                    <span className="text-emerald-700 dark:text-emerald-400 font-bold">
                      {edition.recommended ? '★ 가장 많이 선택하는 표준 번들' : edition.englishName}
                    </span>
                    {isSelected && (
                      <span className="text-emerald-600 dark:text-emerald-300 font-bold">
                        [선택됨]
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-stone-950 dark:text-white font-minecraft mb-1">
                    {edition.name}
                  </h3>
                  <div className="text-xs text-stone-500 dark:text-stone-400 mb-4 font-minecraft">
                    {edition.platforms}
                  </div>

                  {/* Price Block */}
                  <div className="pb-4 mb-4 border-b border-stone-200 dark:border-stone-800">
                    {purchaseMode === 'gamepass' ? (
                      <>
                        <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 font-minecraft tabular-nums">
                          {edition.gamePassIncluded ? 'Game Pass 포함' : edition.priceBuy}
                        </div>
                        <div className="text-xs text-stone-600 dark:text-stone-400 mt-1">
                          {edition.gamePassNote}
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="text-2xl font-extrabold text-stone-950 dark:text-white font-minecraft tabular-nums">
                          {edition.priceBuy}
                        </div>
                        <div className="text-xs text-stone-600 dark:text-stone-400 mt-1">
                          {edition.priceNote}
                        </div>
                      </>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed mb-5">
                    {edition.summary}
                  </p>

                  {/* Feature List */}
                  <ul className="space-y-2.5 mb-6">
                    {edition.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-stone-700 dark:text-stone-300"
                      >
                        <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Single Primary External Store CTA */}
                <a
                  href={edition.storeLinks[0].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className={`w-full py-2.5 px-4 rounded-sm font-bold text-xs font-minecraft mc-btn transition-transform flex items-center justify-center gap-2 whitespace-nowrap ${
                    isSelected || edition.recommended
                      ? 'bg-emerald-500 hover:bg-emerald-400 text-stone-950'
                      : 'bg-stone-200 dark:bg-stone-800 hover:bg-stone-300 dark:hover:bg-stone-700 text-stone-900 dark:text-stone-100 border border-stone-300 dark:border-stone-600'
                  }`}
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>{edition.storeLinks[0].label}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            );
          })}
        </div>

        {/* Selected Edition Checkout & Store Details Bar */}
        <div className="p-6 rounded-sm bg-white/85 dark:bg-stone-900/90 border-2 border-stone-300 dark:border-stone-700 mc-gui-window">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-2.5">
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-400 font-minecraft">
                <ShieldCheck className="w-4 h-4" />
                <span>선택된 에디션 상세 및 공식 스토어 경로</span>
                <span aria-hidden="true" className="text-stone-400 dark:text-stone-600">·</span>
                <span className="text-stone-600 dark:text-stone-400">{selectedEdition.platforms}</span>
              </div>
              <h4 className="text-lg sm:text-xl font-bold text-stone-950 dark:text-white font-minecraft">
                {selectedEdition.name} ({selectedEdition.priceBuy})
              </h4>
              <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                <strong className="text-stone-800 dark:text-stone-200">권장 사양 및 호환성:</strong>{' '}
                {selectedEdition.specs}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-stone-600 dark:text-stone-400 font-minecraft">
                <span className="flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-emerald-500" />
                  Microsoft 계정 1개로 안전한 정품 보관
                </span>
                <span className="flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-sky-500" />
                  친구 초대 및 멀티플레이 서버 즉시 접속
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-2.5">
              <div className="flex flex-wrap gap-2.5">
                {selectedEdition.storeLinks.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex-1 min-w-[180px] py-2.5 px-4 rounded-sm font-bold text-xs font-minecraft mc-btn flex items-center justify-center gap-2 whitespace-nowrap transition-transform ${
                      link.primary
                        ? 'bg-emerald-500 hover:bg-emerald-400 text-stone-950'
                        : 'bg-stone-200 dark:bg-stone-800 hover:bg-stone-300 dark:hover:bg-stone-700 text-stone-900 dark:text-stone-100 border border-stone-300 dark:border-stone-600'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ))}
              </div>

              <button
                onClick={handleCopyInviteText}
                className="w-full py-2 px-4 rounded-sm bg-stone-100 dark:bg-stone-800/90 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-700 dark:text-stone-200 border border-stone-300 dark:border-stone-600 text-xs font-bold font-minecraft mc-btn transition-colors cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap"
              >
                {copiedInvite ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    <span className="text-emerald-600 dark:text-emerald-400">
                      친구 초대 구매 안내 문구가 복사되었습니다
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>친구에게 함께 구매할 에디션 링크 복사하기</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
