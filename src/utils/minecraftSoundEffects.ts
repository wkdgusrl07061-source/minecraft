// Procedural Web Audio API sound synthesizer for authentic Minecraft mob sound effects
// Completely client-side, zero external assets, zero 404s, works instantly on hover/click.

export interface MobSoundMeta {
  label: string;
  description: string;
  quote: string;
  icon: string;
  durationMs: number;
}

export const MOB_SOUND_METADATA: Record<string, MobSoundMeta> = {
  zombie: {
    label: '좀비 신음 (Groan)',
    description: '낮게 깔리는 그로울링과 "으어어어-" 울부짖음',
    quote: '으어어어... (Bruuuh...)',
    icon: '🧟',
    durationMs: 1400,
  },
  creeper: {
    label: '자폭 신관 지지직 & 폭발',
    description: '1.2초간 점점 빨라지는 "치이이익..." 후 "콰앙!" 자폭',
    quote: 'Tssssssss... 💥 콰앙!',
    icon: '💣',
    durationMs: 1800,
  },
  warden: {
    label: '심연 심장박동 & 스컬크 포효',
    description: '지하 깊은 곳에서 울리는 두 번의 심장 쿵쾅거림과 공포의 초음파',
    quote: '쿵... 쿵... 콰아아악-!',
    icon: '💠',
    durationMs: 1600,
  },
  ender_dragon: {
    label: '엔더 드래곤 포효 (Dragon Roar)',
    description: '하늘을 뒤흔드는 거대 드래곤의 위압적인 저음 포효',
    quote: '크르르르... 크아아아악!',
    icon: '🐉',
    durationMs: 1600,
  },
  breeze: {
    label: '돌풍 소용돌이 & 바람 탄환',
    description: '회오리 바람 휘파람 소리와 통통 튀는 돌풍구 방출음',
    quote: '휘이이익- 퐁! 💨',
    icon: '🌀',
    durationMs: 1200,
  },
  enderman: {
    label: '차원 왜곡 비명 & 텔레포트',
    description: '시선을 마주쳤을 때의 지직거리는 전자 비명과 순간이동음',
    quote: '비이이익- 슉! (Vwoop)',
    icon: '👁',
    durationMs: 1100,
  },
  piglin_brute: {
    label: '광전사 콧김 & 저돌적 꿀꿀',
    description: '황금 도끼를 휘두르며 돌진할 때 내는 거친 돼지 숨소리',
    quote: '크륵- 끄어엉!',
    icon: '🪓',
    durationMs: 900,
  },
  shulker: {
    label: '껍데기 개폐 & 유도탄 발사',
    description: '단단한 상자가 열리는 딸깍 소리와 몽환적인 유도탄 발사음',
    quote: '딱! 삐이이유웅~',
    icon: '📦',
    durationMs: 800,
  },
  evoker: {
    label: '소환사 "울롤로" 주문 & 송곳니',
    description: '사악한 일리저 마법사의 양손 주문 영창과 바닥 송곳니',
    quote: '울~롤~롤~로! 찰칵!',
    icon: '🧙',
    durationMs: 1300,
  },
  creaking: {
    label: '크리킹 나무 삐걱 & 심장 공명',
    description: '창백한 정원의 밤, 시선을 돌리는 순간 울리는 고목의 삐걱거림',
    quote: '끼이익... 툭... (Creaking Bark)',
    icon: '🪵',
    durationMs: 1200,
  },
  sulfur_cube: {
    label: '유황 거품 부글거림',
    description: '지하 유황 웅덩이에서 끓어오르는 유황 큐브의 기포 소리',
    quote: '보글보글... 푸쉬이익!',
    icon: '🟨',
    durationMs: 1100,
  },
  iron_golem: {
    label: '강철 거인 발걸음 & 타격',
    description: '묵직한 강철 몸체가 울리는 금속성 충격음',
    quote: '쿵! 철컥- (Iron Clang)',
    icon: '🤖',
    durationMs: 900,
  },
  copper_golem: {
    label: '구리 골렘 딸깍 & 종소리',
    description: '구리 피뢰침과 금속 관절이 부딪히는 맑은 구리 공명음',
    quote: '딸깍- 댕! (Copper Step)',
    icon: '🧡',
    durationMs: 850,
  },
  snow_golem: {
    label: '눈덩이 투척 휙',
    description: '시원한 바람을 가르는 눈덩이 발사와 가벼운 눈 밟기',
    quote: '휙! 퍽! (Snowball Throw)',
    icon: '⛄',
    durationMs: 700,
  },
  allay: {
    label: '알레이 맑은 방울음',
    description: '영혼의 요정이 맑고 높은 화음으로 흥얼거리는 소리',
    quote: '띠리링~ ♪ (Allay Chime)',
    icon: '🧚',
    durationMs: 1000,
  },
  wolf: {
    label: '늑대 짖음 & 하울링',
    description: '충성스러운 동료 늑대의 힘찬 짖음 소리',
    quote: '멍! 멍! (Wolf Bark)',
    icon: '🐺',
    durationMs: 800,
  },
  axolotl: {
    label: '아홀로틀 짹 & 물장구',
    description: '무성한 동굴 물속에서 들리는 귀여운 짹짹 울음소리',
    quote: '뀩! 뾰로롱~ (Axolotl Chirp)',
    icon: '🦎',
    durationMs: 850,
  },
  happy_ghast: {
    label: '해피 가스트 흥얼거림',
    description: '하늘을 날며 부드럽게 공명하는 따스한 고공 허밍',
    quote: '음~ 후우~ ♪ (Happy Ghast)',
    icon: '☁️',
    durationMs: 1200,
  },
  bee: {
    label: '꿀벌 윙윙 날갯짓',
    description: '꽃밭 주변에서 윙윙거리는 경쾌한 꿀벌 날갯짓 진동',
    quote: '윙윙~ 붕붕~ (Bee Buzz)',
    icon: '🐝',
    durationMs: 900,
  },
  dolphin: {
    label: '돌고래 초음파 휘파람',
    description: '난파선 방향을 알려줄 때 울리는 맑은 바다 휘파람',
    quote: '끼이익- 삐! (Dolphin Whistle)',
    icon: '🐬',
    durationMs: 850,
  },
  strider: {
    label: '스트라이더 처량한 울음',
    description: '용암 바다 위를 걸으며 내는 떨리는 저음 울음',
    quote: '우우~ 휘익! (Strider Chirp)',
    icon: '🌋',
    durationMs: 950,
  },
  nautilus: {
    label: '앵무조개 물거품 울림',
    description: '심해에서 기포와 함께 울리는 껍데기 수중 음향',
    quote: '보글~ 슈욱! (Nautilus Dash)',
    icon: '🐚',
    durationMs: 900,
  },
  villager: {
    label: '주민 시그니처 "흐음~"',
    description: '거래 창을 열거나 마을에서 대화할 때 내는 특유의 비음',
    quote: '흐음... 허! (Hrmmm!)',
    icon: '👨‍🌾',
    durationMs: 850,
  },
  wandering_trader: {
    label: '상인 종울림 & 흥정',
    description: '희귀 물품을 들고 나타난 상인의 방울 소리와 흥정음',
    quote: '흐으음~ 물건 보고 가시오!',
    icon: '🧳',
    durationMs: 950,
  },
  sniffer: {
    label: '스니퍼 킁킁 숨소리',
    description: '고대 씨앗 냄새를 추적하며 바닥을 맡는 묵직한 코소리',
    quote: '킁킁... 푸우! (Sniffer Sniff)',
    icon: '🌺',
    durationMs: 950,
  },
  armadillo: {
    label: '아르마딜로 뀩 & 껍질 말기',
    description: '놀라서 껍질을 단단히 말아 넣는 딸깍 소리',
    quote: '뀩! 탁! (Armadillo Roll)',
    icon: '🛡️',
    durationMs: 750,
  },
  end_crystal: {
    label: '수정 공명 & 크리스탈 폭파',
    description: '보랏빛 수정의 신비로운 고주파 공명과 묵직한 폭발음',
    quote: '위이잉... 콰아앙! (Crystal Boom)',
    icon: '🔮',
    durationMs: 1400,
  },
  primed_tnt: {
    label: 'TNT 도화선 치이이익 & 폭파',
    description: '점화된 도화선이 타들어간 뒤 터지는 강렬한 다이너마이트 폭발',
    quote: '치이이이익... 콰광!! (TNT Fuse)',
    icon: '🧨',
    durationMs: 1650,
  },
  armor_stand: {
    label: '나무 거치대 달그락',
    description: '갑옷을 입히거나 거치대를 설치할 때 울리는 단단한 나무 소리',
    quote: '달칵! (Armor Equip)',
    icon: '🪵',
    durationMs: 650,
  },
  boat_chest: {
    label: '노 젓기 첨벙 & 상자 딸깍',
    description: '물결을 가르는 물보라와 화물 상자 뚜껑 여닫는 소리',
    quote: '첨벙~ 달칵! (Boat Paddle)',
    icon: '🛶',
    durationMs: 900,
  },
  experience_orb: {
    label: '경험치 획득 맑은 띠링음',
    description: '수선 장비와 레벨을 채워주는 맑고 청량한 오브 흡수음',
    quote: '띠링! 띠로링~ ✨ (XP Chime)',
    icon: '✨',
    durationMs: 900,
  },
};

