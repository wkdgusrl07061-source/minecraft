import { MINECRAFT_MOBS_DATA, MobInfo } from '../data/minecraftMobsData';
import { CRAFTING_RECIPES, CraftingRecipe } from '../data/minecraftRecipesData';

/**
 * Resolves a biome's signatureMob label (e.g. "크리킹 (The Creaking)", "엔더맨 (Enderman - 대량 스폰)", "좀비화 피글린")
 * to its corresponding MobInfo entry in MINECRAFT_MOBS_DATA, if present.
 */
export function findMobByLabel(label: string): MobInfo | null {
  const clean = label.trim().toLowerCase();
  const baseKorean = clean.split('(')[0].trim();

  // Exact or starts-with match first to avoid partial collisions (e.g. "가디언" vs "엘더 가디언", "스켈레톤" vs "위더 스켈레톤")
  for (const mob of MINECRAFT_MOBS_DATA) {
    const mobKor = mob.name.split('(')[0].trim().toLowerCase();
    const mobEng = mob.englishName.toLowerCase();
    if (baseKorean === mobKor || clean === mobEng || clean.includes(`(${mobEng}`)) {
      return mob;
    }
  }

  // Fallback: longest matching Korean base name contained in the label
  const sorted = [...MINECRAFT_MOBS_DATA].sort(
    (a, b) => b.name.split('(')[0].trim().length - a.name.split('(')[0].trim().length
  );
  for (const mob of sorted) {
    const mobKor = mob.name.split('(')[0].trim().toLowerCase();
    if (baseKorean.includes(mobKor)) {
      return mob;
    }
  }

  return null;
}

/**
 * Resolves a mob drop / item text to a matching CraftingRecipe in CRAFTING_RECIPES, if available.
 */
export function findRecipeForDropText(text: string): CraftingRecipe | null {
  const normalized = text.toLowerCase();

  const keywordMap: Array<{ keywords: string[]; recipeId: string }> = [
    { keywords: ['무거운 핵심', '브리즈 막대', '철퇴'], recipeId: 'mace' },
    { keywords: ['셜커 껍데기', '셜커 상자'], recipeId: 'shulker_box' },
    { keywords: ['돌풍구', 'wind charge'], recipeId: 'wind_charge' },
    { keywords: ['반향 조각', '나침반'], recipeId: 'recovery_compass' },
    { keywords: ['자수정'], recipeId: 'spyglass' },
    { keywords: ['화약', '폭죽'], recipeId: 'firework_rocket' },
    { keywords: ['엔더 진주', '엔더의 눈', '블레이즈 가루', '블레이즈 막대'], recipeId: 'eye_of_ender' },
    { keywords: ['흑요석', '엔더 상자'], recipeId: 'ender_chest' },
    { keywords: ['고대 잔해', '네더라이트'], recipeId: 'netherite_sword' },
    { keywords: ['황금 사과'], recipeId: 'golden_apple' },
    { keywords: ['황금 당근', '금 조각'], recipeId: 'golden_carrot' },
    { keywords: ['방패'], recipeId: 'shield' },
    { keywords: ['물양동이', '철괴'], recipeId: 'water_bucket' },
    { keywords: ['창', 'spear'], recipeId: 'spear' },
    { keywords: ['안장', 'saddle', '가죽'], recipeId: 'saddle' },
    { keywords: ['이름표', 'name tag', '앵무조개'], recipeId: 'name_tag' },
    { keywords: ['자석석', 'lodestone'], recipeId: 'lodestone' },
    { keywords: ['깃털', '솔'], recipeId: 'brush' },
    { keywords: ['다이아몬드'], recipeId: 'diamond_sword' },
  ];

  for (const entry of keywordMap) {
    if (entry.keywords.some((kw) => normalized.includes(kw))) {
      const found = CRAFTING_RECIPES.find((r) => r.id === entry.recipeId);
      if (found) return found;
    }
  }

  return null;
}
