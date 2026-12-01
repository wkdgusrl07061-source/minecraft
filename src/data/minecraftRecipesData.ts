export interface RecipeIngredient {
  name: string;
  count: number;
  pixelIcon: string;
  color: string;
}

export interface CraftingRecipe {
  id: string;
  name: string;
  englishName: string;
  category: 'combat' | 'survival' | 'mobility' | 'utility';
  station: 'crafting_table' | 'smithing_table';
  stationName: string;
  outputCount: number;
  rarity: '일반' | '희귀' | '전설' | '에픽';
  description: string;
  craftingTip: string;
  // 3x3 grid: rows 0..2, cols 0..2
  grid: (string | null)[][];
  ingredients: RecipeIngredient[];
  pixelArt: {
    type: string;
    primaryColor: string;
    secondaryColor: string;
  };
}

export const CRAFTING_RECIPES: CraftingRecipe[] = [
  {
    id: 'diamond_sword',
    name: '다이아몬드 검',
    englishName: 'Diamond Sword',
    category: 'combat',
    station: 'crafting_table',
    stationName: '작업대 (Crafting Table 3×3)',
    outputCount: 1,
    rarity: '희귀',
    description: '공격력 +7, 공격 속도 1.6의 강력한 근접 무기. 네더 요새와 지하 던전 탐험의 든든한 주력 무기이며 네더라이트 검으로 업그레이드하는 기초입니다.',
    craftingTip: '작업대 중앙 열 세로로 다이아몬드 2개를 올리고 맨 아래에 막대기 1개를 놓아 제작합니다.',
    grid: [
      [null, '다이아몬드', null],
      [null, '다이아몬드', null],
      [null, '막대기', null],
    ],
    ingredients: [
      { name: '다이아몬드', count: 2, pixelIcon: '💎', color: '#38bdf8' },
      { name: '막대기', count: 1, pixelIcon: '🥢', color: '#92400e' },
    ],
    pixelArt: {
      type: 'sword',
      primaryColor: '#38bdf8',
      secondaryColor: '#0284c7',
    },
  },
  {
    id: 'golden_apple',
    name: '황금 사과',
    englishName: 'Golden Apple',
    category: 'survival',
    station: 'crafting_table',
    stationName: '작업대 (Crafting Table 3×3)',
    outputCount: 1,
    rarity: '희귀',
    description: '섭취 시 흡수 I(추가 하트 2칸, 2분)과 재생 II(5초간 하트 2칸 회복) 버프를 부여하는 최고의 비상 회복 식품입니다. 보스전 및 위기 탈출의 구세주입니다.',
    craftingTip: '사과 1개를 작업대 정중앙에 두고, 주변 8개 칸을 금괴(Gold Ingot)로 완전히 둘러쌉니다.',
    grid: [
      ['금괴', '금괴', '금괴'],
      ['금괴', '사과', '금괴'],
      ['금괴', '금괴', '금괴'],
    ],
    ingredients: [
      { name: '금괴', count: 8, pixelIcon: '🪙', color: '#fbbf24' },
      { name: '사과', count: 1, pixelIcon: '🍎', color: '#ef4444' },
    ],
    pixelArt: {
      type: 'apple',
      primaryColor: '#fbbf24',
      secondaryColor: '#f59e0b',
    },
  },
  {
    id: 'mace',
    name: '철퇴 (Heavy Mace)',
    englishName: 'Mace',
    category: 'combat',
    station: 'crafting_table',
    stationName: '작업대 (Crafting Table 3×3)',
    outputCount: 1,
    rarity: '전설',
    description: '1.21 업데이트에 추가된 최강의 스매시 무기. 높은 곳에서 적에게 낙하 강타를 성공시키면 낙하 거리에 비례하여 수백의 폭발적 데미지를 입히며 추락 피해를 0으로 상쇄합니다.',
    craftingTip: '시련의 회랑 금고에서 얻은 무거운 핵심을 상단 중앙에, 브리즈를 처치해 얻은 브리즈 막대를 그 바로 아래 중앙에 놓아 조합합니다.',
    grid: [
      [null, '무거운 핵심', null],
      [null, '브리즈 막대', null],
      [null, null, null],
    ],
    ingredients: [
      { name: '무거운 핵심', count: 1, pixelIcon: '💠', color: '#64748b' },
      { name: '브리즈 막대', count: 1, pixelIcon: '🌀', color: '#38bdf8' },
    ],
    pixelArt: {
      type: 'mace',
      primaryColor: '#94a3b8',
      secondaryColor: '#38bdf8',
    },
  },
  {
    id: 'recovery_compass',
    name: '복구 나침반',
    englishName: 'Recovery Compass',
    category: 'utility',
    station: 'crafting_table',
    stationName: '작업대 (Crafting Table 3×3)',
    outputCount: 1,
    rarity: '전설',
    description: '플레이어가 가장 최근 사망한 정확한 좌표를 나침반 바늘로 실시간 안내합니다. 험지에서 사망 후 시체와 다이아몬드 장비를 5분 내로 되찾을 수 있게 해줍니다.',
    craftingTip: '일반 나침반 1개를 중앙에 두고, 고대 도시 보물 상자에서만 발굴되는 반향 조각(Echo Shard) 8개로 둘러싸서 조합합니다.',
    grid: [
      ['반향 조각', '반향 조각', '반향 조각'],
      ['반향 조각', '나침반', '반향 조각'],
      ['반향 조각', '반향 조각', '반향 조각'],
    ],
    ingredients: [
      { name: '반향 조각', count: 8, pixelIcon: '🔷', color: '#06b6d4' },
      { name: '나침반', count: 1, pixelIcon: '🧭', color: '#ef4444' },
    ],
    pixelArt: {
      type: 'compass',
      primaryColor: '#06b6d4',
      secondaryColor: '#0891b2',
    },
  },
  {
    id: 'shield',
    name: '방패',
    englishName: 'Shield',
    category: 'survival',
    station: 'crafting_table',
    stationName: '작업대 (Crafting Table 3×3)',
    outputCount: 1,
    rarity: '일반',
    description: '우클릭으로 전방 공격을 100% 차단합니다. 크리퍼의 즉사급 영거리 폭발, 스켈레톤의 화살, 가스트의 화염구를 완벽히 튕겨내는 초반부터 후반까지의 필수 생존 장비입니다.',
    craftingTip: '상단 중앙에 철괴 1개, 그 양옆과 아래 5칸에 나무 판자를 역삼각형 방패 모양으로 배치합니다.',
    grid: [
      ['나무 판자', '철괴', '나무 판자'],
      ['나무 판자', '나무 판자', '나무 판자'],
      [null, '나무 판자', null],
    ],
    ingredients: [
      { name: '철괴', count: 1, pixelIcon: '🪙', color: '#e2e8f0' },
      { name: '나무 판자', count: 6, pixelIcon: '🪵', color: '#b45309' },
    ],
    pixelArt: {
      type: 'shield',
      primaryColor: '#b45309',
      secondaryColor: '#94a3b8',
    },
  },
  {
    id: 'spyglass',
    name: '망원경',
    englishName: 'Spyglass',
    category: 'utility',
    station: 'crafting_table',
    stationName: '작업대 (Crafting Table 3×3)',
    outputCount: 1,
    rarity: '일반',
    description: '우클릭 시 시야각을 대폭 좁혀 원거리를 줌인합니다. 산 정상이나 바다에서 멀리 있는 난파선, 해저 신전, 마을, 바스티온을 원거리 정찰할 때 유용합니다.',
    craftingTip: '작업대 중앙 열 맨 위에 자수정 조각 1개, 그 아래 세로로 구리 주괴 2개를 일렬로 배치합니다.',
    grid: [
      [null, '자수정 조각', null],
      [null, '구리 주괴', null],
      [null, '구리 주괴', null],
    ],
    ingredients: [
      { name: '자수정 조각', count: 1, pixelIcon: '🔮', color: '#c084fc' },
      { name: '구리 주괴', count: 2, pixelIcon: '🧱', color: '#ea580c' },
    ],
    pixelArt: {
      type: 'spyglass',
      primaryColor: '#ea580c',
      secondaryColor: '#c084fc',
    },
  },
  {
    id: 'firework_rocket',
    name: '폭죽 로켓 (겉날개 추진용)',
    englishName: 'Firework Rocket',
    category: 'mobility',
    station: 'crafting_table',
    stationName: '작업대 (Crafting Table 3×3)',
    outputCount: 3,
    rarity: '일반',
    description: '겉날개 활강 도중 우클릭 시 폭발적인 제트 추진력을 제공하여 끝없는 고공 비행과 장거리 이동을 가능하게 합니다. (폭죽 탄약 없이 화약과 종이로만 만들어야 피해를 안 입습니다!)',
    craftingTip: '종이 1개와 화약 1~3개를 임의의 칸에 두면 조합됩니다. 화약이 많을수록 체공 비행시간(비행 지속시간 I~III)이 늘어납니다.',
    grid: [
      [null, '화약', null],
      [null, '종이', null],
      [null, null, null],
    ],
    ingredients: [
      { name: '화약', count: 1, pixelIcon: '🧂', color: '#64748b' },
      { name: '종이', count: 1, pixelIcon: '📄', color: '#f8fafc' },
    ],
    pixelArt: {
      type: 'rocket',
      primaryColor: '#ef4444',
      secondaryColor: '#f8fafc',
    },
  },
  {
    id: 'eye_of_ender',
    name: '엔더의 눈',
    englishName: 'Eye of Ender',
    category: 'utility',
    station: 'crafting_table',
    stationName: '작업대 (Crafting Table 3×3)',
    outputCount: 1,
    rarity: '희귀',
    description: '하늘에 던지면 지하 유적(Stronghold) 포탈이 있는 방향으로 날아갑니다. 엔드 포탈 프레임 12개 칸에 끼워 넣어 엔드 차원문을 활성화하는 필수 열쇠입니다.',
    craftingTip: '엔더맨을 잡아 얻은 엔더 진주 1개와 블레이즈를 잡아 만든 블레이즈 가루 1개를 조합창에 배치합니다.',
    grid: [
      [null, '엔더 진주', null],
      [null, '블레이즈 가루', null],
      [null, null, null],
    ],
    ingredients: [
      { name: '엔더 진주', count: 1, pixelIcon: '🟢', color: '#0d9488' },
      { name: '블레이즈 가루', count: 1, pixelIcon: '🔥', color: '#f97316' },
    ],
    pixelArt: {
      type: 'eye',
      primaryColor: '#0d9488',
      secondaryColor: '#f97316',
    },
  },
  {
    id: 'wind_charge',
    name: '돌풍구 (4개 제작)',
    englishName: 'Wind Charge',
    category: 'mobility',
    station: 'crafting_table',
    stationName: '작업대 (Crafting Table 3×3)',
    outputCount: 4,
    rarity: '희귀',
    description: '시련의 회랑 브리즈를 쓰러뜨려 얻는 바람 구체. 발밑에 던지면 충격파와 함께 자신을 높이 도약시키며 착지 시까지 낙하 피해를 받지 않습니다.',
    craftingTip: '브리즈 막대(Breeze Rod) 1개를 조합창 어디에든 올리면 돌풍구 4개로 즉시 분해 조합됩니다.',
    grid: [
      [null, '브리즈 막대', null],
      [null, null, null],
      [null, null, null],
    ],
    ingredients: [
      { name: '브리즈 막대', count: 1, pixelIcon: '🌀', color: '#38bdf8' },
    ],
    pixelArt: {
      type: 'wind',
      primaryColor: '#38bdf8',
      secondaryColor: '#e0f2fe',
    },
  },
  {
    id: 'netherite_sword',
    name: '네더라이트 검',
    englishName: 'Netherite Sword',
    category: 'combat',
    station: 'smithing_table',
    stationName: '대장간 작업대 (Smithing Table)',
    outputCount: 1,
    rarity: '에픽',
    description: '공격력 +8, 내구도 2031의 마인크래프트 최고 존엄 무기. 용암이나 불에 빠져도 타서 소멸하지 않고 표면에 둥둥 뜹니다.',
    craftingTip: '대장간 작업대(Smithing Table)에 네더라이트 강화 형판 1개 + 다이아몬드 검 1개 + 네더라이트 주괴 1개를 결합하여 강화합니다.',
    grid: [
      ['네더라이트 강화 형판', '다이아몬드 검', '네더라이트 주괴'],
      [null, null, null],
      [null, null, null],
    ],
    ingredients: [
      { name: '네더라이트 강화 형판', count: 1, pixelIcon: '📜', color: '#78716c' },
      { name: '다이아몬드 검', count: 1, pixelIcon: '🗡️', color: '#38bdf8' },
      { name: '네더라이트 주괴', count: 1, pixelIcon: '⬛', color: '#292524' },
    ],
    pixelArt: {
      type: 'netherite_sword',
      primaryColor: '#292524',
      secondaryColor: '#78716c',
    },
  },
  {
    id: 'golden_carrot',
    name: '황금 당근',
    englishName: 'Golden Carrot',
    category: 'survival',
    station: 'crafting_table',
    stationName: '작업대 (Crafting Table 3×3)',
    outputCount: 1,
    rarity: '희귀',
    description: '포만감(Saturation) 14.4를 즉시 채워주는 마인크래프트 최고의 식량. 섭취 후 체력이 매우 빠르게 자연 재생되어 고난도 전투 필수 아이템입니다.',
    craftingTip: '당근 1개를 중앙에 두고, 금 조각(Gold Nugget) 8개로 사방을 둘러싸서 만듭니다.',
    grid: [
      ['금 조각', '금 조각', '금 조각'],
      ['금 조각', '당근', '금 조각'],
      ['금 조각', '금 조각', '금 조각'],
    ],
    ingredients: [
      { name: '금 조각', count: 8, pixelIcon: '✨', color: '#fbbf24' },
      { name: '당근', count: 1, pixelIcon: '🥕', color: '#f97316' },
    ],
    pixelArt: {
      type: 'carrot',
      primaryColor: '#fbbf24',
      secondaryColor: '#f97316',
    },
  },
  {
    id: 'water_bucket',
    name: '물 양동이 (Water Bucket)',
    englishName: 'Water Bucket',
    category: 'survival',
    station: 'crafting_table',
    stationName: '작업대 (Crafting Table 3×3)',
    outputCount: 1,
    rarity: '일반',
    description: '높은 곳에서 떨어질 때 바닥에 물을 까는 MLG 워터 클러치(낙하 데미지 0), 네더 포탈용 흑요석 생성, 가파른 절벽을 물을 타고 거슬러 오르는 필수 탐험 장비입니다.',
    craftingTip: '철괴 3개를 V자 모양으로 배치하여 빈 양동이를 만든 뒤 물가에서 퍼냅니다.',
    grid: [
      ['철괴', null, '철괴'],
      [null, '철괴', null],
      [null, null, null],
    ],
    ingredients: [
      { name: '철괴', count: 3, pixelIcon: '🪙', color: '#e2e8f0' },
    ],
    pixelArt: {
      type: 'bucket',
      primaryColor: '#38bdf8',
      secondaryColor: '#94a3b8',
    },
  },
  {
    id: 'spear',
    name: '다이아몬드 창 (Spear)',
    englishName: 'Diamond Spear',
    category: 'combat',
    station: 'crafting_table',
    stationName: '작업대 (Crafting Table 3×3)',
    outputCount: 1,
    rarity: '희귀',
    description: '1.21.11 "Mounts of Mayhem"에 추가된 장병기 무기. 일반 찌르기(Jab) 외에 말·앵무조개 탑승이나 질주 시 속도에 비례해 데미지가 증가하는 돌진 강타(Charge)를 사용합니다.',
    craftingTip: '대각선 방향으로 막대기 2개와 끝단에 다이아몬드(또는 구리/철) 1개를 배치해 제작하며, 대장간 작업대에서 네더라이트 창으로 강화할 수 있습니다.',
    grid: [
      [null, null, '다이아몬드'],
      [null, '막대기', null],
      ['막대기', null, null],
    ],
    ingredients: [
      { name: '다이아몬드', count: 1, pixelIcon: '💎', color: '#38bdf8' },
      { name: '막대기', count: 2, pixelIcon: '🥢', color: '#92400e' },
    ],
    pixelArt: {
      type: 'spear',
      primaryColor: '#38bdf8',
      secondaryColor: '#92400e',
    },
  },
  {
    id: 'saddle',
    name: '안장 (Saddle - 공식 제작)',
    englishName: 'Saddle',
    category: 'mobility',
    station: 'crafting_table',
    stationName: '작업대 (Crafting Table 3×3)',
    outputCount: 1,
    rarity: '일반',
    description: '1.21.6 "Chase the Skies" 드롭부터 상자 파밍 없이 직접 조합 가능해진 필수 탑승 장비입니다. 말, 낙타, 스트라이더, 해피 가스트 안장 제어의 기초가 됩니다.',
    craftingTip: '가죽 3개를 상단/측면에 배치하고 하단 중앙에 철괴 1개를 놓아 손쉽게 제작합니다.',
    grid: [
      ['가죽', '가죽', '가죽'],
      [null, '철괴', null],
      [null, null, null],
    ],
    ingredients: [
      { name: '가죽', count: 3, pixelIcon: '🟫', color: '#92400e' },
      { name: '철괴', count: 1, pixelIcon: '🪙', color: '#e2e8f0' },
    ],
    pixelArt: {
      type: 'saddle',
      primaryColor: '#92400e',
      secondaryColor: '#cbd5e1',
    },
  },
  {
    id: 'name_tag',
    name: '이름표 (Name Tag - 26.1 신규)',
    englishName: 'Name Tag',
    category: 'utility',
    station: 'crafting_table',
    stationName: '작업대 (Crafting Table 3×3)',
    outputCount: 1,
    rarity: '일반',
    description: '2026년 26.1 "Tiny Takeover" 드롭에서 드디어 제작법이 추가된 유틸리티 아이템. 모루에서 이름을 붙여 펫이나 몹의 디스폰을 방지합니다.',
    craftingTip: '종이 1개와 철 조각(Iron Nugget)을 대각선으로 배치해 낚시나 던전 파밍 없이도 즉시 제작할 수 있습니다.',
    grid: [
      [null, null, '철 조각'],
      [null, '종이', null],
      [null, null, null],
    ],
    ingredients: [
      { name: '철 조각', count: 1, pixelIcon: '🔩', color: '#cbd5e1' },
      { name: '종이', count: 1, pixelIcon: '📄', color: '#f8fafc' },
    ],
    pixelArt: {
      type: 'nametag',
      primaryColor: '#d6d3d1',
      secondaryColor: '#94a3b8',
    },
  },
  {
    id: 'lodestone',
    name: '자석석 (Lodestone - 철괴 개편)',
    englishName: 'Lodestone',
    category: 'utility',
    station: 'crafting_table',
    stationName: '작업대 (Crafting Table 3×3)',
    outputCount: 1,
    rarity: '희귀',
    description: '1.21.5 "Spring to Life"부터 네더라이트 대신 철괴 1개로 제작 비용이 대폭 낮아졌습니다! 나침반을 우클릭해 묶어두면 네더와 엔드에서도 거점 방향을 정확히 가리킵니다.',
    craftingTip: '작업대 정중앙에 철괴 1개를 두고, 주변 8칸을 깎인 석재 벽돌(Chiseled Stone Bricks)로 둘러쌉니다.',
    grid: [
      ['깎인 석재 벽돌', '깎인 석재 벽돌', '깎인 석재 벽돌'],
      ['깎인 석재 벽돌', '철괴', '깎인 석재 벽돌'],
      ['깎인 석재 벽돌', '깎인 석재 벽돌', '깎인 석재 벽돌'],
    ],
    ingredients: [
      { name: '깎인 석재 벽돌', count: 8, pixelIcon: '🧱', color: '#78716c' },
      { name: '철괴', count: 1, pixelIcon: '🪙', color: '#e2e8f0' },
    ],
    pixelArt: {
      type: 'lodestone',
      primaryColor: '#78716c',
      secondaryColor: '#cbd5e1',
    },
  },
  {
    id: 'shulker_box',
    name: '셜커 상자 (Shulker Box)',
    englishName: 'Shulker Box',
    category: 'utility',
    station: 'crafting_table',
    stationName: '작업대 (Crafting Table 3×3)',
    outputCount: 1,
    rarity: '전설',
    description: '상자를 부수어도 내부에 담긴 27칸의 아이템이 그대로 보존되는 휴대용 백팩입니다. 엔더 상자 안에 셜커 상자 27개를 넣으면 총 729칸의 인벤토리를 휴대할 수 있습니다.',
    craftingTip: '작업대 중앙에 일반 상자 1개를 두고 위아래 칸에 셜커 껍데기(Shulker Shell) 1개씩을 배치합니다.',
    grid: [
      [null, '셜커 껍데기', null],
      [null, '상자', null],
      [null, '셜커 껍데기', null],
    ],
    ingredients: [
      { name: '셜커 껍데기', count: 2, pixelIcon: '🟪', color: '#a855f7' },
      { name: '상자', count: 1, pixelIcon: '📦', color: '#b45309' },
    ],
    pixelArt: {
      type: 'shulker_box',
      primaryColor: '#a855f7',
      secondaryColor: '#7e22ce',
    },
  },
  {
    id: 'ender_chest',
    name: '엔더 상자 (Ender Chest)',
    englishName: 'Ender Chest',
    category: 'utility',
    station: 'crafting_table',
    stationName: '작업대 (Crafting Table 3×3)',
    outputCount: 1,
    rarity: '희귀',
    description: '전 세계와 모든 차원에 걸쳐 플레이어 개인의 클라우드 창고 27칸을 공유합니다. 사망해도 엔더 상자 속 귀중품은 절대 사라지지 않습니다.',
    craftingTip: '정중앙에 엔더의 눈 1개를 두고, 주변 8칸을 흑요석으로 완전히 둘러싸 제작합니다. (회수 시 섬세한 손길 곡괭이 필수!)',
    grid: [
      ['흑요석', '흑요석', '흑요석'],
      ['흑요석', '엔더의 눈', '흑요석'],
      ['흑요석', '흑요석', '흑요석'],
    ],
    ingredients: [
      { name: '흑요석', count: 8, pixelIcon: '⬛', color: '#3b0764' },
      { name: '엔더의 눈', count: 1, pixelIcon: '👁️', color: '#14b8a6' },
    ],
    pixelArt: {
      type: 'ender_chest',
      primaryColor: '#1e1b4b',
      secondaryColor: '#14b8a6',
    },
  },
  {
    id: 'harness',
    name: '하네스 (해피 가스트 안장)',
    englishName: 'Harness',
    category: 'mobility',
    station: 'crafting_table',
    stationName: '작업대 (Crafting Table 3×3)',
    outputCount: 1,
    rarity: '희귀',
    description: '1.21.6 "Chase the Skies"에서 추가된 해피 가스트(Happy Ghast) 전용 비행 안장입니다. 최대 4명의 플레이어가 공중에서 함께 탑승할 수 있으며, 색깔별 양털로 원하는 색상을 만들 수 있습니다.',
    craftingTip: '상단 3칸에 가죽 3개를 가로로 놓고, 가운데 줄에 유리-양털-유리를 순서대로 배치합니다.',
    grid: [
      ['가죽', '가죽', '가죽'],
      ['유리', '양털', '유리'],
      [null, null, null],
    ],
    ingredients: [
      { name: '가죽', count: 3, pixelIcon: '🟫', color: '#92400e' },
      { name: '유리', count: 2, pixelIcon: '🪟', color: '#bae6fd' },
      { name: '양털', count: 1, pixelIcon: '🐑', color: '#f8fafc' },
    ],
    pixelArt: {
      type: 'harness',
      primaryColor: '#38bdf8',
      secondaryColor: '#92400e',
    },
  },
  {
    id: 'brush',
    name: '고고학 솔 (Brush)',
    englishName: 'Brush',
    category: 'utility',
    station: 'crafting_table',
    stationName: '작업대 (Crafting Table 3×3)',
    outputCount: 1,
    rarity: '일반',
    description: '사막 피라미드·유적 발굴지·해저 폐허의 수상한 모래와 자갈을 조심스럽게 털어내어 갑옷 장식 형판, 도자기 파편, 스니퍼 알을 온전하게 발굴하는 고고학 도구입니다.',
    craftingTip: '위에서부터 깃털 1개, 구리 주괴 1개, 막대기 1개를 세로로 일렬 배치하여 제작합니다.',
    grid: [
      [null, '깃털', null],
      [null, '구리 주괴', null],
      [null, '막대기', null],
    ],
    ingredients: [
      { name: '깃털', count: 1, pixelIcon: '🪶', color: '#f1f5f9' },
      { name: '구리 주괴', count: 1, pixelIcon: '🧱', color: '#ea580c' },
      { name: '막대기', count: 1, pixelIcon: '🥢', color: '#92400e' },
    ],
    pixelArt: {
      type: 'brush',
      primaryColor: '#ea580c',
      secondaryColor: '#f8fafc',
    },
  },
];