let audioCtxInstance: AudioContext | null = null;

export function getSharedAudioContext(): AudioContext | null {
  return getAudioContext();
}

function getAudioContext(): AudioContext | null {
  try {
    if (!audioCtxInstance) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        audioCtxInstance = new AudioCtx();
      }
    }
    if (audioCtxInstance && audioCtxInstance.state === 'suspended') {
      audioCtxInstance.resume();
    }
    return audioCtxInstance;
  } catch (e) {
    console.warn('AudioContext failed to initialize:', e);
    return null;
  }
}

// Generate a white noise buffer
function createNoiseBuffer(ctx: AudioContext, durationSeconds: number): AudioBuffer {
  const bufferSize = ctx.sampleRate * durationSeconds;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  return buffer;
}

// --- Synthesizers for each mob ---

// 1. Zombie Groan ("으어어어... / Bruuuh...")
function playZombieGroan(ctx: AudioContext, now: number) {
  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const gain = ctx.createGain();
  const filter = ctx.createBiquadFilter();

  // Vibrato LFO
  const lfo = ctx.createOscillator();
  const lfoGain = ctx.createGain();
  lfo.frequency.setValueAtTime(5.2, now);
  lfoGain.gain.setValueAtTime(6, now);
  lfo.connect(lfoGain);

  // Main guttural formant
  osc1.type = 'sawtooth';
  osc1.frequency.setValueAtTime(115, now);
  osc1.frequency.exponentialRampToValueAtTime(70, now + 1.3);
  lfoGain.connect(osc1.frequency);

  // Detuned sub-growl
  osc2.type = 'triangle';
  osc2.frequency.setValueAtTime(62, now);
  osc2.frequency.exponentialRampToValueAtTime(45, now + 1.2);

  // Bandpass filter to simulate humanoid vocal tract
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(550, now);
  filter.frequency.linearRampToValueAtTime(420, now + 1.3);
  filter.Q.setValueAtTime(2.8, now);

  // Volume envelope
  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(0.35, now + 0.15);
  gain.gain.setValueAtTime(0.32, now + 0.8);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 1.35);

  osc1.connect(filter);
  osc2.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  lfo.start(now);
  osc1.start(now);
  osc2.start(now);

  lfo.stop(now + 1.4);
  osc1.stop(now + 1.4);
  osc2.stop(now + 1.4);
}

// 2. Creeper Hiss + Explosion ("Tsssss-BOOM")
function playCreeperHiss(ctx: AudioContext, now: number) {
  const noiseBuffer = createNoiseBuffer(ctx, 1.8);

  // Fuse Hiss (Noise through sweeping bandpass)
  const hissSource = ctx.createBufferSource();
  hissSource.buffer = noiseBuffer;
  const hissFilter = ctx.createBiquadFilter();
  const hissGain = ctx.createGain();

  hissFilter.type = 'bandpass';
  hissFilter.frequency.setValueAtTime(2200, now);
  hissFilter.frequency.exponentialRampToValueAtTime(5800, now + 1.2);
  hissFilter.Q.setValueAtTime(3.5, now);

  hissGain.gain.setValueAtTime(0.05, now);
  hissGain.gain.exponentialRampToValueAtTime(0.45, now + 1.15);
  hissGain.gain.setValueAtTime(0, now + 1.2);

  hissSource.connect(hissFilter);
  hissFilter.connect(hissGain);
  hissGain.connect(ctx.destination);

  hissSource.start(now);
  hissSource.stop(now + 1.25);

  // Explosion at 1.2s
  const boomNow = now + 1.2;
  const boomSource = ctx.createBufferSource();
  boomSource.buffer = noiseBuffer;

  const boomFilter = ctx.createBiquadFilter();
  boomFilter.type = 'lowpass';
  boomFilter.frequency.setValueAtTime(800, boomNow);
  boomFilter.frequency.exponentialRampToValueAtTime(90, boomNow + 0.55);

  const boomGain = ctx.createGain();
  boomGain.gain.setValueAtTime(0.6, boomNow);
  boomGain.gain.exponentialRampToValueAtTime(0.001, boomNow + 0.6);

  // Sub-bass thump for the explosion
  const subOsc = ctx.createOscillator();
  const subGain = ctx.createGain();
  subOsc.type = 'sine';
  subOsc.frequency.setValueAtTime(110, boomNow);
  subOsc.frequency.exponentialRampToValueAtTime(25, boomNow + 0.5);

  subGain.gain.setValueAtTime(0.7, boomNow);
  subGain.gain.exponentialRampToValueAtTime(0.001, boomNow + 0.55);

  boomSource.connect(boomFilter);
  boomFilter.connect(boomGain);
  boomGain.connect(ctx.destination);

  subOsc.connect(subGain);
  subGain.connect(ctx.destination);

  boomSource.start(boomNow);
  subOsc.start(boomNow);
  boomSource.stop(boomNow + 0.65);
  subOsc.stop(boomNow + 0.65);
}

// 3. Warden Heartbeat + Sculk Growl
function playWardenHeartbeatGrowl(ctx: AudioContext, now: number) {
  // Heartbeat 1 (thump)
  const playThump = (time: number, volume: number) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(68, time);
    osc.frequency.exponentialRampToValueAtTime(28, time + 0.22);

    gain.gain.setValueAtTime(volume, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.25);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(time);
    osc.stop(time + 0.28);
  };

  playThump(now, 0.7);
  playThump(now + 0.28, 0.5);

  // Sculk eerie roar beginning at 0.55s
  const roarTime = now + 0.55;
  const oscLow = ctx.createOscillator();
  const oscDetune = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  oscLow.type = 'sawtooth';
  oscLow.frequency.setValueAtTime(75, roarTime);
  oscLow.frequency.linearRampToValueAtTime(110, roarTime + 0.4);
  oscLow.frequency.exponentialRampToValueAtTime(45, roarTime + 1.0);

  oscDetune.type = 'triangle';
  oscDetune.frequency.setValueAtTime(81, roarTime);
  oscDetune.frequency.linearRampToValueAtTime(118, roarTime + 0.4);
  oscDetune.frequency.exponentialRampToValueAtTime(49, roarTime + 1.0);

  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(220, roarTime);
  filter.frequency.linearRampToValueAtTime(450, roarTime + 0.4);
  filter.frequency.exponentialRampToValueAtTime(120, roarTime + 1.0);
  filter.Q.setValueAtTime(4, roarTime);

  gain.gain.setValueAtTime(0, roarTime);
  gain.gain.linearRampToValueAtTime(0.4, roarTime + 0.2);
  gain.gain.exponentialRampToValueAtTime(0.001, roarTime + 1.0);

  oscLow.connect(filter);
  oscDetune.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  oscLow.start(roarTime);
  oscDetune.start(roarTime);
  oscLow.stop(roarTime + 1.05);
  oscDetune.stop(roarTime + 1.05);
}

// 4. Ender Dragon Roar
function playDragonRoar(ctx: AudioContext, now: number) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const filter = ctx.createBiquadFilter();

  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(190, now);
  osc.frequency.linearRampToValueAtTime(280, now + 0.3);
  osc.frequency.exponentialRampToValueAtTime(65, now + 1.5);

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(1200, now);
  filter.frequency.linearRampToValueAtTime(2200, now + 0.3);
  filter.frequency.exponentialRampToValueAtTime(300, now + 1.5);
  filter.Q.setValueAtTime(3.5, now);

  gain.gain.setValueAtTime(0.01, now);
  gain.gain.linearRampToValueAtTime(0.45, now + 0.25);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 1.55);

  // Noise wind layer for dragon wings
  const noiseBuffer = createNoiseBuffer(ctx, 1.6);
  const noiseSource = ctx.createBufferSource();
  noiseSource.buffer = noiseBuffer;
  const noiseFilter = ctx.createBiquadFilter();
  const noiseGain = ctx.createGain();

  noiseFilter.type = 'bandpass';
  noiseFilter.frequency.setValueAtTime(450, now);
  noiseFilter.frequency.linearRampToValueAtTime(800, now + 0.4);
  noiseFilter.frequency.exponentialRampToValueAtTime(180, now + 1.5);
  noiseFilter.Q.setValueAtTime(1.5, now);

  noiseGain.gain.setValueAtTime(0.15, now);
  noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 1.5);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  noiseSource.connect(noiseFilter);
  noiseFilter.connect(noiseGain);
  noiseGain.connect(ctx.destination);

  osc.start(now);
  noiseSource.start(now);
  osc.stop(now + 1.6);
  noiseSource.stop(now + 1.6);
}

// 5. Breeze Swirling Wind & Wind Charge
function playBreezeWhoosh(ctx: AudioContext, now: number) {
  // Swirling whistling wind sweep
  const noiseBuffer = createNoiseBuffer(ctx, 1.2);
  const noiseSource = ctx.createBufferSource();
  noiseSource.buffer = noiseBuffer;
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(400, now);
  filter.frequency.exponentialRampToValueAtTime(2100, now + 0.4);
  filter.frequency.exponentialRampToValueAtTime(500, now + 1.1);
  filter.Q.setValueAtTime(6.0, now);

  gain.gain.setValueAtTime(0.05, now);
  gain.gain.linearRampToValueAtTime(0.35, now + 0.35);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 1.15);

  noiseSource.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  // Wind pop bounce chime
  const chimeNotes = [587.33, 880.0, 1174.66]; // D5, A5, D6
  chimeNotes.forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const cGain = ctx.createGain();
    const startTime = now + 0.25 + i * 0.08;

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    cGain.gain.setValueAtTime(0.15, startTime);
    cGain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.35);

    osc.connect(cGain);
    cGain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + 0.4);
  });

  noiseSource.start(now);
  noiseSource.stop(now + 1.2);
}

// 6. Enderman Static Glitch & Teleport
function playEndermanDistortion(ctx: AudioContext, now: number) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const filter = ctx.createBiquadFilter();

  // Rapid jittering pitch
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(320, now);
  osc.frequency.setValueAtTime(450, now + 0.1);
  osc.frequency.setValueAtTime(280, now + 0.25);
  osc.frequency.setValueAtTime(560, now + 0.4);
  osc.frequency.exponentialRampToValueAtTime(140, now + 1.0);

  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(900, now);
  filter.frequency.linearRampToValueAtTime(1800, now + 0.3);
  filter.frequency.exponentialRampToValueAtTime(300, now + 1.0);
  filter.Q.setValueAtTime(4.0, now);

  gain.gain.setValueAtTime(0.25, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 1.05);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  // Teleport "vwoop" reverse sweep
  const vwoopOsc = ctx.createOscillator();
  const vwoopGain = ctx.createGain();
  vwoopOsc.type = 'sine';
  vwoopOsc.frequency.setValueAtTime(180, now + 0.4);
  vwoopOsc.frequency.exponentialRampToValueAtTime(820, now + 0.85);

  vwoopGain.gain.setValueAtTime(0.001, now + 0.4);
  vwoopGain.gain.linearRampToValueAtTime(0.2, now + 0.7);
  vwoopGain.gain.exponentialRampToValueAtTime(0.001, now + 0.95);

  vwoopOsc.connect(vwoopGain);
  vwoopGain.connect(ctx.destination);

  osc.start(now);
  vwoopOsc.start(now + 0.4);
  osc.stop(now + 1.1);
  vwoopOsc.stop(now + 1.0);
}

// 7. Piglin Brute Guttural Snort
function playPiglinSnort(ctx: AudioContext, now: number) {
  const playGrunt = (time: number, baseFreq: number) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(baseFreq, time);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.45, time + 0.28);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(450, time);
    filter.Q.setValueAtTime(3, time);

    gain.gain.setValueAtTime(0.35, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.3);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(time);
    osc.stop(time + 0.32);
  };

  playGrunt(now, 170);
  playGrunt(now + 0.22, 210);
  playGrunt(now + 0.5, 140);
}

// 8. Shulker Box Snap & Pew
function playShulkerClick(ctx: AudioContext, now: number) {
  // Wood/shell click
  const clickOsc = ctx.createOscillator();
  const clickGain = ctx.createGain();
  clickOsc.type = 'square';
  clickOsc.frequency.setValueAtTime(800, now);
  clickOsc.frequency.exponentialRampToValueAtTime(120, now + 0.05);

  clickGain.gain.setValueAtTime(0.3, now);
  clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);

  clickOsc.connect(clickGain);
  clickGain.connect(ctx.destination);

  clickOsc.start(now);
  clickOsc.stop(now + 0.08);

  // Pew laser shot at 0.12s
  const pewOsc = ctx.createOscillator();
  const pewGain = ctx.createGain();
  pewOsc.type = 'sine';
  pewOsc.frequency.setValueAtTime(320, now + 0.12);
  pewOsc.frequency.exponentialRampToValueAtTime(950, now + 0.6);

  pewGain.gain.setValueAtTime(0.25, now + 0.12);
  pewGain.gain.exponentialRampToValueAtTime(0.001, now + 0.7);

  pewOsc.connect(pewGain);
  pewGain.connect(ctx.destination);

  pewOsc.start(now + 0.12);
  pewOsc.stop(now + 0.75);
}

// 9. Evoker "Wololo" Incantation
function playEvokerChant(ctx: AudioContext, now: number) {
  const syllables = [
    { freq: 360, dur: 0.22, delay: 0 },
    { freq: 480, dur: 0.28, delay: 0.25 },
    { freq: 380, dur: 0.35, delay: 0.55 },
  ];

  syllables.forEach((s) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    const startTime = now + s.delay;

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(s.freq, startTime);
    osc.frequency.linearRampToValueAtTime(s.freq * 1.15, startTime + s.dur * 0.5);
    osc.frequency.linearRampToValueAtTime(s.freq, startTime + s.dur);

    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(s.freq * 1.8, startTime);
    filter.Q.setValueAtTime(2.5, startTime);

    gain.gain.setValueAtTime(0.01, startTime);
    gain.gain.linearRampToValueAtTime(0.28, startTime + s.dur * 0.3);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + s.dur);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + s.dur + 0.05);
  });

  // Fang snap at 0.95s
  const fangOsc = ctx.createOscillator();
  const fangGain = ctx.createGain();
  fangOsc.type = 'sawtooth';
  fangOsc.frequency.setValueAtTime(650, now + 0.95);
  fangOsc.frequency.exponentialRampToValueAtTime(80, now + 1.15);

  fangGain.gain.setValueAtTime(0.3, now + 0.95);
  fangGain.gain.exponentialRampToValueAtTime(0.001, now + 1.2);

  fangOsc.connect(fangGain);
  fangGain.connect(ctx.destination);

  fangOsc.start(now + 0.95);
  fangOsc.stop(now + 1.25);
}

// 10. Creaking Bark Creak & Amber Heart Pulse
function playCreakingBark(ctx: AudioContext, now: number) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const filter = ctx.createBiquadFilter();

  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(140, now);
  osc.frequency.linearRampToValueAtTime(95, now + 0.35);
  osc.frequency.linearRampToValueAtTime(185, now + 0.65);
  osc.frequency.exponentialRampToValueAtTime(60, now + 1.05);

  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(520, now);
  filter.Q.setValueAtTime(4.5, now);

  gain.gain.setValueAtTime(0.01, now);
  gain.gain.linearRampToValueAtTime(0.32, now + 0.15);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 1.1);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 1.15);
}

// 11. Sulfur Cube Bubbling Fizz
function playSulfurBubble(ctx: AudioContext, now: number) {
  const pops = [0, 0.16, 0.34, 0.52, 0.72];
  pops.forEach((delay, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const t = now + delay;
    const base = 180 + idx * 55;
    osc.type = 'sine';
    osc.frequency.setValueAtTime(base, t);
    osc.frequency.exponentialRampToValueAtTime(base * 2.1, t + 0.12);

    gain.gain.setValueAtTime(0.22, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.14);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.15);
  });
}

// 12. Iron Golem Heavy Metallic Clang
function playIronClang(ctx: AudioContext, now: number) {
  [0, 0.28].forEach((delay, idx) => {
    const t = now + delay;
    const osc = ctx.createOscillator();
    const metal = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(idx === 0 ? 115 : 150, t);
    osc.frequency.exponentialRampToValueAtTime(48, t + 0.25);

    metal.type = 'square';
    metal.frequency.setValueAtTime(idx === 0 ? 430 : 540, t);
    metal.frequency.exponentialRampToValueAtTime(210, t + 0.16);

    gain.gain.setValueAtTime(0.32, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.28);

    osc.connect(gain);
    metal.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    metal.start(t);
    osc.stop(t + 0.3);
    metal.stop(t + 0.3);
  });
}

// 13. Copper Golem Metallic Chime
function playCopperChime(ctx: AudioContext, now: number) {
  [523.25, 783.99, 659.25].forEach((freq, i) => {
    const t = now + i * 0.14;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0.24, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.3);
  });
}

// 14. Snow Golem Whoosh
function playSnowWhoosh(ctx: AudioContext, now: number) {
  const buf = createNoiseBuffer(ctx, 0.5);
  const src = ctx.createBufferSource();
  src.buffer = buf;
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(1600, now);
  filter.frequency.exponentialRampToValueAtTime(450, now + 0.35);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.28, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
  src.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  src.start(now);
  src.stop(now + 0.42);
}

// 15. Allay Fairy Bell Chime
function playAllayChime(ctx: AudioContext, now: number) {
  [880, 1174.66, 1318.51, 1567.98].forEach((freq, i) => {
    const t = now + i * 0.11;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0.18, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.45);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.48);
  });
}

// 16. Wolf Sharp Double Bark
function playWolfBark(ctx: AudioContext, now: number) {
  [0, 0.26].forEach((delay) => {
    const t = now + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(360, t);
    osc.frequency.exponentialRampToValueAtTime(140, t + 0.16);
    gain.gain.setValueAtTime(0.26, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.2);
  });
}

// 17. Axolotl Cute Chirp
function playAxolotlChirp(ctx: AudioContext, now: number) {
  [0, 0.2].forEach((delay, idx) => {
    const t = now + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(idx === 0 ? 640 : 780, t);
    osc.frequency.exponentialRampToValueAtTime(idx === 0 ? 1120 : 1340, t + 0.14);
    gain.gain.setValueAtTime(0.22, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.2);
  });
}

// 18. Happy Ghast Gentle Hum
function playHappyGhastHum(ctx: AudioContext, now: number) {
  const osc = ctx.createOscillator();
  const sub = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(293.66, now);
  osc.frequency.linearRampToValueAtTime(349.23, now + 0.45);
  osc.frequency.linearRampToValueAtTime(329.63, now + 1.0);
  sub.type = 'triangle';
  sub.frequency.setValueAtTime(146.83, now);
  gain.gain.setValueAtTime(0.01, now);
  gain.gain.linearRampToValueAtTime(0.22, now + 0.2);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 1.1);
  osc.connect(gain);
  sub.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  sub.start(now);
  osc.stop(now + 1.15);
  sub.stop(now + 1.15);
}

// 19. Bee Wing Buzz
function playBeeBuzz(ctx: AudioContext, now: number) {
  const osc = ctx.createOscillator();
  const lfo = ctx.createOscillator();
  const lfoGain = ctx.createGain();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(185, now);
  lfo.frequency.setValueAtTime(24, now);
  lfoGain.gain.setValueAtTime(18, now);
  lfo.connect(lfoGain);
  lfoGain.connect(osc.frequency);

  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(620, now);
  filter.Q.setValueAtTime(3.0, now);

  gain.gain.setValueAtTime(0.01, now);
  gain.gain.linearRampToValueAtTime(0.22, now + 0.15);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.85);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  lfo.start(now);
  osc.start(now);
  lfo.stop(now + 0.9);
  osc.stop(now + 0.9);
}

// 20. Dolphin Sonar Whistle
function playDolphinWhistle(ctx: AudioContext, now: number) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(980, now);
  osc.frequency.exponentialRampToValueAtTime(2200, now + 0.18);
  osc.frequency.exponentialRampToValueAtTime(1200, now + 0.36);
  osc.frequency.exponentialRampToValueAtTime(2500, now + 0.55);
  gain.gain.setValueAtTime(0.2, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.65);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.7);
}

// 21. Villager "Hrmmm!" Formant
function playVillagerHrmm(ctx: AudioContext, now: number, pitchOffset = 1) {
  const osc = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(145 * pitchOffset, now);
  osc.frequency.linearRampToValueAtTime(175 * pitchOffset, now + 0.16);
  osc.frequency.linearRampToValueAtTime(132 * pitchOffset, now + 0.55);

  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(580, now);
  filter.Q.setValueAtTime(4.2, now);

  gain.gain.setValueAtTime(0.01, now);
  gain.gain.linearRampToValueAtTime(0.3, now + 0.08);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.62);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.68);
}

// 22. Experience Orb Bright Ascending Chime ("Ti-ring!")
function playExperienceOrbChime(ctx: AudioContext, now: number) {
  const notes = [1046.5, 1318.51, 1567.98]; // C6, E6, G6
  notes.forEach((freq, i) => {
    const t = now + i * 0.09;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0.22, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.38);
  });
}

// 23. End Crystal Hum + Boom
function playEndCrystalBoom(ctx: AudioContext, now: number) {
  const shimmer = ctx.createOscillator();
  const shimmerGain = ctx.createGain();
  shimmer.type = 'sine';
  shimmer.frequency.setValueAtTime(660, now);
  shimmer.frequency.linearRampToValueAtTime(990, now + 0.45);
  shimmerGain.gain.setValueAtTime(0.18, now);
  shimmerGain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
  shimmer.connect(shimmerGain);
  shimmerGain.connect(ctx.destination);
  shimmer.start(now);
  shimmer.stop(now + 0.52);

  const boomTime = now + 0.5;
  const noiseBuf = createNoiseBuffer(ctx, 0.7);
  const src = ctx.createBufferSource();
  src.buffer = noiseBuf;
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(600, boomTime);
  filter.frequency.exponentialRampToValueAtTime(65, boomTime + 0.6);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.55, boomTime);
  gain.gain.exponentialRampToValueAtTime(0.001, boomTime + 0.65);
  src.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  src.start(boomTime);
  src.stop(boomTime + 0.7);
}

// 24. Wood / Entity Click (Armor Stand, Armadillo, Boat)
function playWoodClick(ctx: AudioContext, now: number, splash = false) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(420, now);
  osc.frequency.exponentialRampToValueAtTime(110, now + 0.08);
  gain.gain.setValueAtTime(0.32, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.14);

  if (splash) {
    playSnowWhoosh(ctx, now + 0.12);
  }
}

// 25. Generic Crisp Minecraft Mob Cue (for remaining classic mobs)
function playGenericMobCue(ctx: AudioContext, now: number, mobId: string) {
  const hash = mobId.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const baseFreq = 160 + (hash % 180);
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = hash % 2 === 0 ? 'triangle' : 'sawtooth';
  osc.frequency.setValueAtTime(baseFreq, now);
  osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.65, now + 0.35);

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(900, now);

  gain.gain.setValueAtTime(0.22, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.4);
}

// Global active sound listener mechanism
type SoundListener = (activeMobId: string | null) => void;
const listeners: Set<SoundListener> = new Set();
let currentActiveMobId: string | null = null;
let currentTimer: NodeJS.Timeout | null = null;
let lastTriggerTime = 0;
let lastMobTriggered = '';

export function subscribeToMobSound(listener: SoundListener): () => void {
  listeners.add(listener);
  listener(currentActiveMobId);
  return () => {
    listeners.delete(listener);
  };
}

function notifyListeners(mobId: string | null) {
  currentActiveMobId = mobId;
  listeners.forEach((fn) => fn(mobId));
}

export function getMobSoundMeta(mobId: string): MobSoundMeta {
  return (
    MOB_SOUND_METADATA[mobId] || {
      label: '고유 엔티티 사운드',
      description: '마인크래프트 백과사전 시그니처 오디오 효과음',
      quote: 'Minecraft Mob Cue',
      icon: '🔊',
      durationMs: 650,
    }
  );
}

/**
 * Plays the signature procedural sound effect for a given mob or entity.
 * Safe with throttle/debounce for hover events so rapid cursor movements don't cause audio clipping.
 */
export function playMobSound(mobId: string, isHover = false): boolean {
  const meta = getMobSoundMeta(mobId);

  const nowMs = Date.now();
  // Prevent spamming the exact same sound repeatedly on quick hover
  if (isHover && lastMobTriggered === mobId && nowMs - lastTriggerTime < 500) {
    return false;
  }
  // Prevent overlapping triggers within 180ms on mouse movement across cards
  if (isHover && nowMs - lastTriggerTime < 180) {
    return false;
  }

  const ctx = getAudioContext();
  if (!ctx) return false;

  lastTriggerTime = nowMs;
  lastMobTriggered = mobId;

  if (currentTimer) {
    clearTimeout(currentTimer);
    currentTimer = null;
  }

  notifyListeners(mobId);

  const audioTime = ctx.currentTime + 0.01;

  switch (mobId) {
    case 'zombie':
    case 'husk':
    case 'drowned':
    case 'zombie_villager':
    case 'zombie_nautilus':
      playZombieGroan(ctx, audioTime);
      break;
    case 'creeper':
    case 'primed_tnt':
      playCreeperHiss(ctx, audioTime);
      break;
    case 'warden':
    case 'wither':
      playWardenHeartbeatGrowl(ctx, audioTime);
      break;
    case 'ender_dragon':
    case 'ravager':
      playDragonRoar(ctx, audioTime);
      break;
    case 'breeze':
    case 'phantom':
      playBreezeWhoosh(ctx, audioTime);
      break;
    case 'enderman':
    case 'endermite':
      playEndermanDistortion(ctx, audioTime);
      break;
    case 'piglin_brute':
    case 'piglin':
    case 'hoglin':
    case 'zoglin':
    case 'zombified_piglin':
      playPiglinSnort(ctx, audioTime);
      break;
    case 'shulker':
      playShulkerClick(ctx, audioTime);
      break;
    case 'evoker':
    case 'illusioner':
    case 'witch':
      playEvokerChant(ctx, audioTime);
      break;
    case 'creaking':
      playCreakingBark(ctx, audioTime);
      break;
    case 'sulfur_cube':
    case 'slime':
    case 'magma_cube':
      playSulfurBubble(ctx, audioTime);
      break;
    case 'iron_golem':
      playIronClang(ctx, audioTime);
      break;
    case 'copper_golem':
      playCopperChime(ctx, audioTime);
      break;
    case 'snow_golem':
      playSnowWhoosh(ctx, audioTime);
      break;
    case 'allay':
      playAllayChime(ctx, audioTime);
      break;
    case 'wolf':
      playWolfBark(ctx, audioTime);
      break;
    case 'axolotl':
    case 'nautilus':
      playAxolotlChirp(ctx, audioTime);
      break;
    case 'happy_ghast':
    case 'ghast':
    case 'strider':
      playHappyGhastHum(ctx, audioTime);
      break;
    case 'bee':
      playBeeBuzz(ctx, audioTime);
      break;
    case 'dolphin':
      playDolphinWhistle(ctx, audioTime);
      break;
    case 'villager':
      playVillagerHrmm(ctx, audioTime, 1);
      break;
    case 'wandering_trader':
      playVillagerHrmm(ctx, audioTime, 1.15);
      break;
    case 'sniffer':
      playSnowWhoosh(ctx, audioTime);
      break;
    case 'armadillo':
    case 'armor_stand':
      playWoodClick(ctx, audioTime, false);
      break;
    case 'boat_chest':
      playWoodClick(ctx, audioTime, true);
      break;
    case 'end_crystal':
      playEndCrystalBoom(ctx, audioTime);
      break;
    case 'experience_orb':
      playExperienceOrbChime(ctx, audioTime);
      break;
    default:
      playGenericMobCue(ctx, audioTime, mobId);
      break;
  }

  currentTimer = setTimeout(() => {
    if (currentActiveMobId === mobId) {
      notifyListeners(null);
    }
  }, meta.durationMs);

  return true;
}

export function stopMobSound(): void {
  if (currentTimer) {
    clearTimeout(currentTimer);
    currentTimer = null;
  }
  notifyListeners(null);
}
