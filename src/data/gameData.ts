import {
  CauldronBuffId,
  ComputedStats,
  DailyBountyDef,
  EnemyArchetype,
  EnemyKitProfile,
  EnemySkillDef,
  EnemyTier,
  EnemyUniqueMechanic,
  EquipSlot,
  FamiliarDef,
  GameState,
  GearClassVariant,
  GearItem,
  GearSubstat,
  GearSubstatId,
  GearUpgradeCost,
  HeroClassId,
  OutfitAppearance,
  QuestDef,
  Rarity,
  SkillDef,
  SkillElement,
  StageDef,
} from '../types/game';
import { CONTINENTS } from './worldMapData';
import { computeFamiliarHeroBonuses } from './familiarData';

export const MAX_CH1_LEVEL = 30;
export const MAX_CH1_RANK_INDEX = 5;
export const MAX_CH1_SLOT_LEVEL = 30;
export const MAX_CH1_SKILL_LEVEL = 20;
export const MAX_CH1_SKILL_RARITY: Rarity = 'legendary';
export const MAX_CH1_FAMILIAR_LEVEL = 10;
export const MAX_CH1_GEAR_TIER = 1;

export const MAX_CH2_LEVEL = 75;
export const MAX_CH2_RANK_INDEX = 14;
export const MAX_CH2_SLOT_LEVEL = 75;
export const MAX_CH2_SKILL_LEVEL = 40;
export const MAX_CH2_SKILL_RARITY: Rarity = 'mythic';
export const MAX_CH2_FAMILIAR_LEVEL = 20;
export const MAX_CH2_MAX_GAINABLE_CP = 500000;
export const MAX_CH2_MAX_ENEMY_CP = 350000;

export const MAX_HERO_LEVEL = MAX_CH2_LEVEL;

export function hasTerravoraUnlocked(
  state: Pick<GameState, 'reclaimedContinents'> | undefined
): boolean {
  return Boolean(state?.reclaimedContinents?.includes('water'));
}

export function getMaxHeroLevel(
  state: Pick<GameState, 'reclaimedContinents'> | undefined
): number {
  return hasTerravoraUnlocked(state) ? MAX_CH2_LEVEL : MAX_CH1_LEVEL;
}

export function getMaxRankIndex(
  state: Pick<GameState, 'reclaimedContinents'> | undefined
): number {
  return hasTerravoraUnlocked(state) ? MAX_CH2_RANK_INDEX : MAX_CH1_RANK_INDEX;
}

export function getMaxSlotLevel(
  state: Pick<GameState, 'reclaimedContinents'> | undefined
): number {
  return hasTerravoraUnlocked(state) ? MAX_CH2_SLOT_LEVEL : MAX_CH1_SLOT_LEVEL;
}

export function getMaxSkillLevel(
  state: Pick<GameState, 'reclaimedContinents'> | undefined
): number {
  return hasTerravoraUnlocked(state) ? MAX_CH2_SKILL_LEVEL : MAX_CH1_SKILL_LEVEL;
}

export function getMaxSkillRarity(
  state: Pick<GameState, 'reclaimedContinents'> | undefined
): Rarity {
  return hasTerravoraUnlocked(state) ? MAX_CH2_SKILL_RARITY : MAX_CH1_SKILL_RARITY;
}

export function getMaxFamiliarLevel(
  state: Pick<GameState, 'reclaimedContinents'> | undefined
): number {
  return hasTerravoraUnlocked(state) ? MAX_CH2_FAMILIAR_LEVEL : MAX_CH1_FAMILIAR_LEVEL;
}

export const RANK_TIERS = [
  { name: 'Novice I', cap: 5, bonusMult: 1.0, badgeColor: '#64748B' },
  { name: 'Novice II', cap: 10, bonusMult: 1.1, badgeColor: '#64748B' },
  { name: 'Novice III', cap: 15, bonusMult: 1.21, badgeColor: '#475569' },
  { name: 'Adept I', cap: 20, bonusMult: 1.33, badgeColor: '#3B82F6' },
  { name: 'Adept II', cap: 25, bonusMult: 1.46, badgeColor: '#2563EB' },
  { name: 'Adept III', cap: 30, bonusMult: 1.6, badgeColor: '#1D4ED8' },
  { name: 'Journeyman I', cap: 35, bonusMult: 1.88, badgeColor: '#10B981' },
  { name: 'Journeyman II', cap: 40, bonusMult: 2.2, badgeColor: '#059669' },
  { name: 'Journeyman III', cap: 45, bonusMult: 2.58, badgeColor: '#047857' },
  { name: 'Specialist I', cap: 50, bonusMult: 3.05, badgeColor: '#0EA5E9' },
  { name: 'Specialist II', cap: 55, bonusMult: 3.6, badgeColor: '#0284C7' },
  { name: 'Specialist III', cap: 60, bonusMult: 4.25, badgeColor: '#0369A1' },
  { name: 'Veteran I', cap: 65, bonusMult: 5.05, badgeColor: '#F59E0B' },
  { name: 'Veteran II', cap: 70, bonusMult: 6.0, badgeColor: '#D97706' },
  { name: 'Veteran III', cap: 75, bonusMult: 7.15, badgeColor: '#B45309' },
];

export type PromoMaterialKey =
  | 'seaGlass'
  | 'coralAmber'
  | 'abyssalPearl'
  | 'ochreShard'
  | 'ironrootAmber'
  | 'slagQuartz'
  | 'basaltCore'
  | 'sunforgeRelic';

export type PelagosPromoMaterialKey = PromoMaterialKey;

export interface PromoMaterialMeta {
  key: PromoMaterialKey;
  name: string;
  tierRange: string;
  colorClass: string;
  accentHex: string;
  sourceHint: string;
  act: 1 | 2;
}

export const PELAGOS_PROMO_MATERIALS: Record<PromoMaterialKey, PromoMaterialMeta> = {
  seaGlass: {
    key: 'seaGlass',
    name: 'Sea-Glass Shard',
    tierRange: 'Ranks up to Lv.15',
    colorClass: 'text-cyan-300',
    accentHex: '#22D3EE',
    sourceHint: 'Prologue Story Missions & Pelagos Coastal POIs',
    act: 1,
  },
  coralAmber: {
    key: 'coralAmber',
    name: 'Tide-Heart Amber',
    tierRange: 'Ranks Lv.20–25',
    colorClass: 'text-amber-300',
    accentHex: '#F59E0B',
    sourceHint: 'Pelagos I-1–I-6 Story Missions & Pelagos Shrines/Wrecks',
    act: 1,
  },
  abyssalPearl: {
    key: 'abyssalPearl',
    name: 'Abyssal Pearl',
    tierRange: 'Rank Lv.30 Mastery',
    colorClass: 'text-fuchsia-300',
    accentHex: '#E879F9',
    sourceHint: 'Pelagos I-7–I-13 Story Missions & Eastern Map POIs',
    act: 1,
  },
  ochreShard: {
    key: 'ochreShard',
    name: 'Ochre Sun-Shard',
    tierRange: 'Journeyman I–II (Lv.35–40)',
    colorClass: 'text-amber-300',
    accentHex: '#F59E0B',
    sourceHint: 'Terravora II-1–II-6, Western Geodes & Deep Mines Sub-1–20',
    act: 2,
  },
  ironrootAmber: {
    key: 'ironrootAmber',
    name: 'Ironroot Amber',
    tierRange: 'Journeyman III–Specialist I (Lv.45–50)',
    colorClass: 'text-orange-300',
    accentHex: '#EA580C',
    sourceHint: 'Terravora II-7–II-12, Pyramid Dungeon 1 & Deep Mines Sub-21–40',
    act: 2,
  },
  slagQuartz: {
    key: 'slagQuartz',
    name: 'Slag-Heart Quartz',
    tierRange: 'Specialist II–III (Lv.55–60)',
    colorClass: 'text-emerald-300',
    accentHex: '#10B981',
    sourceHint: 'Terravora II-13–II-18, Eastern Geodes & Deep Mines Sub-41–65',
    act: 2,
  },
  basaltCore: {
    key: 'basaltCore',
    name: 'Basalt Void-Core',
    tierRange: 'Veteran I–II (Lv.65–70)',
    colorClass: 'text-violet-300',
    accentHex: '#8B5CF6',
    sourceHint: 'Terravora II-19–II-23 & Deep Mines Sub-66–85',
    act: 2,
  },
  sunforgeRelic: {
    key: 'sunforgeRelic',
    name: 'Sunforge Crown Relic',
    tierRange: 'Veteran III Capstone (Lv.75)',
    colorClass: 'text-yellow-300',
    accentHex: '#FACC15',
    sourceHint: 'Terravora II-24–II-25, Deep Mines Sub-86–100 & Late Contracts',
    act: 2,
  },
};

export interface RankPromotionCost {
  gold: number;
  materialKey: PromoMaterialKey;
  materialName: string;
  materialCount: number;
  nextCap: number;
}

export function getRankPromotionCost(
  currentRankIdx: number,
  maxRankIdx = MAX_CH1_RANK_INDEX
): RankPromotionCost | null {
  if (currentRankIdx < 0 || currentRankIdx >= Math.min(maxRankIdx, RANK_TIERS.length - 1)) {
    return null;
  }
  const nextRank = RANK_TIERS[currentRankIdx + 1];
  if (nextRank.cap <= 15) {
    const step = currentRankIdx + 1; // 1, 2 -> cap 10, 15
    return {
      gold: 60 + step * 80,
      materialKey: 'seaGlass',
      materialName: PELAGOS_PROMO_MATERIALS.seaGlass.name,
      materialCount: 2 + step * 2, // 4, 6
      nextCap: nextRank.cap,
    };
  }
  if (nextRank.cap <= 25) {
    const step = currentRankIdx - 1; // 1, 2 -> cap 20, 25
    return {
      gold: 260 + step * 320,
      materialKey: 'coralAmber',
      materialName: PELAGOS_PROMO_MATERIALS.coralAmber.name,
      materialCount: 3 + step * 3, // 6, 9
      nextCap: nextRank.cap,
    };
  }
  if (nextRank.cap <= 30) {
    return {
      gold: 1400,
      materialKey: 'abyssalPearl',
      materialName: PELAGOS_PROMO_MATERIALS.abyssalPearl.name,
      materialCount: 10,
      nextCap: nextRank.cap,
    };
  }
  // Terravora Act II Ranks (Lv.35..75) across 5 materials
  if (nextRank.cap <= 40) {
    const step = nextRank.cap === 35 ? 0 : 1;
    return {
      gold: 2400 + step * 800,
      materialKey: 'ochreShard',
      materialName: PELAGOS_PROMO_MATERIALS.ochreShard.name,
      materialCount: 6 + step * 3, // 6, 9
      nextCap: nextRank.cap,
    };
  }
  if (nextRank.cap <= 50) {
    const step = nextRank.cap === 45 ? 0 : 1;
    return {
      gold: 4200 + step * 1300,
      materialKey: 'ironrootAmber',
      materialName: PELAGOS_PROMO_MATERIALS.ironrootAmber.name,
      materialCount: 8 + step * 3, // 8, 11
      nextCap: nextRank.cap,
    };
  }
  if (nextRank.cap <= 60) {
    const step = nextRank.cap === 55 ? 0 : 1;
    return {
      gold: 7000 + step * 2000,
      materialKey: 'slagQuartz',
      materialName: PELAGOS_PROMO_MATERIALS.slagQuartz.name,
      materialCount: 10 + step * 3, // 10, 13
      nextCap: nextRank.cap,
    };
  }
  if (nextRank.cap <= 70) {
    const step = nextRank.cap === 65 ? 0 : 1;
    return {
      gold: 11500 + step * 3000,
      materialKey: 'basaltCore',
      materialName: PELAGOS_PROMO_MATERIALS.basaltCore.name,
      materialCount: 12 + step * 3, // 12, 15
      nextCap: nextRank.cap,
    };
  }
  return {
    gold: 20000,
    materialKey: 'sunforgeRelic',
    materialName: PELAGOS_PROMO_MATERIALS.sunforgeRelic.name,
    materialCount: 18,
    nextCap: nextRank.cap,
  };
}

export function rollTerravoraPromoMaterial(
  recommendedCp: number,
  isFinalWave: boolean,
  hasElite: boolean
): { key: PromoMaterialKey; count: number } | null {
  const dropChance = isFinalWave ? 1.0 : hasElite ? 0.6 : 0.4;
  if (Math.random() > dropChance) return null;

  const count = isFinalWave ? (recommendedCp >= 220000 ? 3 : 2) : 1;
  if (recommendedCp < 80000) {
    return { key: 'ochreShard', count };
  }
  if (recommendedCp < 165000) {
    return {
      key: Math.random() < 0.2 && recommendedCp < 95000 ? 'ochreShard' : 'ironrootAmber',
      count,
    };
  }
  if (recommendedCp < 260000) {
    return {
      key: Math.random() < 0.2 && recommendedCp < 185000 ? 'ironrootAmber' : 'slagQuartz',
      count,
    };
  }
  if (recommendedCp < 330000) {
    return {
      key: Math.random() < 0.2 && recommendedCp < 278000 ? 'slagQuartz' : 'basaltCore',
      count,
    };
  }
  return {
    key: Math.random() < 0.25 && recommendedCp < 345000 ? 'basaltCore' : 'sunforgeRelic',
    count,
  };
}

export function rollStoryPromoMaterial(
  stageId: number,
  isFinalWave: boolean,
  hasElite: boolean
): { key: PromoMaterialKey; count: number } | null {
  const dropChance = isFinalWave ? 1.0 : hasElite ? 0.55 : 0.35;
  if (Math.random() > dropChance) return null;

  const count = isFinalWave ? (stageId >= 30 ? 2 : 1) : 1;
  if (stageId <= 17) {
    return { key: 'seaGlass', count };
  }
  if (stageId <= 37) {
    if (stageId <= 21 && Math.random() < 0.25) {
      return { key: 'seaGlass', count };
    }
    return { key: 'coralAmber', count };
  }
  if (stageId <= 43 && Math.random() < 0.25) {
    return { key: 'coralAmber', count };
  }
  return { key: 'abyssalPearl', count };
}

export type ContinentIngredientKey = 'emberRoot' | 'tideKelp' | 'iceDew';

export type CauldronIngredientKind =
  | 'gold'
  | 'emberRoot'
  | 'tideKelp'
  | 'iceDew'
  | 'seaGlass'
  | 'spiritDew';

export const CONTINENT_POTION_INGREDIENTS: Record<
  ContinentIngredientKey,
  {
    key: ContinentIngredientKey;
    name: string;
    region: string;
  }
> = {
  emberRoot: {
    key: 'emberRoot',
    name: 'Ember Root',
    region: 'Valenport Foothills & Redhand Ridge',
  },
  tideKelp: {
    key: 'tideKelp',
    name: 'Tide Kelp',
    region: 'Pelagos Reefs & Coastal Harbors',
  },
  iceDew: {
    key: 'iceDew',
    name: 'Ice Dew',
    region: 'Northern Pelagos Frost Frontier',
  },
};

export function resolveStagePotionIngredientKey(params: {
  stageId: number;
  locationId?: string;
  biome?: string;
  cathedralFloor?: number;
  dungeonDifficulty?: 'normal' | 'hard';
  recommendedCp?: number;
}): ContinentIngredientKey {
  const loc = params.locationId ?? '';
  if (
    params.cathedralFloor ||
    params.dungeonDifficulty ||
    params.biome === 'spire' ||
    loc === 'frostcrown_spire' ||
    loc === 'frostveil_outpost' ||
    loc === 'tidehollow' ||
    loc === 'glass_tide_cathedral' ||
    loc === 'outpost_rimeblight' ||
    loc === 'megacamp_eclipse' ||
    (params.stageId >= 22 && params.stageId <= 26) ||
    (params.stageId >= 36 && params.stageId <= 39) ||
    (params.stageId >= 95 && params.stageId <= 96 && (params.recommendedCp ?? 0) >= 8000)
  ) {
    return 'iceDew';
  }
  if (
    loc === 'mistwatch' ||
    loc === 'shellcove' ||
    loc === 'reef_trade_city' ||
    loc === 'amberfin_pier' ||
    loc === 'saltwind_reach' ||
    loc.startsWith('solstice') ||
    loc === 'outpost_dreadreef' ||
    loc === 'outpost_gloomwake' ||
    loc === 'smugglers_cove' ||
    (params.stageId >= 18 && params.stageId <= 21) ||
    (params.stageId >= 27 && params.stageId <= 31) ||
    (params.stageId >= 42 && params.stageId <= 56) ||
    (params.stageId >= 92 && params.stageId <= 94)
  ) {
    return 'tideKelp';
  }
  return 'emberRoot';
}

export function rollStagePotionIngredient(params: {
  stageId: number;
  locationId?: string;
  biome?: string;
  cathedralFloor?: number;
  dungeonDifficulty?: 'normal' | 'hard';
  recommendedCp?: number;
  isBossClear: boolean;
  isFinalWave: boolean;
  hasElite: boolean;
}): { key: ContinentIngredientKey; count: number } | null {
  const key = resolveStagePotionIngredientKey(params);
  if (params.cathedralFloor) {
    return { key, count: params.cathedralFloor >= 40 ? 2 : 1 };
  }
  if (params.dungeonDifficulty) {
    return { key, count: params.dungeonDifficulty === 'hard' ? 3 : 2 };
  }
  const chance = params.isBossClear || params.isFinalWave ? 0.9 : params.hasElite ? 0.55 : 0.35;
  if (Math.random() > chance) return null;
  const count = params.isBossClear && params.stageId >= 25 ? 2 : 1;
  return { key, count };
}

export const ENEMY_TIER_CONFIG: Record<
  EnemyTier,
  {
    rank: number;
    label: string;
    showTag: boolean;
    badgeBg: string;
    badgeBorder: string;
    badgeText: string;
    glowHex: string;
  }
> = {
  regular: {
    rank: 1,
    label: 'Regular',
    showTag: false,
    badgeBg: 'bg-slate-800',
    badgeBorder: 'border-slate-600',
    badgeText: 'text-slate-300',
    glowHex: '#94A3B8',
  },
  elite: {
    rank: 2,
    label: 'ELITE',
    showTag: true,
    badgeBg: 'bg-emerald-950/90',
    badgeBorder: 'border-emerald-400',
    badgeText: 'text-emerald-300',
    glowHex: '#22C55E',
  },
  miniboss: {
    rank: 3,
    label: 'MINI-BOSS',
    showTag: true,
    badgeBg: 'bg-yellow-950/90',
    badgeBorder: 'border-yellow-400',
    badgeText: 'text-yellow-300',
    glowHex: '#FACC15',
  },
  boss: {
    rank: 4,
    label: 'BOSS',
    showTag: true,
    badgeBg: 'bg-orange-950/90',
    badgeBorder: 'border-orange-400',
    badgeText: 'text-orange-300',
    glowHex: '#F97316',
  },
  continent_boss: {
    rank: 5,
    label: 'CONTINENT BOSS',
    showTag: true,
    badgeBg: 'bg-red-950/90',
    badgeBorder: 'border-red-400',
    badgeText: 'text-red-300',
    glowHex: '#EF4444',
  },
  overlord: {
    rank: 6,
    label: 'OVERLORD',
    showTag: true,
    badgeBg: 'bg-purple-950/95',
    badgeBorder: 'border-fuchsia-400',
    badgeText: 'text-fuchsia-200',
    glowHex: '#C084FC',
  },
};

export const HERO_CLASSES: Record<
  HeroClassId,
  {
    id: HeroClassId;
    name: string;
    weaponType: 'Sword' | 'Staff';
    accentColor: string;
    traitPcts: { atk: number; def: number; hp: number; spd: number };
    statWeights: { atk: number; def: number; hp: number; spd: number; crit: number };
  }
> = {
  swordsman: {
    id: 'swordsman',
    name: 'Swordsman',
    weaponType: 'Sword',
    accentColor: '#EF4444',
    traitPcts: { atk: 11, def: 12, hp: 12, spd: 5 },
    statWeights: { atk: 1.11, def: 1.22, hp: 1.2, spd: 0.96, crit: 12 },
  },
  mage: {
    id: 'mage',
    name: 'Mage',
    weaponType: 'Staff',
    accentColor: '#38BDF8',
    traitPcts: { atk: 14, def: 5, hp: 5, spd: 6 },
    statWeights: { atk: 1.2, def: 0.92, hp: 0.96, spd: 1.08, crit: 14 },
  },
};

export const RARITY_ORDER: Rarity[] = [
  'common',
  'uncommon',
  'rare',
  'epic',
  'legendary',
  'mythic',
  'ancient',
  'divine',
  'unknown',
];

export const MAX_PROLOGUE_GEAR_LEVEL = 15;
export const MAX_CH1_GEAR_LEVEL = 30;
export const MAX_CH2_GEAR_LEVEL = 75;

export const PROLOGUE_LOOT_TABLE: Rarity[] = ['common', 'uncommon', 'rare'];
export const PROLOGUE_STORY_LOOT_TABLE: Rarity[] = ['common', 'uncommon'];
export const CHAPTER1_STORY_LOOT_TABLE: Rarity[] = ['rare', 'epic'];

export const LEGENDARY_PLUS_RARITIES: Rarity[] = [
  'legendary',
  'mythic',
  'ancient',
  'divine',
  'unknown',
];

export const RARITY_CONFIG: Record<
  Rarity,
  {
    label: string;
    ring: string;
    bg: string;
    text: string;
    hex: string;
    mult: number;
    sellGold: number;
    salvageOre: number;
    salvageRefinedOre: number;
    salvageShards: number;
  }
> = {
  common: {
    label: 'Common',
    ring: 'border-slate-400',
    bg: 'bg-slate-800/80',
    text: 'text-slate-300',
    hex: '#9CA3AF',
    mult: 1.0,
    sellGold: 8,
    salvageOre: 1,
    salvageRefinedOre: 0,
    salvageShards: 1,
  },
  uncommon: {
    label: 'Uncommon',
    ring: 'border-emerald-500',
    bg: 'bg-emerald-950/70',
    text: 'text-emerald-400',
    hex: '#22C55E',
    mult: 1.22,
    sellGold: 18,
    salvageOre: 2,
    salvageRefinedOre: 0,
    salvageShards: 2,
  },
  rare: {
    label: 'Rare',
    ring: 'border-blue-500',
    bg: 'bg-blue-950/70',
    text: 'text-blue-400',
    hex: '#3B82F6',
    mult: 1.48,
    sellGold: 40,
    salvageOre: 3,
    salvageRefinedOre: 0,
    salvageShards: 4,
  },
  epic: {
    label: 'Epic',
    ring: 'border-purple-500',
    bg: 'bg-purple-950/70',
    text: 'text-purple-400',
    hex: '#A855F7',
    mult: 1.8,
    sellGold: 90,
    salvageOre: 5,
    salvageRefinedOre: 1,
    salvageShards: 7,
  },
  legendary: {
    label: 'Legendary',
    ring: 'border-orange-500',
    bg: 'bg-orange-950/70',
    text: 'text-orange-400',
    hex: '#F97316',
    mult: 2.2,
    sellGold: 200,
    salvageOre: 8,
    salvageRefinedOre: 2,
    salvageShards: 12,
  },
  mythic: {
    label: 'Mythic',
    ring: 'border-yellow-400',
    bg: 'bg-yellow-950/70',
    text: 'text-yellow-300',
    hex: '#EAB308',
    mult: 2.68,
    sellGold: 420,
    salvageOre: 12,
    salvageRefinedOre: 3,
    salvageShards: 20,
  },
  ancient: {
    label: 'Ancient',
    ring: 'border-red-500',
    bg: 'bg-red-950/70',
    text: 'text-red-400',
    hex: '#EF4444',
    mult: 3.25,
    sellGold: 850,
    salvageOre: 18,
    salvageRefinedOre: 4,
    salvageShards: 32,
  },
  divine: {
    label: 'Divine',
    ring: 'border-white shadow-[0_0_12px_rgba(255,255,255,0.45)]',
    bg: 'bg-slate-100/15',
    text: 'text-white',
    hex: '#F8FAFC',
    mult: 3.95,
    sellGold: 1750,
    salvageOre: 26,
    salvageRefinedOre: 6,
    salvageShards: 48,
  },
  unknown: {
    label: '???',
    ring: 'rarity-rainbow-ring',
    bg: 'bg-slate-900',
    text: 'rarity-rainbow-text font-black',
    hex: '#F472B6',
    mult: 4.9,
    sellGold: 3500,
    salvageOre: 40,
    salvageRefinedOre: 9,
    salvageShards: 75,
  },
};

export const SEAL_SHARD_COST = 150;
export const SKILL_MAX_STARS = 5;

export const SKILLS: SkillDef[] = [
  // --- SWORDSMAN: LIGHT (PROLOGUE ENABLED) ---
  {
    id: 'sw_earth_cleave',
    name: 'Bastion Cleave',
    classType: 'swordsman',
    origin: 'Light',
    element: 'Earth',
    cooldownTurns: 3,
    flatAtk: 60,
    atkPercent: 118,
    hits: 1,
    color: '#D97706',
    unlockCostShards: 5,
  },
  {
    id: 'sw_fire_edge',
    name: 'Cinder Edge',
    classType: 'swordsman',
    origin: 'Light',
    element: 'Fire',
    cooldownTurns: 2,
    flatAtk: 52,
    atkPercent: 110,
    hits: 2,
    color: '#F97316',
    unlockCostShards: 0,
  },
  {
    id: 'sw_water_surge',
    name: 'Tidecutter',
    classType: 'swordsman',
    origin: 'Light',
    element: 'Water',
    cooldownTurns: 3,
    flatAtk: 46,
    atkPercent: 98,
    healPercent: 6,
    hits: 1,
    color: '#0EA5E9',
    unlockCostShards: 5,
  },
  {
    id: 'sw_air_flurry',
    name: 'Gale Flurry',
    classType: 'swordsman',
    origin: 'Light',
    element: 'Air',
    cooldownTurns: 3,
    flatAtk: 56,
    atkPercent: 122,
    hits: 3,
    color: '#10B981',
    unlockCostShards: 5,
  },
  // --- SWORDSMAN: PURE LIGHT ULTIMATE ---
  {
    id: 'sw_light_ult',
    name: 'Dawnbreaker',
    classType: 'swordsman',
    origin: 'Light',
    element: 'Light',
    isUltimate: true,
    cooldownTurns: 4,
    flatAtk: 82,
    atkPercent: 155,
    hits: 3,
    color: '#FACC15',
    unlockCostShards: 0,
  },

  // --- SWORDSMAN: DARK (PROLOGUE LOCKED) ---
  {
    id: 'sw_blight_rend',
    name: 'Venom Rend',
    classType: 'swordsman',
    origin: 'Dark',
    element: 'Blight',
    cooldownTurns: 3,
    flatAtk: 58,
    atkPercent: 120,
    hits: 2,
    color: '#84CC16',
    unlockCostShards: 12,
  },
  {
    id: 'sw_shadow_strike',
    name: 'Phantom Cut',
    classType: 'swordsman',
    origin: 'Dark',
    element: 'Shadow',
    cooldownTurns: 2,
    flatAtk: 54,
    atkPercent: 116,
    hits: 2,
    color: '#6366F1',
    unlockCostShards: 12,
  },
  {
    id: 'sw_ash_exec',
    name: 'Cinderbrand',
    classType: 'swordsman',
    origin: 'Dark',
    element: 'Ash',
    cooldownTurns: 3,
    flatAtk: 64,
    atkPercent: 124,
    hits: 1,
    color: '#DC2626',
    unlockCostShards: 12,
  },
  {
    id: 'sw_void_sever',
    name: 'Rift Sever',
    classType: 'swordsman',
    origin: 'Dark',
    element: 'Void',
    cooldownTurns: 4,
    flatAtk: 68,
    atkPercent: 136,
    hits: 3,
    color: '#A855F7',
    unlockCostShards: 12,
  },

  // --- MAGE: LIGHT (PROLOGUE ENABLED) ---
  {
    id: 'mg_earth_spire',
    name: 'Monolith Spire',
    classType: 'mage',
    origin: 'Light',
    element: 'Earth',
    cooldownTurns: 3,
    flatAtk: 60,
    atkPercent: 116,
    hits: 2,
    color: '#D97706',
    unlockCostShards: 5,
  },
  {
    id: 'mg_fire_orb',
    name: 'Solar Pyre',
    classType: 'mage',
    origin: 'Light',
    element: 'Fire',
    cooldownTurns: 2,
    flatAtk: 52,
    atkPercent: 110,
    hits: 1,
    color: '#F97316',
    unlockCostShards: 0,
  },
  {
    id: 'mg_water_lance',
    name: 'Glacial Lance',
    classType: 'mage',
    origin: 'Light',
    element: 'Water',
    cooldownTurns: 3,
    flatAtk: 46,
    atkPercent: 96,
    healPercent: 6,
    hits: 2,
    color: '#0EA5E9',
    unlockCostShards: 5,
  },
  {
    id: 'mg_air_vortex',
    name: 'Tempest Vortex',
    classType: 'mage',
    origin: 'Light',
    element: 'Air',
    cooldownTurns: 3,
    flatAtk: 56,
    atkPercent: 122,
    hits: 3,
    color: '#10B981',
    unlockCostShards: 5,
  },
  // --- MAGE: PURE LIGHT ULTIMATE ---
  {
    id: 'mg_light_ult',
    name: 'Astral Nova',
    classType: 'mage',
    origin: 'Light',
    element: 'Light',
    isUltimate: true,
    cooldownTurns: 4,
    flatAtk: 78,
    atkPercent: 150,
    healPercent: 5,
    hits: 3,
    color: '#FACC15',
    unlockCostShards: 0,
  },

  // --- MAGE: DARK (PROLOGUE LOCKED) ---
  {
    id: 'mg_blight_bloom',
    name: 'Miasma Bloom',
    classType: 'mage',
    origin: 'Dark',
    element: 'Blight',
    cooldownTurns: 3,
    flatAtk: 58,
    atkPercent: 120,
    hits: 3,
    color: '#84CC16',
    unlockCostShards: 12,
  },
  {
    id: 'mg_shadow_grasp',
    name: 'Eclipse Grasp',
    classType: 'mage',
    origin: 'Dark',
    element: 'Shadow',
    cooldownTurns: 2,
    flatAtk: 54,
    atkPercent: 116,
    hits: 2,
    color: '#6366F1',
    unlockCostShards: 12,
  },
  {
    id: 'mg_ash_rain',
    name: 'Ashen Rain',
    classType: 'mage',
    origin: 'Dark',
    element: 'Ash',
    cooldownTurns: 3,
    flatAtk: 64,
    atkPercent: 124,
    hits: 3,
    color: '#DC2626',
    unlockCostShards: 12,
  },
  {
    id: 'mg_void_collapse',
    name: 'Singularity',
    classType: 'mage',
    origin: 'Dark',
    element: 'Void',
    cooldownTurns: 4,
    flatAtk: 68,
    atkPercent: 138,
    hits: 3,
    color: '#A855F7',
    unlockCostShards: 12,
  },
];

const STAR_SHARD_COSTS_BY_RARITY = [1, 2, 2, 3, 4, 5, 6, 8, 10];
const ASCEND_SHARD_COSTS_BY_RARITY = [2, 3, 4, 5, 6, 8, 10, 12, 0];

export function getNextSkillRarity(
  currentRarity: Rarity,
  maxRarity: Rarity = MAX_CH1_SKILL_RARITY
): Rarity | null {
  const idx = RARITY_ORDER.indexOf(currentRarity);
  const maxIdx = RARITY_ORDER.indexOf(maxRarity);
  if (idx < 0 || idx >= Math.min(maxIdx >= 0 ? maxIdx : RARITY_ORDER.length - 1, RARITY_ORDER.length - 1)) {
    return null;
  }
  return RARITY_ORDER[idx + 1];
}

export function getSkillStarShardCost(currentRarity: Rarity): number {
  const idx = Math.max(0, RARITY_ORDER.indexOf(currentRarity));
  return STAR_SHARD_COSTS_BY_RARITY[idx] ?? 10;
}

export function getSkillAscendShardCost(currentRarity: Rarity): number {
  const idx = Math.max(0, RARITY_ORDER.indexOf(currentRarity));
  return ASCEND_SHARD_COSTS_BY_RARITY[idx] ?? 0;
}

export function getSkillAscensionMultiplier(
  rarity: Rarity = 'common',
  stars = 0
): number {
  const rarityIdx = Math.max(0, RARITY_ORDER.indexOf(rarity));
  const clampedStars = Math.max(0, Math.min(SKILL_MAX_STARS, stars));
  // +5% per star (+25% across 5★) +11% per promotion (0.25 + 0.11 = +36% per rarity tier, up to 4.13x at ??? 5★)
  return 1 + rarityIdx * 0.36 + clampedStars * 0.05;
}

export function getSkillScaling(
  skill: Pick<SkillDef, 'flatAtk' | 'atkPercent' | 'healPercent'>,
  level = 1,
  rarity: Rarity = 'common',
  stars = 0
): { flatAtk: number; atkPercent: number; healPercent?: number } {
  const lv = Math.max(1, level);
  const levelMult = 1 + (lv - 1) * 0.05;
  const ascendMult = getSkillAscensionMultiplier(rarity, stars);
  const totalMult = levelMult * ascendMult;

  const rarityIdx = Math.max(0, RARITY_ORDER.indexOf(rarity));
  const clampedStars = Math.max(0, Math.min(SKILL_MAX_STARS, stars));
  const healMult = 1 + rarityIdx * 0.22 + clampedStars * 0.03;

  return {
    flatAtk: Math.round(skill.flatAtk * totalMult),
    atkPercent: Math.round(skill.atkPercent * totalMult),
    healPercent: skill.healPercent
      ? Number((skill.healPercent * healMult).toFixed(1))
      : undefined,
  };
}

export function getSkillUpgradeEssenceCost(currentLevel: number): number {
  return 10 + (currentLevel - 1) * 8;
}

export function getSkillUpgradeGoldCost(currentLevel: number): number {
  return 35 + (currentLevel - 1) * 30;
}

export function getDefaultSkillsForClass(heroClass: HeroClassId): {
  equippedSkills: string[];
  equippedUltimate: string;
} {
  if (heroClass === 'swordsman') {
    return {
      equippedSkills: ['sw_fire_edge'],
      equippedUltimate: 'sw_light_ult',
    };
  }
  return {
    equippedSkills: ['mg_fire_orb'],
    equippedUltimate: 'mg_light_ult',
  };
}

export function getElementMultiplier(
  skillElement: SkillElement,
  targetElement?: SkillElement | 'Chaos'
): number {
  if (!targetElement) return 1;
  if (skillElement === 'Light') {
    if (targetElement === 'Chaos') return 1.3;
    return targetElement === 'Blight' ||
      targetElement === 'Shadow' ||
      targetElement === 'Ash' ||
      targetElement === 'Void'
      ? 1.25
      : 1.1;
  }
  if (skillElement === 'Earth' && targetElement === 'Water') return 1.25;
  if (skillElement === 'Water' && (targetElement === 'Fire' || targetElement === 'Ash')) return 1.25;
  if (skillElement === 'Fire' && (targetElement === 'Air' || targetElement === 'Blight')) return 1.25;
  if (skillElement === 'Air' && (targetElement === 'Earth' || targetElement === 'Shadow')) return 1.25;
  if (skillElement === 'Earth' && targetElement === 'Void') return 1.2;
  if (skillElement === 'Fire' && targetElement === 'Water') return 0.9;
  return 1;
}

export function getElementWeaknesses(
  targetElement?: SkillElement | 'Chaos',
  shieldElement?: SkillElement | 'Chaos'
): SkillElement[] {
  const candidates: SkillElement[] = ['Fire', 'Water', 'Earth', 'Air', 'Light'];
  const checkElem = shieldElement ?? targetElement;
  if (!checkElem) return ['Light'];
  const strong = candidates.filter((el) => getElementMultiplier(el, checkElem) >= 1.2);
  if (strong.length > 0) return strong.slice(0, 2);
  return ['Light'];
}

export interface SmugglerOfferDef {
  id: string;
  label: string;
  costGold?: number;
  costShards?: number;
  kind: 'astralOre' | 'refinedOre' | 'woodStone' | 'spiritBundle' | 'skillEssence' | 'prayerSeals' | 'relic';
  amountLabel: string;
  reward: {
    ore?: number;
    refinedOre?: number;
    astralOre?: number;
    wood?: number;
    stone?: number;
    spiritDew?: number;
    soulFruit?: number;
    skillEssence?: number;
    prayerSeals?: number;
    relic?: boolean;
  };
}

const SMUGGLER_CATALOG: SmugglerOfferDef[] = [
  {
    id: 'smug_refined_pack',
    label: 'Smuggled Ingots',
    costGold: 220,
    kind: 'refinedOre',
    amountLabel: '3 Ref. Ore + 6 Ore',
    reward: { refinedOre: 3, ore: 6 },
  },
  {
    id: 'smug_astral_pack',
    label: 'Starseeker Crystal',
    costGold: 420,
    kind: 'astralOre',
    amountLabel: '2 Astral Ore',
    reward: { astralOre: 2 },
  },
  {
    id: 'smug_timber_stone',
    label: 'Corsair Timber & Stone',
    costGold: 160,
    kind: 'woodStone',
    amountLabel: '16 Wood · 16 Stone',
    reward: { wood: 16, stone: 16 },
  },
  {
    id: 'smug_spirit_bundle',
    label: 'Fey Grove Ration',
    costGold: 260,
    kind: 'spiritBundle',
    amountLabel: '4 Spirit Dew · 1 Fruit',
    reward: { spiritDew: 4, soulFruit: 1 },
  },
  {
    id: 'smug_essence_vial',
    label: 'Alchemist Vial',
    costGold: 190,
    kind: 'skillEssence',
    amountLabel: '18 Skill Essence',
    reward: { skillEssence: 18 },
  },
  {
    id: 'smug_prayer_seal',
    label: 'Gilded Seal',
    costShards: 12,
    kind: 'prayerSeals',
    amountLabel: '2 Prayer Seals',
    reward: { prayerSeals: 2 },
  },
  {
    id: 'smug_relic_crate',
    label: 'Black-Sail Relic',
    costGold: 140,
    kind: 'relic',
    amountLabel: 'Mystery Gear',
    reward: { relic: true },
  },
];

export const SMUGGLER_ROTATION_MS = 5 * 60 * 1000;

export function getSmugglerStockWindow(nowMs = Date.now()): {
  windowKey: string;
  remainingSec: number;
  offers: SmugglerOfferDef[];
} {
  const windowIdx = Math.floor(nowMs / SMUGGLER_ROTATION_MS);
  const nextAt = (windowIdx + 1) * SMUGGLER_ROTATION_MS;
  const remainingSec = Math.max(1, Math.ceil((nextAt - nowMs) / 1000));
  const picks: SmugglerOfferDef[] = [];
  for (let i = 0; i < 3; i++) {
    const idx = (windowIdx * 3 + i * 2) % SMUGGLER_CATALOG.length;
    picks.push(SMUGGLER_CATALOG[idx]);
  }
  return {
    windowKey: `w_${windowIdx}`,
    remainingSec,
    offers: picks,
  };
}

export const FAMILIARS: FamiliarDef[] = [
  {
    id: 'lumihorn',
    name: 'Lumihorn',
    title: 'Twilight Spirit',
    element: 'Astral',
    combatElement: 'Light',
    atkBonusPct: 12,
    defBonusPct: 6,
    hpBonusPct: 8,
    spdBonusPct: 14,
    critBonusPct: 4,
    assistName: 'Twilight Pulse',
    assistDesc: 'Strikes target for Light DMG and charges +10% Light Gauge.',
    assistCooldownTurns: 2,
    assistAtkPct: 78,
    assistLightGain: 10,
    unlockStage: 18,
    unlockLabel: 'Clear Prologue V (Stage 17)',
    hatchCost: { spiritDew: 0, soulFruit: 0, gold: 0 },
    bubbleText: 'Ready!',
    primaryColor: '#A78BFA',
    accentColor: '#DDD6FE',
  },
  {
    id: 'emberkit',
    name: 'Emberkit',
    title: 'Sunflare Lynx',
    element: 'Ember',
    combatElement: 'Fire',
    atkBonusPct: 18,
    defBonusPct: 4,
    hpBonusPct: 6,
    spdBonusPct: 8,
    critBonusPct: 8,
    assistName: 'Sunflare Pounce',
    assistDesc: 'Rakes target with Fire DMG and inflicts 2T Burn.',
    assistCooldownTurns: 2,
    assistAtkPct: 96,
    assistApplyDebuff: {
      id: 'burn',
      name: 'Sunflare Burn',
      turns: 2,
      value: 5,
      color: '#F97316',
      desc: 'Scorches enemy HP each turn',
    },
    unlockStage: 21,
    unlockLabel: 'Liberate Tidehollow (Stage 20)',
    hatchCost: { spiritDew: 6, soulFruit: 1, gold: 280 },
    bubbleText: 'Fierce!',
    primaryColor: '#F97316',
    accentColor: '#FED7AA',
  },
  {
    id: 'mossbear',
    name: 'Bramblecub',
    title: 'Meadow Guardian',
    element: 'Verdant',
    combatElement: 'Blight',
    atkBonusPct: 6,
    defBonusPct: 20,
    hpBonusPct: 22,
    spdBonusPct: 4,
    critBonusPct: 2,
    assistName: 'Bramble Bastion',
    assistDesc: 'Crushes foe for Blight DMG, Weakens foe (-15% ATK), and heals Hero 6% HP.',
    assistCooldownTurns: 3,
    assistAtkPct: 72,
    assistHealPct: 6,
    assistApplyDebuff: {
      id: 'weaken',
      name: 'Bramble Weaken',
      turns: 2,
      value: 15,
      color: '#22C55E',
      desc: '-15% enemy ATK for 2 turns',
    },
    unlockStage: 31,
    unlockLabel: 'Liberate Reef Trade City (Stage 30)',
    hatchCost: { spiritDew: 8, soulFruit: 2, gold: 420 },
    bubbleText: 'Guard!',
    primaryColor: '#22C55E',
    accentColor: '#BBF7D0',
  },
  {
    id: 'zephyrowl',
    name: 'Aeroowl',
    title: 'Skycrest Sage',
    element: 'Gale',
    combatElement: 'Air',
    atkBonusPct: 10,
    defBonusPct: 10,
    hpBonusPct: 10,
    spdBonusPct: 22,
    critBonusPct: 6,
    assistName: 'Gale Tailwind',
    assistDesc: 'Sweeps all foes with Air DMG, adds +6% Light, and grants Hero +12% Frenzy.',
    assistCooldownTurns: 2,
    assistAtkPct: 68,
    assistIsAoe: true,
    assistLightGain: 6,
    assistSelfBuff: {
      id: 'frenzy',
      name: 'Gale Tailwind',
      turns: 2,
      value: 12,
      color: '#38BDF8',
      desc: '+12% Hero ATK for 2 turns',
    },
    unlockStage: 45,
    unlockLabel: 'Liberate Amberfin Pier (Stage 44)',
    hatchCost: { spiritDew: 10, soulFruit: 3, gold: 560 },
    bubbleText: 'Swift!',
    primaryColor: '#38BDF8',
    accentColor: '#BAE6FD',
  },
];

export const OUTFITS: OutfitAppearance[] = [
  {
    id: 'blossom_noble',
    name: 'Venetian Noble',
    hairColor: '#F3F4F6',
    cloakColor: '#B91C1C',
    tunicColor: '#1E293B',
    accessory: 'blossom',
    earStyle: 'fox',
  },
  {
    id: 'azure_scholar',
    name: 'Azure Scholar',
    hairColor: '#E0F2FE',
    cloakColor: '#2563EB',
    tunicColor: '#1E293B',
    accessory: 'ribbon',
    earStyle: 'human',
  },
  {
    id: 'suncrest_royal',
    name: 'Doge Royal',
    hairColor: '#FEF3C7',
    cloakColor: '#D97706',
    tunicColor: '#312E81',
    accessory: 'crown',
    earStyle: 'fox',
  },
  {
    id: 'verdant_ranger',
    name: 'Sea Strider',
    hairColor: '#D1FAE5',
    cloakColor: '#15803D',
    tunicColor: '#292524',
    accessory: 'feather',
    earStyle: 'human',
  },
];

interface ChapterBlueprint {
  actLabel: string;
  chapterTitle: string;
  chapterNum: number;
  name: string;
  continentId: string;
  locationId: string;
  biome: 'meadow' | 'woods' | 'ruins' | 'shrine' | 'spire';
  element: SkillElement;
  chapterKind: 'settlement' | 'city';
  levels: number;
  cpStart: number;
  cpEnd: number;
  enemyName: string;
  enemyElement: SkillElement;
  enemyArchetype: EnemyArchetype;
  eliteName: string;
  eliteElement: SkillElement;
  eliteArchetype: EnemyArchetype;
  minibossName: string;
  minibossElement: SkillElement;
  minibossArchetype: EnemyArchetype;
  bossName: string;
  bossElement: SkillElement;
  bossArchetype: EnemyArchetype;
  isGeneralBoss?: boolean;
  bossTierOverride?: EnemyTier;
  liberateOnClearId?: string;
  requiredHeroLevel?: number;
}

/**
 * NOTE — ENEMY ROSTER REUSE POLICY (DO NOT OVER-CREATE ENEMIES):
 * Chaos, Darkness, Wilds, and Bandits enemies whose names/themes are not tied to a
 * specific continent's theme may be reused across other Acts/continents.
 * IMPORTANT: Any enemy reused in another Act MUST NOT be added to the Codex again
 * (see deduplication & NOTE in `src/data/codexData.ts` -> `CODEX_ENEMIES`).
 */
const CHAPTER_BLUEPRINTS: ChapterBlueprint[] = [
  // ==================== PROLOGUE (VALENPORT) ====================
  {
    actLabel: 'Prologue',
    chapterTitle: 'Prologue I',
    chapterNum: 1,
    name: 'Valenport Inner Circle',
    continentId: 'water',
    locationId: 'valenport_inner',
    biome: 'meadow',
    element: 'Blight',
    chapterKind: 'settlement',
    levels: 3,
    cpStart: 250,
    cpEnd: 480,
    enemyName: 'Blight-Creep Thrall',
    enemyElement: 'Blight',
    enemyArchetype: 'thrall',
    eliteName: 'Rotten Pikebearer',
    eliteElement: 'Blight',
    eliteArchetype: 'thrall',
    minibossName: 'Gutter-Mire Captain',
    minibossElement: 'Blight',
    minibossArchetype: 'beast',
    bossName: 'Gutter-Mire Captain',
    bossElement: 'Blight',
    bossArchetype: 'beast',
    requiredHeroLevel: 1,
  },
  {
    actLabel: 'Prologue',
    chapterTitle: 'Prologue II',
    chapterNum: 2,
    name: 'Valenport Market',
    continentId: 'water',
    locationId: 'valenport_market',
    biome: 'meadow',
    element: 'Shadow',
    chapterKind: 'settlement',
    levels: 3,
    cpStart: 540,
    cpEnd: 840,
    enemyName: 'Black-Sail Corsair',
    enemyElement: 'Shadow',
    enemyArchetype: 'corsair',
    eliteName: 'Bazaar Shade-Cut',
    eliteElement: 'Shadow',
    eliteArchetype: 'corsair',
    minibossName: 'Razorfin Raider',
    minibossElement: 'Blight',
    minibossArchetype: 'beast',
    bossName: 'Razorfin Raider',
    bossElement: 'Blight',
    bossArchetype: 'beast',
    requiredHeroLevel: 1,
  },
  {
    actLabel: 'Prologue',
    chapterTitle: 'Prologue III',
    chapterNum: 3,
    name: 'Valenport Courtyard',
    continentId: 'water',
    locationId: 'valenport_courtyard',
    biome: 'meadow',
    element: 'Blight',
    chapterKind: 'settlement',
    levels: 3,
    cpStart: 950,
    cpEnd: 1380,
    enemyName: 'Blight-Creep Thrall',
    enemyElement: 'Blight',
    enemyArchetype: 'thrall',
    eliteName: 'Rotten Pikebearer',
    eliteElement: 'Blight',
    eliteArchetype: 'thrall',
    minibossName: 'Gutter-Mire Captain',
    minibossElement: 'Blight',
    minibossArchetype: 'beast',
    bossName: 'Gutter-Mire Captain',
    bossElement: 'Blight',
    bossArchetype: 'beast',
    requiredHeroLevel: 3,
  },
  {
    actLabel: 'Prologue',
    chapterTitle: 'Prologue IV',
    chapterNum: 4,
    name: 'Valenport Outskirts',
    continentId: 'water',
    locationId: 'aqueduct_steps',
    biome: 'woods',
    element: 'Ash',
    chapterKind: 'settlement',
    levels: 3,
    cpStart: 1520,
    cpEnd: 2050,
    enemyName: 'Aqueduct Scout',
    enemyElement: 'Shadow',
    enemyArchetype: 'corsair',
    eliteName: 'Iron-Prow Enforcer',
    eliteElement: 'Ash',
    eliteArchetype: 'siege',
    minibossName: 'Gutter-Mire Captain',
    minibossElement: 'Blight',
    minibossArchetype: 'beast',
    bossName: 'Gutter-Mire Captain',
    bossElement: 'Blight',
    bossArchetype: 'beast',
    requiredHeroLevel: 5,
  },
  {
    actLabel: 'Prologue',
    chapterTitle: 'Prologue V',
    chapterNum: 5,
    name: 'Valenport Port',
    continentId: 'water',
    locationId: 'valenport',
    biome: 'ruins',
    element: 'Ash',
    chapterKind: 'city',
    levels: 5,
    cpStart: 2180,
    cpEnd: 2800,
    enemyName: 'Black-Sail Corsair',
    enemyElement: 'Shadow',
    enemyArchetype: 'corsair',
    eliteName: 'Iron-Prow Enforcer',
    eliteElement: 'Ash',
    eliteArchetype: 'siege',
    minibossName: 'Gutter-Mire Captain',
    minibossElement: 'Blight',
    minibossArchetype: 'beast',
    bossName: 'Siegebreaker Vorn',
    bossElement: 'Ash',
    bossArchetype: 'siege',
    bossTierOverride: 'boss',
    liberateOnClearId: 'valenport_prologue',
    requiredHeroLevel: 7,
  },

  // ==================== ACT 1 · PELAGOS (I-1 - I-13) ====================
  {
    actLabel: 'Act 1 · Pelagos',
    chapterTitle: 'Pelagos I-1',
    chapterNum: 1,
    name: 'Mistwatch',
    continentId: 'water',
    locationId: 'mistwatch',
    biome: 'woods',
    element: 'Shadow',
    chapterKind: 'settlement',
    levels: 3,
    cpStart: 3500,
    cpEnd: 4400,
    enemyName: 'Aqueduct Scout',
    enemyElement: 'Shadow',
    enemyArchetype: 'corsair',
    eliteName: 'Bazaar Shade-Cut',
    eliteElement: 'Shadow',
    eliteArchetype: 'corsair',
    minibossName: 'Razorfin Raider',
    minibossElement: 'Blight',
    minibossArchetype: 'beast',
    bossName: 'Razorfin Raider',
    bossElement: 'Blight',
    bossArchetype: 'beast',
    liberateOnClearId: 'mistwatch',
    requiredHeroLevel: 10,
  },
  {
    actLabel: 'Act 1 · Pelagos',
    chapterTitle: 'Pelagos I-2',
    chapterNum: 2,
    name: 'Shellcove',
    continentId: 'water',
    locationId: 'shellcove',
    biome: 'ruins',
    element: 'Blight',
    chapterKind: 'settlement',
    levels: 3,
    cpStart: 4800,
    cpEnd: 5900,
    enemyName: 'Reef Sea-Drake',
    enemyElement: 'Blight',
    enemyArchetype: 'beast',
    eliteName: 'Coral-Spine Lurker',
    eliteElement: 'Blight',
    eliteArchetype: 'beast',
    minibossName: 'Razorfin Raider',
    minibossElement: 'Blight',
    minibossArchetype: 'beast',
    bossName: 'Razorfin Raider',
    bossElement: 'Blight',
    bossArchetype: 'beast',
    liberateOnClearId: 'shellcove',
    requiredHeroLevel: 12,
  },
  {
    actLabel: 'Act 1 · Pelagos',
    chapterTitle: 'Pelagos I-3',
    chapterNum: 3,
    name: 'Tidehollow',
    continentId: 'water',
    locationId: 'tidehollow',
    biome: 'woods',
    element: 'Void',
    chapterKind: 'settlement',
    levels: 3,
    cpStart: 6300,
    cpEnd: 7600,
    enemyName: 'Fjord Hollow-Shade',
    enemyElement: 'Shadow',
    enemyArchetype: 'thrall',
    eliteName: 'Frostveil Spellblade',
    eliteElement: 'Void',
    eliteArchetype: 'rime',
    minibossName: 'Vaelor, Reef Occupier',
    minibossElement: 'Blight',
    minibossArchetype: 'corsair',
    bossName: 'Vaelor, Reef Occupier',
    bossElement: 'Blight',
    bossArchetype: 'corsair',
    liberateOnClearId: 'tidehollow',
    requiredHeroLevel: 14,
  },
  {
    actLabel: 'Act 1 · Pelagos',
    chapterTitle: 'Pelagos I-4',
    chapterNum: 4,
    name: 'Reef Trade City - Outskirts',
    continentId: 'water',
    locationId: 'reef_trade_city',
    biome: 'ruins',
    element: 'Blight',
    chapterKind: 'settlement',
    levels: 3,
    cpStart: 8100,
    cpEnd: 9700,
    enemyName: 'Reef Sea-Drake',
    enemyElement: 'Blight',
    enemyArchetype: 'beast',
    eliteName: 'Rotten Pikebearer',
    eliteElement: 'Blight',
    eliteArchetype: 'thrall',
    minibossName: 'Razorfin Raider',
    minibossElement: 'Blight',
    minibossArchetype: 'beast',
    bossName: 'Razorfin Raider',
    bossElement: 'Blight',
    bossArchetype: 'beast',
    requiredHeroLevel: 16,
  },
  {
    actLabel: 'Act 1 · Pelagos',
    chapterTitle: 'Pelagos I-5',
    chapterNum: 5,
    name: 'Reef Trade City - Cityscape',
    continentId: 'water',
    locationId: 'reef_trade_city',
    biome: 'ruins',
    element: 'Blight',
    chapterKind: 'city',
    levels: 5,
    cpStart: 10300,
    cpEnd: 12500,
    enemyName: 'Black-Sail Corsair',
    enemyElement: 'Shadow',
    enemyArchetype: 'corsair',
    eliteName: 'Coral-Spine Lurker',
    eliteElement: 'Blight',
    eliteArchetype: 'beast',
    minibossName: 'Razorfin Raider',
    minibossElement: 'Blight',
    minibossArchetype: 'beast',
    bossName: 'Vaelor, Reef Occupier',
    bossElement: 'Blight',
    bossArchetype: 'corsair',
    bossTierOverride: 'miniboss',
    liberateOnClearId: 'reef_trade_city',
    requiredHeroLevel: 18,
  },
  {
    actLabel: 'Act 1 · Pelagos',
    chapterTitle: 'Pelagos I-6',
    chapterNum: 6,
    name: 'Reedford',
    continentId: 'water',
    locationId: 'reedford',
    biome: 'meadow',
    element: 'Ash',
    chapterKind: 'settlement',
    levels: 3,
    cpStart: 13200,
    cpEnd: 15000,
    enemyName: 'Fordland Marauder',
    enemyElement: 'Shadow',
    enemyArchetype: 'siege',
    eliteName: 'Iron-Prow Enforcer',
    eliteElement: 'Ash',
    eliteArchetype: 'siege',
    minibossName: 'Bridgebreaker Orc',
    minibossElement: 'Ash',
    minibossArchetype: 'siege',
    bossName: 'Bridgebreaker Orc',
    bossElement: 'Ash',
    bossArchetype: 'siege',
    liberateOnClearId: 'reedford',
    requiredHeroLevel: 20,
  },
  {
    actLabel: 'Act 1 · Pelagos',
    chapterTitle: 'Pelagos I-7',
    chapterNum: 7,
    name: 'Frostveil Outpost',
    continentId: 'water',
    locationId: 'frostveil_outpost',
    biome: 'spire',
    element: 'Void',
    chapterKind: 'settlement',
    levels: 3,
    cpStart: 15800,
    cpEnd: 17800,
    enemyName: 'Frostveil Sentry',
    enemyElement: 'Void',
    enemyArchetype: 'rime',
    eliteName: 'Frostveil Spellblade',
    eliteElement: 'Void',
    eliteArchetype: 'rime',
    minibossName: 'Bridgebreaker Orc',
    minibossElement: 'Ash',
    minibossArchetype: 'siege',
    bossName: 'Bridgebreaker Orc',
    bossElement: 'Ash',
    bossArchetype: 'siege',
    liberateOnClearId: 'frostveil_outpost',
    requiredHeroLevel: 22,
  },
  {
    actLabel: 'Act 1 · Pelagos',
    chapterTitle: 'Pelagos I-8',
    chapterNum: 8,
    name: 'Lumenbrook',
    continentId: 'water',
    locationId: 'lumenbrook',
    biome: 'meadow',
    element: 'Shadow',
    chapterKind: 'settlement',
    levels: 3,
    cpStart: 18600,
    cpEnd: 20800,
    enemyName: 'Fjord Hollow-Shade',
    enemyElement: 'Shadow',
    enemyArchetype: 'thrall',
    eliteName: 'Coral-Spine Lurker',
    eliteElement: 'Blight',
    eliteArchetype: 'beast',
    minibossName: 'Bridgebreaker Orc',
    minibossElement: 'Ash',
    minibossArchetype: 'siege',
    bossName: 'Bridgebreaker Orc',
    bossElement: 'Ash',
    bossArchetype: 'siege',
    liberateOnClearId: 'lumenbrook',
    requiredHeroLevel: 24,
  },
  {
    actLabel: 'Act 1 · Pelagos',
    chapterTitle: 'Pelagos I-9',
    chapterNum: 9,
    name: 'Amberfin Pier',
    continentId: 'water',
    locationId: 'amberfin_pier',
    biome: 'ruins',
    element: 'Shadow',
    chapterKind: 'settlement',
    levels: 3,
    cpStart: 21600,
    cpEnd: 23800,
    enemyName: 'Black-Sail Corsair',
    enemyElement: 'Shadow',
    enemyArchetype: 'corsair',
    eliteName: 'Bazaar Shade-Cut',
    eliteElement: 'Shadow',
    eliteArchetype: 'corsair',
    minibossName: 'Bridgebreaker Orc',
    minibossElement: 'Ash',
    minibossArchetype: 'siege',
    bossName: 'Bridgebreaker Orc',
    bossElement: 'Ash',
    bossArchetype: 'siege',
    liberateOnClearId: 'amberfin_pier',
    requiredHeroLevel: 25,
  },
  {
    actLabel: 'Act 1 · Pelagos',
    chapterTitle: 'Pelagos I-10',
    chapterNum: 10,
    name: 'Saltwind Reach',
    continentId: 'water',
    locationId: 'saltwind_reach',
    biome: 'shrine',
    element: 'Ash',
    chapterKind: 'settlement',
    levels: 3,
    cpStart: 24600,
    cpEnd: 26800,
    enemyName: 'Cliffside Ash-Raider',
    enemyElement: 'Ash',
    enemyArchetype: 'corsair',
    eliteName: 'Brine-Flame Arbalist',
    eliteElement: 'Ash',
    eliteArchetype: 'siege',
    minibossName: 'Bridgebreaker Orc',
    minibossElement: 'Ash',
    minibossArchetype: 'siege',
    bossName: 'Bridgebreaker Orc',
    bossElement: 'Ash',
    bossArchetype: 'siege',
    liberateOnClearId: 'saltwind_reach',
    requiredHeroLevel: 27,
  },
  {
    actLabel: 'Act 1 · Pelagos',
    chapterTitle: 'Pelagos I-11',
    chapterNum: 11,
    name: 'Solstice Harbor - Pier',
    continentId: 'water',
    locationId: 'solstice_pier',
    biome: 'shrine',
    element: 'Ash',
    chapterKind: 'settlement',
    levels: 3,
    cpStart: 27400,
    cpEnd: 28800,
    enemyName: 'Pyre-Oath Marine',
    enemyElement: 'Ash',
    enemyArchetype: 'corsair',
    eliteName: 'Brine-Flame Arbalist',
    eliteElement: 'Ash',
    eliteArchetype: 'siege',
    minibossName: 'Bridgebreaker Orc',
    minibossElement: 'Ash',
    minibossArchetype: 'siege',
    bossName: 'Bridgebreaker Orc',
    bossElement: 'Ash',
    bossArchetype: 'siege',
    requiredHeroLevel: 28,
  },
  {
    actLabel: 'Act 1 · Pelagos',
    chapterTitle: 'Pelagos I-12',
    chapterNum: 12,
    name: 'Solstice Harbor - Suburbs',
    continentId: 'water',
    locationId: 'solstice_suburbs',
    biome: 'shrine',
    element: 'Ash',
    chapterKind: 'settlement',
    levels: 3,
    cpStart: 29200,
    cpEnd: 30400,
    enemyName: 'Fordland Marauder',
    enemyElement: 'Shadow',
    enemyArchetype: 'siege',
    eliteName: 'Arsenal War-Smith',
    eliteElement: 'Ash',
    eliteArchetype: 'siege',
    minibossName: 'Bridgebreaker Orc',
    minibossElement: 'Ash',
    minibossArchetype: 'siege',
    bossName: 'Bridgebreaker Orc',
    bossElement: 'Ash',
    bossArchetype: 'siege',
    requiredHeroLevel: 29,
  },
  {
    actLabel: 'Act 1 · Pelagos',
    chapterTitle: 'Pelagos I-13',
    chapterNum: 13,
    name: 'Solstice Harbor - City Hall',
    continentId: 'water',
    locationId: 'solstice_city_hall',
    biome: 'shrine',
    element: 'Ash',
    chapterKind: 'city',
    levels: 5,
    cpStart: 30800,
    cpEnd: 32000,
    enemyName: 'Cinder-Guard Halberdier',
    enemyElement: 'Ash',
    enemyArchetype: 'siege',
    eliteName: 'Arsenal War-Smith',
    eliteElement: 'Ash',
    eliteArchetype: 'siege',
    minibossName: 'Bridgebreaker Orc',
    minibossElement: 'Ash',
    minibossArchetype: 'siege',
    bossName: 'Pyra, Cinder Warlord',
    bossElement: 'Ash',
    bossArchetype: 'general',
    bossTierOverride: 'boss',
    isGeneralBoss: true,
    liberateOnClearId: 'solstice_harbor',
    requiredHeroLevel: 30,
  },
];

export const STORY_TOWN_GATES: Record<string, { chapterTitle: string; stageId: number }> = {
  valenport: { chapterTitle: 'Prologue V', stageId: 13 },
  mistwatch: { chapterTitle: 'Pelagos I-1', stageId: 18 },
  shellcove: { chapterTitle: 'Pelagos I-2', stageId: 21 },
  tidehollow: { chapterTitle: 'Pelagos I-3', stageId: 24 },
  reef_trade_city: { chapterTitle: 'Pelagos I-5', stageId: 30 },
  reedford: { chapterTitle: 'Pelagos I-6', stageId: 35 },
  frostveil_outpost: { chapterTitle: 'Pelagos I-7', stageId: 38 },
  lumenbrook: { chapterTitle: 'Pelagos I-8', stageId: 41 },
  amberfin_pier: { chapterTitle: 'Pelagos I-9', stageId: 44 },
  saltwind_reach: { chapterTitle: 'Pelagos I-10', stageId: 47 },
  solstice_harbor: { chapterTitle: 'Pelagos I-13', stageId: 56 },
};

export function getTownStoryGate(
  settlementId: string
): { chapterTitle: string; stageId: number } | null {
  return STORY_TOWN_GATES[settlementId] ?? null;
}

let nextStageAutoId = 1;

export const STAGES: StageDef[] = CHAPTER_BLUEPRINTS.flatMap((ch) => {
  return Array.from({ length: ch.levels }, (_, idx) => {
    const id = nextStageAutoId++;
    const levelInChapter = idx + 1;
    const isFinalLevel = levelInChapter === ch.levels;
    const t = ch.levels > 1 ? idx / (ch.levels - 1) : 1;
    const cp = Math.round(ch.cpStart + (ch.cpEnd - ch.cpStart) * t);
    const wavePreset: StageDef['wavePreset'] = !isFinalLevel
      ? 'standard'
      : ch.chapterKind === 'city'
      ? 'city_end'
      : 'settlement_end';
    const isCityBoss = wavePreset === 'city_end';

    // Early Prologue (Stages 1-6) stays accessible; Stage 7+ ramps smoothly up to Pelagos I-13 (32k CP)
    const p = id <= 6 ? 0 : (id - 6) / 54;
    const enemyHp =
      id <= 6
        ? Math.max(70, Math.round(cp * 0.34))
        : Math.max(150, Math.round(cp * (0.39 + p * 0.2)));
    const enemyAtk =
      id <= 6
        ? Math.max(10, Math.round(cp * 0.042))
        : Math.max(20, Math.round(cp * (0.049 + p * 0.022)));

    return {
      id,
      code: `${ch.chapterNum}-${levelInChapter}`,
      name: ch.name,
      actLabel: ch.actLabel,
      chapterTitle: ch.chapterTitle,
      levelInChapter,
      chapterTotalLevels: ch.levels,
      chapterKind: ch.chapterKind,
      wavePreset,
      liberateOnClearId: isFinalLevel ? ch.liberateOnClearId : undefined,
      continentId: ch.continentId,
      locationId: ch.locationId,
      biome: ch.biome,
      element: ch.element,
      recommendedCp: cp,
      enemyName: ch.enemyName,
      enemyElement: ch.enemyElement,
      enemyArchetype: ch.enemyArchetype,
      eliteName: ch.eliteName,
      eliteElement: ch.eliteElement,
      eliteArchetype: ch.eliteArchetype,
      minibossName: ch.minibossName,
      minibossElement: ch.minibossElement,
      minibossArchetype: ch.minibossArchetype,
      bossName: isCityBoss ? ch.bossName : ch.minibossName,
      bossElement: isCityBoss ? ch.bossElement : ch.minibossElement,
      bossTier: isCityBoss ? (ch.bossTierOverride ?? 'boss') : 'miniboss',
      bossArchetype: isCityBoss ? ch.bossArchetype : ch.minibossArchetype,
      isGeneralBoss: isCityBoss && Boolean(ch.isGeneralBoss),
      enemyHp,
      enemyAtk,
      goldReward: Math.max(12, Math.round(cp * 0.022)),
      expReward: Math.max(22, Math.round(cp * 0.036)),
      shardReward: isCityBoss ? (id >= 56 ? 11 : 7) : isFinalLevel ? 4 : 2,
      requiredHeroLevel: ch.requiredHeroLevel ?? 1,
    };
  });
});

export const FROSTCROWN_TRIAL_STAGE: StageDef = {
  id: 98,
  code: 'SPIRE',
  name: 'Frostcrown Spire',
  actLabel: 'Normal',
  chapterTitle: 'Frostcrown Spire · Normal',
  continentId: 'water',
  locationId: 'frostcrown_spire',
  biome: 'spire',
  element: 'Void',
  recommendedCp: 5000,
  liberateOnClearId: 'frostcrown_spire',
  dungeonDifficulty: 'normal',
  legendaryDropChance: 0.25,
  enemyName: 'Rime-Bound Sentinel',
  enemyElement: 'Void',
  enemyArchetype: 'rime',
  eliteName: 'Frostveil Spellblade',
  eliteElement: 'Void',
  eliteArchetype: 'rime',
  minibossName: 'Rime-Shade Brute',
  minibossElement: 'Void',
  minibossArchetype: 'rime',
  bossName: 'Valkor, Void-Warden',
  bossElement: 'Void',
  bossTier: 'boss',
  bossArchetype: 'general',
  isGeneralBoss: true,
  enemyHp: 2100,
  enemyAtk: 240,
  goldReward: 210,
  expReward: 780,
  shardReward: 12,
  woodReward: 0,
  stoneReward: 10,
};

export const FROSTCROWN_HARD_STAGE: StageDef = {
  id: 97,
  code: 'SPIRE+',
  name: 'Frostcrown Spire',
  actLabel: 'Hard',
  chapterTitle: 'Frostcrown Spire · Hard',
  continentId: 'water',
  locationId: 'frostcrown_spire',
  biome: 'spire',
  element: 'Chaos',
  recommendedCp: 15000,
  liberateOnClearId: 'frostcrown_spire',
  dungeonDifficulty: 'hard',
  legendaryDropChance: 0.6,
  enemyName: 'Abyssal Rime-Sentinel',
  enemyElement: 'Void',
  enemyArchetype: 'rime',
  eliteName: 'Void-Tethered Spellblade',
  eliteElement: 'Chaos',
  eliteArchetype: 'rime',
  minibossName: 'Frost-Eclipse Juggernaut',
  minibossElement: 'Chaos',
  minibossArchetype: 'siege',
  bossName: 'Valkor, Abyssal Void-Warden',
  bossElement: 'Chaos',
  bossTier: 'boss',
  bossArchetype: 'general',
  enemyTier: 'boss',
  isGeneralBoss: true,
  enemyHp: 6800,
  enemyAtk: 780,
  goldReward: 420,
  expReward: 1550,
  shardReward: 20,
  woodReward: 0,
  stoneReward: 16,
};

export const WOOD_DUNGEON_STAGES: StageDef[] = [
  {
    id: 91,
    code: 'WOOD-I',
    name: 'Timberwatch Grove',
    actLabel: 'Wood Realm · Pelagos',
    chapterTitle: 'Timberwatch Grove',
    continentId: 'water',
    locationId: 'valenport',
    biome: 'woods',
    element: 'Blight',
    recommendedCp: 1200,
    wavePreset: 'city_end',
    enemyName: 'Blight-Bark Stalker',
    enemyElement: 'Blight',
    enemyArchetype: 'beast',
    eliteName: 'Moss-Golem Guard',
    eliteElement: 'Blight',
    eliteArchetype: 'siege',
    minibossName: 'Hollow-Oak Brute',
    minibossElement: 'Blight',
    minibossArchetype: 'siege',
    bossName: 'Gnarled Warden',
    bossElement: 'Blight',
    bossTier: 'boss',
    bossArchetype: 'siege',
    enemyHp: 460,
    enemyAtk: 56,
    goldReward: 65,
    expReward: 120,
    shardReward: 4,
    woodReward: 9,
    stoneReward: 0,
  },
  {
    id: 94,
    code: 'WOOD-II',
    name: 'Whispering Lumberyard',
    actLabel: 'Wood Realm · Pelagos',
    chapterTitle: 'Whispering Lumberyard',
    continentId: 'water',
    locationId: 'shellcove',
    biome: 'woods',
    element: 'Blight',
    recommendedCp: 6500,
    wavePreset: 'city_end',
    enemyName: 'Sap-Wraith Stalker',
    enemyElement: 'Blight',
    enemyArchetype: 'corsair',
    eliteName: 'Ironwood Chopper',
    eliteElement: 'Blight',
    eliteArchetype: 'siege',
    minibossName: 'Rootbound Goliath',
    minibossElement: 'Blight',
    minibossArchetype: 'beast',
    bossName: 'Sylvan Saw-Captain',
    bossElement: 'Blight',
    bossTier: 'boss',
    bossArchetype: 'general',
    enemyHp: 2650,
    enemyAtk: 330,
    goldReward: 150,
    expReward: 420,
    shardReward: 6,
    woodReward: 18,
    stoneReward: 0,
  },
  {
    id: 95,
    code: 'WOOD-III',
    name: 'Elder-Bough Sanctuary',
    actLabel: 'Wood Realm · Pelagos',
    chapterTitle: 'Elder-Bough Sanctuary',
    continentId: 'water',
    locationId: 'lumenbrook',
    biome: 'woods',
    element: 'Shadow',
    recommendedCp: 16000,
    wavePreset: 'city_end',
    enemyName: 'Gloom-Cedar Creeper',
    enemyElement: 'Shadow',
    enemyArchetype: 'beast',
    eliteName: 'Thorn-Heart Sentinel',
    eliteElement: 'Blight',
    eliteArchetype: 'siege',
    minibossName: 'Blight-Canopy Titan',
    minibossElement: 'Blight',
    minibossArchetype: 'siege',
    bossName: 'Oakhallow Sovereign',
    bossElement: 'Shadow',
    bossTier: 'boss',
    bossArchetype: 'general',
    enemyHp: 7200,
    enemyAtk: 880,
    goldReward: 275,
    expReward: 950,
    shardReward: 10,
    woodReward: 28,
    stoneReward: 0,
  },
];

export const STONE_DUNGEON_STAGES: StageDef[] = [
  {
    id: 92,
    code: 'STONE-I',
    name: 'Driftwood Stoneworks',
    actLabel: 'Stone Realm · Pelagos',
    chapterTitle: 'Driftwood Stoneworks',
    continentId: 'water',
    locationId: 'mistwatch',
    biome: 'ruins',
    element: 'Shadow',
    recommendedCp: 1800,
    wavePreset: 'city_end',
    enemyName: 'Drowned Quarryman',
    enemyElement: 'Shadow',
    enemyArchetype: 'rime',
    eliteName: 'Silt-Stone Sentinel',
    eliteElement: 'Shadow',
    eliteArchetype: 'corsair',
    minibossName: 'Brine-Vault Colossus',
    minibossElement: 'Shadow',
    minibossArchetype: 'siege',
    bossName: 'Vespera of the Locks',
    bossElement: 'Shadow',
    bossTier: 'boss',
    bossArchetype: 'general',
    enemyHp: 700,
    enemyAtk: 86,
    goldReward: 85,
    expReward: 170,
    shardReward: 5,
    woodReward: 0,
    stoneReward: 9,
  },
  {
    id: 93,
    code: 'STONE-II',
    name: 'Basalt Tide-Quarry',
    actLabel: 'Stone Realm · Pelagos',
    chapterTitle: 'Basalt Tide-Quarry',
    continentId: 'water',
    locationId: 'reedford',
    biome: 'shrine',
    element: 'Ash',
    recommendedCp: 8500,
    wavePreset: 'city_end',
    enemyName: 'Basalt Cinder-Mite',
    enemyElement: 'Ash',
    enemyArchetype: 'beast',
    eliteName: 'Quarry Forge-Raider',
    eliteElement: 'Ash',
    eliteArchetype: 'corsair',
    minibossName: 'Granite-Jaw Drake',
    minibossElement: 'Ash',
    minibossArchetype: 'beast',
    bossName: 'Cinder-Kiln Overseer',
    bossElement: 'Ash',
    bossTier: 'boss',
    bossArchetype: 'general',
    enemyHp: 3600,
    enemyAtk: 440,
    goldReward: 185,
    expReward: 560,
    shardReward: 8,
    woodReward: 0,
    stoneReward: 18,
  },
  {
    id: 96,
    code: 'STONE-III',
    name: 'Granite Vault-Depths',
    actLabel: 'Stone Realm · Pelagos',
    chapterTitle: 'Granite Vault-Depths',
    continentId: 'water',
    locationId: 'saltwind_reach',
    biome: 'spire',
    element: 'Ash',
    recommendedCp: 19000,
    wavePreset: 'city_end',
    enemyName: 'Obsidian Mason',
    enemyElement: 'Ash',
    enemyArchetype: 'cenotaph',
    eliteName: 'Iron-Chisel Brute',
    eliteElement: 'Ash',
    eliteArchetype: 'siege',
    minibossName: 'Monolith Breaker',
    minibossElement: 'Void',
    minibossArchetype: 'siege',
    bossName: 'Magma-Vein Warden',
    bossElement: 'Ash',
    bossTier: 'boss',
    bossArchetype: 'general',
    enemyHp: 8800,
    enemyAtk: 1060,
    goldReward: 310,
    expReward: 1120,
    shardReward: 12,
    woodReward: 0,
    stoneReward: 28,
  },
];

export const DUNGEON_STAGES: StageDef[] = [
  ...WOOD_DUNGEON_STAGES,
  ...STONE_DUNGEON_STAGES,
  FROSTCROWN_TRIAL_STAGE,
  FROSTCROWN_HARD_STAGE,
];

export const CHAPTER_TRIAL_STAGES: StageDef[] = [
  ...STAGES.filter((st) => st.wavePreset !== 'standard'),
  FROSTCROWN_TRIAL_STAGE,
  FROSTCROWN_HARD_STAGE,
];

const PELAGOS_MONSTER_TRIAL_NAMES = [
  'Siegebreaker Vorn',
  'Razorfin Raider',
  'Vaelor, Reef Occupier',
  'Bridgebreaker Orc',
  'Pyra, Cinder Warlord',
];

const PELAGOS_TRIAL_STAGE_IDS = [17, 23, 34, 43, 60];

export const PELAGOS_BOSS_TRIAL_NAMES = PELAGOS_MONSTER_TRIAL_NAMES;

export const PELAGOS_BOSS_TRIAL_STAGES: StageDef[] = PELAGOS_TRIAL_STAGE_IDS
  .map((id) => STAGES.find((st) => st.id === id))
  .filter((st): st is StageDef => Boolean(st));


export const ENEMY_SKILLS_BY_ELEMENT: Record<string, EnemySkillDef[]> = {
  Blight: [
    {
      id: 'en_blight_lash',
      name: 'Kelp Whip',
      element: 'Blight',
      atkMult: 1.05,
      description: 'Lashes the hero with mire-soaked tendrils.',
    },
    {
      id: 'en_blight_barrage',
      name: 'Barnacle Volley',
      element: 'Blight',
      atkMult: 1.15,
      hits: 2,
      description: 'Fires twin jagged shell shards at the target.',
    },
    {
      id: 'en_blight_spit',
      name: 'Mire Spittle',
      element: 'Blight',
      atkMult: 1.05,
      description: 'Coats the hero in corrosive bog venom.',
      applyDebuff: {
        id: 'poison',
        name: 'Poison',
        turns: 3,
        value: 5,
        color: '#84CC16',
        desc: '5% max HP damage per turn',
      },
    },
    {
      id: 'en_blight_crush',
      name: 'Abyssal Crush',
      element: 'Blight',
      atkMult: 1.25,
      isHeavy: true,
      description: 'Smashes downward to fracture armor plating.',
      applyDebuff: {
        id: 'armor_break',
        name: 'Armor Break',
        turns: 2,
        value: 25,
        color: '#F59E0B',
        desc: '-25% DEF',
      },
    },
    {
      id: 'en_blight_shell',
      name: 'Tide-Carapace',
      element: 'Blight',
      atkMult: 0.9,
      description: 'Hardens barnacle scales to blunt incoming blows.',
      selfBuff: {
        id: 'aegis',
        name: 'Aegis',
        turns: 2,
        value: 25,
        color: '#38BDF8',
        desc: '-25% damage taken',
      },
    },
    {
      id: 'en_blight_briar',
      name: 'Reef Briar Guard',
      element: 'Blight',
      atkMult: 1.0,
      description: 'Sprouts razor spines while surging with swamp fury.',
      selfBuff: {
        id: 'thorns',
        name: 'Thorns',
        turns: 2,
        value: 10,
        color: '#FB7185',
        desc: 'Reflects chip damage',
      },
      applyDebuff: {
        id: 'weaken',
        name: 'Weaken',
        turns: 2,
        value: 18,
        color: '#84CC16',
        desc: '-18% Hero ATK',
      },
    },
  ],
  Shadow: [
    {
      id: 'en_shadow_cut',
      name: 'Eclipse Slash',
      element: 'Shadow',
      atkMult: 1.12,
      hits: 2,
      description: 'Carves twin shadow arcs across the hero.',
    },
    {
      id: 'en_shadow_dart',
      name: 'Dusk Bolt',
      element: 'Shadow',
      atkMult: 1.04,
      description: 'Launches a swift lance of condensed gloom.',
    },
    {
      id: 'en_shadow_mark',
      name: 'Nightfall Mark',
      element: 'Shadow',
      atkMult: 1.0,
      description: 'Etches a shadow sigil that amplifies incoming wounds.',
      applyDebuff: {
        id: 'marked',
        name: 'Marked',
        turns: 2,
        value: 20,
        color: '#A855F7',
        desc: '+20% damage taken',
      },
    },
    {
      id: 'en_shadow_veil',
      name: 'Umbral Surge',
      element: 'Shadow',
      atkMult: 0.95,
      description: 'Channels darkness to heighten strike ferocity.',
      selfBuff: {
        id: 'frenzy',
        name: 'Frenzy',
        turns: 2,
        value: 22,
        color: '#F43F5E',
        desc: '+22% ATK',
      },
    },
    {
      id: 'en_shadow_drain',
      name: 'Gloom Siphon',
      element: 'Shadow',
      atkMult: 1.22,
      isHeavy: true,
      description: 'Drains resolve while shrouding the caster.',
      selfBuff: {
        id: 'aegis',
        name: 'Umbral Ward',
        turns: 2,
        value: 20,
        color: '#818CF8',
        desc: '-20% damage taken',
      },
      applyDebuff: {
        id: 'weaken',
        name: 'Weaken',
        turns: 2,
        value: 20,
        color: '#6366F1',
        desc: '-20% Hero ATK',
      },
    },
  ],
  Ash: [
    {
      id: 'en_ash_flurry',
      name: 'Ember Cleave',
      element: 'Ash',
      atkMult: 1.18,
      hits: 2,
      description: 'Delivers a scorching two-hit weapon sweep.',
    },
    {
      id: 'en_ash_spark',
      name: 'Cinder Toss',
      element: 'Ash',
      atkMult: 1.04,
      description: 'Hurls blazing furnace embers at the hero.',
    },
    {
      id: 'en_ash_brand',
      name: 'Cinderbrand',
      element: 'Ash',
      atkMult: 1.1,
      description: 'Sears flesh with lingering ash-fire.',
      applyDebuff: {
        id: 'burn',
        name: 'Burn',
        turns: 3,
        value: 6,
        color: '#F97316',
        desc: '6% max HP burn per turn',
      },
    },
    {
      id: 'en_ash_mortar',
      name: 'Slag Mortar',
      element: 'Ash',
      atkMult: 1.28,
      isHeavy: true,
      description: 'Crushes shields with molten iron force.',
      applyDebuff: {
        id: 'armor_break',
        name: 'Armor Break',
        turns: 2,
        value: 25,
        color: '#F59E0B',
        desc: '-25% DEF',
      },
    },
    {
      id: 'en_ash_spikes',
      name: 'Cinderplate',
      element: 'Ash',
      atkMult: 0.95,
      description: 'Envelops armor in red-hot retaliatory shards.',
      selfBuff: {
        id: 'thorns',
        name: 'Thorns',
        turns: 2,
        value: 12,
        color: '#FB7185',
        desc: 'Reflects chip damage',
      },
    },
    {
      id: 'en_ash_war_cry',
      name: 'Furnace Warcry',
      element: 'Ash',
      atkMult: 1.14,
      description: 'Stokes battle fury while scorching nearby foes.',
      selfBuff: {
        id: 'frenzy',
        name: 'Frenzy',
        turns: 2,
        value: 22,
        color: '#EF4444',
        desc: '+22% ATK',
      },
      applyDebuff: {
        id: 'burn',
        name: 'Burn',
        turns: 2,
        value: 5,
        color: '#F97316',
        desc: '5% max HP burn per turn',
      },
    },
  ],
  Void: [
    {
      id: 'en_void_lance',
      name: 'Rime-Void Lance',
      element: 'Void',
      atkMult: 1.16,
      hits: 2,
      description: 'Pierces defenses with twin frost-void spears.',
    },
    {
      id: 'en_void_shard',
      name: 'Null Frost',
      element: 'Void',
      atkMult: 1.05,
      description: 'Fires a biting shard of abyssal rime.',
    },
    {
      id: 'en_void_lock',
      name: 'Null Stasis',
      element: 'Void',
      atkMult: 1.0,
      description: 'Chills radiance, slowing Light Charge buildup.',
      applyDebuff: {
        id: 'light_lock',
        name: 'Slowed',
        turns: 2,
        value: 40,
        color: '#818CF8',
        desc: '-40% Light Charge gain',
      },
    },
    {
      id: 'en_void_regen',
      name: 'Glacial Bastion',
      element: 'Void',
      atkMult: 0.92,
      description: 'Knit frost crystals restore vitality each turn.',
      selfBuff: {
        id: 'regen',
        name: 'Regen',
        turns: 3,
        value: 5,
        color: '#34D399',
        desc: 'Restores 5% HP/turn',
      },
    },
    {
      id: 'en_void_collapse',
      name: 'Frostcrown Rupture',
      element: 'Void',
      atkMult: 1.32,
      isHeavy: true,
      description: 'Detonates abyssal ice while fortifying armor.',
      selfBuff: {
        id: 'aegis',
        name: 'Rime Aegis',
        turns: 2,
        value: 25,
        color: '#38BDF8',
        desc: '-25% damage taken',
      },
      applyDebuff: {
        id: 'marked',
        name: 'Marked',
        turns: 2,
        value: 25,
        color: '#C084FC',
        desc: '+25% damage taken',
      },
    },
  ],
  Water: [
    {
      id: 'en_water_lash',
      name: 'Riptide Lash',
      element: 'Water',
      atkMult: 1.1,
      hits: 2,
      description: 'Whips twin high-pressure sea currents.',
    },
    {
      id: 'en_water_dirge',
      name: 'Abyssal Dirge',
      element: 'Water',
      atkMult: 1.15,
      description: 'Saps strength with a haunting siren resonance.',
      applyDebuff: {
        id: 'weaken',
        name: 'Weaken',
        turns: 2,
        value: 20,
        color: '#38BDF8',
        desc: '-20% Hero ATK',
      },
    },
    {
      id: 'en_water_surge',
      name: 'Tidal Undertow',
      element: 'Water',
      atkMult: 1.28,
      isHeavy: true,
      description: 'Drags the hero beneath heavy swells.',
      applyDebuff: {
        id: 'light_lock',
        name: 'Undertow',
        turns: 2,
        value: 35,
        color: '#0EA5E9',
        desc: '-35% Light Charge gain',
      },
    },
    {
      id: 'en_water_ward',
      name: 'Siren Tide-Veil',
      element: 'Water',
      atkMult: 0.95,
      description: 'Surrounds the caster in restorative seawater.',
      selfBuff: {
        id: 'regen',
        name: 'Tide Mend',
        turns: 3,
        value: 5,
        color: '#38BDF8',
        desc: 'Restores 5% HP/turn',
      },
    },
    {
      id: 'en_water_maelstrom',
      name: 'Sovereign Maelstrom',
      element: 'Water',
      atkMult: 1.3,
      isHeavy: true,
      description: 'Conjures a crushing whirlpool and abyssal guard.',
      selfBuff: {
        id: 'aegis',
        name: 'Abyssal Veil',
        turns: 2,
        value: 25,
        color: '#0284C7',
        desc: '-25% damage taken',
      },
      applyDebuff: {
        id: 'armor_break',
        name: 'Brine Crush',
        turns: 2,
        value: 25,
        color: '#F59E0B',
        desc: '-25% DEF',
      },
    },
  ],
  Chaos: [
    {
      id: 'en_chaos_slash',
      name: 'Rift Cleave',
      element: 'Chaos',
      atkMult: 1.15,
      hits: 2,
      description: 'Strikes cleanly along a fracturing void seam.',
    },
    {
      id: 'en_chaos_rift',
      name: 'Eclipse Fracture',
      element: 'Chaos',
      atkMult: 1.25,
      hits: 2,
      description: 'Tears reality to expose weak points.',
      applyDebuff: {
        id: 'marked',
        name: 'Rift Scar',
        turns: 2,
        value: 25,
        color: '#E879F9',
        desc: '+25% damage taken',
      },
    },
    {
      id: 'en_chaos_tether',
      name: 'Chaos Marionette',
      element: 'Chaos',
      atkMult: 1.08,
      description: 'Empowers strike power with erratic rift energy.',
      selfBuff: {
        id: 'frenzy',
        name: 'Chaos Surge',
        turns: 3,
        value: 25,
        color: '#EC4899',
        desc: '+25% ATK',
      },
    },
    {
      id: 'en_chaos_decree',
      name: 'God-Seed Collapse',
      element: 'Chaos',
      atkMult: 1.38,
      isHeavy: true,
      description: 'Shatters guard while raising an eclipse ward.',
      selfBuff: {
        id: 'aegis',
        name: 'Eclipse Aegis',
        turns: 2,
        value: 25,
        color: '#A855F7',
        desc: '-25% damage taken',
      },
      applyDebuff: {
        id: 'armor_break',
        name: 'Shattered Guard',
        turns: 2,
        value: 30,
        color: '#F43F5E',
        desc: '-30% DEF',
      },
    },
  ],
  Earth: [
    {
      id: 'en_earth_slam',
      name: 'Tectonic Slam',
      element: 'Earth',
      atkMult: 1.1,
      description: 'Crushes the hero beneath a falling stone slab.',
    },
    {
      id: 'en_earth_shards',
      name: 'Basalt Barrage',
      element: 'Earth',
      atkMult: 1.16,
      hits: 2,
      description: 'Hurls twin jagged shards of fractured basalt.',
    },
    {
      id: 'en_earth_sunder',
      name: 'Seismic Sundering',
      element: 'Earth',
      atkMult: 1.28,
      isHeavy: true,
      description: 'Splits the earth beneath the hero to fracture armor.',
      applyDebuff: {
        id: 'armor_break',
        name: 'Armor Break',
        turns: 2,
        value: 25,
        color: '#F59E0B',
        desc: '-25% DEF',
      },
    },
    {
      id: 'en_earth_aegis',
      name: 'Monolith Bastion',
      element: 'Earth',
      atkMult: 0.94,
      description: 'Raises interlocking stone plates to blunt incoming blows.',
      selfBuff: {
        id: 'aegis',
        name: 'Stone Aegis',
        turns: 2,
        value: 25,
        color: '#D97706',
        desc: '-25% damage taken',
      },
    },
    {
      id: 'en_earth_thorns',
      name: 'Bedrock Spikes',
      element: 'Earth',
      atkMult: 1.02,
      description: 'Erupts razor quartz spines while staggering the target.',
      selfBuff: {
        id: 'thorns',
        name: 'Thorns',
        turns: 2,
        value: 12,
        color: '#FB7185',
        desc: 'Reflects chip damage',
      },
      applyDebuff: {
        id: 'weaken',
        name: 'Weaken',
        turns: 2,
        value: 18,
        color: '#D97706',
        desc: '-18% Hero ATK',
      },
    },
    {
      id: 'en_earth_quake',
      name: 'Faultline Shockwave',
      element: 'Earth',
      atkMult: 1.22,
      isHeavy: true,
      description: 'Channels subterranean tremors to surge fury and crack shields.',
      selfBuff: {
        id: 'frenzy',
        name: 'Tectonic Surge',
        turns: 2,
        value: 20,
        color: '#F59E0B',
        desc: '+20% ATK',
      },
      applyDebuff: {
        id: 'armor_break',
        name: 'Armor Break',
        turns: 2,
        value: 25,
        color: '#F59E0B',
        desc: '-25% DEF',
      },
    },
  ],
};

function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

export function getEnemyArchetypeLabel(archetype: EnemyArchetype): string {
  switch (archetype) {
    case 'thrall':
      return 'Blight Thrall';
    case 'corsair':
      return 'Raider / Corsair';
    case 'siege':
      return 'Armored Siege Brute';
    case 'beast':
      return 'Abyssal Beast';
    case 'rime':
      return 'Rime Sentinel';
    case 'general':
      return 'Darkness Commander';
    case 'harbinger':
      return 'Realm Harbinger';
    case 'overlord':
      return 'Chaos Overlord';
    case 'acolyte':
      return 'Choir Acolyte';
    case 'cenotaph':
      return 'Armored Cenotaph';
    case 'cantor':
      return 'Eclipse Cantor';
    case 'pontiff':
      return 'Cathedral Pontiff';
    case 'golem':
      return 'Stone Monolith';
    case 'geomancer':
      return 'Tectonic Caster';
    case 'sentinel':
      return 'Bastion Enforcer';
    default:
      return 'Hostile';
  }
}

function getUniqueMechanicForBoss(params: {
  name: string;
  tier: EnemyTier;
  archetype: EnemyArchetype;
  element: SkillElement | 'Chaos';
  locationId?: string;
  isGeneralBoss?: boolean;
}): EnemyUniqueMechanic | undefined {
  const { name, tier, archetype, element, locationId, isGeneralBoss } = params;
  if (tier !== 'boss' && tier !== 'continent_boss' && tier !== 'overlord') {
    return undefined;
  }
  if (tier === 'overlord') {
    return {
      id: 'chaos_singularity',
      name: 'Chaos Singularity',
      color: '#E879F9',
      description:
        'At 55% HP, weaves a Chaos Tether (+20% ATK & -28% DMG taken) and surges every 2nd turn until shattered by Light or Elemental Weakness.',
    };
  }
  if (locationId === 'split_mesa_crag' || name.toLowerCase().includes('bramok')) {
    return {
      id: 'split_mesa_cataclysm',
      name: 'Split-Mesa Cataclysm',
      color: '#F59E0B',
      description:
        'Every 2nd enemy turn, raises Split-Mesa Bastion (-22% DMG taken) and cracks Hero DEF (-25%), surging ATK below 55% HP.',
    };
  }
  if (tier === 'continent_boss' || locationId === 'pelagos_sanctuary') {
    return {
      id: 'tidal_undertow',
      name: 'Tidal Undertow',
      color: '#38BDF8',
      description:
        'Every 2nd enemy turn, crashes a deep-sea wave that drains 12% Light Charge and restores 4% HP when below 60% HP.',
    };
  }
  if (locationId === 'ironroot_bastion' || (element === 'Earth' && tier === 'boss')) {
    return {
      id: 'tectonic_bulwark',
      name: 'Tectonic Bulwark',
      color: '#D97706',
      description:
        'Every 2nd turn while Armor holds, interlocks Bastion Stone Aegis (-22% DMG taken) and Thorns.',
    };
  }
  if (locationId === 'cragspire_city') {
    return {
      id: 'void_fault',
      name: 'Ironvein Fault',
      color: '#A855F7',
      description:
        'Every 2nd turn below 65% HP, fractures 10% Light Charge and Marks the hero (+20% DMG taken).',
    };
  }
  if (locationId === 'sunforge_citadel') {
    return {
      id: 'solar_crucible',
      name: 'Solar Crucible',
      color: '#F97316',
      description:
        'Every 2nd turn, stokes Furnace Frenzy (+20% ATK) and sears the hero with molten Burn.',
    };
  }
  if (locationId === 'canyon_ward') {
    return {
      id: 'canyon_ambush',
      name: 'Strait-Breaker Ambush',
      color: '#818CF8',
      description:
        'Every 3rd turn unless Guarding, Marks the hero (+20% DMG taken) and empowers Shadow cleaves.',
    };
  }
  if (locationId === 'frostcrown_spire' || element === 'Void') {
    return {
      id: 'permafrost_ward',
      name: 'Permafrost Ward',
      color: '#818CF8',
      description:
        'Reforges a Frost-Void Aegis below 55% HP and chills Light Charge gain on heavy strikes.',
    };
  }
  if (locationId === 'glass_tide_cathedral' || archetype === 'pontiff') {
    return {
      id: 'liturgical_choir',
      name: 'Liturgical Choir',
      color: '#C084FC',
      description:
        'Chants an Abyssal Hymn every 2nd turn, restoring 3% Max HP and bolstering defense unless armor is shattered.',
    };
  }
  if (locationId === 'megacamp_redhand' || archetype === 'siege') {
    return {
      id: 'warlord_bastion',
      name: 'Warlord Counter-Stance',
      color: '#F97316',
      description:
        'Every 2nd turn, raises iron spikes (Thorns) and builds +15% Frenzy ATK while Armor holds.',
    };
  }
  if (isGeneralBoss || archetype === 'general' || name.toLowerCase().includes('kael')) {
    return {
      id: 'abyssal_eclipse',
      name: 'Abyssal Eclipse',
      color: '#F43F5E',
      description:
        'Marks the hero every 3rd turn (+20% DMG taken) and empowers its blade whenever a self-buff is active.',
    };
  }
  return {
    id: 'commanders_banner',
    name: "Commander's Banner",
    color: '#FBBF24',
    description:
      'Rallies every 2nd turn with an Aegis guard and empowers heavy strikes below 50% HP.',
  };
}

export function buildEnemyKitProfile(params: {
  name: string;
  tier: EnemyTier;
  archetype: EnemyArchetype;
  element: SkillElement | 'Chaos';
  stageId: number;
  isGeneralBoss?: boolean;
  locationId?: string;
  biome?: StageDef['biome'];
}): EnemyKitProfile {
  const { name, tier, archetype, element, stageId, isGeneralBoss, locationId } = params;
  const seed = hashSeed(`${name}|${tier}|${archetype}|${element}|${stageId}`);
  const pool = ENEMY_SKILLS_BY_ELEMENT[element] ?? ENEMY_SKILLS_BY_ELEMENT.Shadow;
  const chaosPool = ENEMY_SKILLS_BY_ELEMENT.Chaos;
  const secondaryEl: Record<string, SkillElement | 'Chaos'> = {
    Blight: 'Shadow',
    Shadow: 'Ash',
    Ash: 'Shadow',
    Void: 'Water',
    Water: 'Void',
    Chaos: 'Void',
    Earth: 'Ash',
  };
  const altPool = ENEMY_SKILLS_BY_ELEMENT[secondaryEl[element] ?? 'Shadow'] ?? pool;

  const pureStrikes = pool.filter((s) => !s.selfBuff && !s.applyDebuff);
  const buffSkills = [...pool, ...altPool].filter((s) => Boolean(s.selfBuff));
  const debuffSkills = [...pool, ...altPool, ...chaosPool].filter((s) => Boolean(s.applyDebuff));

  const picked: EnemySkillDef[] = [];
  const pushUnique = (sk?: EnemySkillDef) => {
    if (sk && !picked.some((p) => p.id === sk.id)) {
      picked.push(sk);
    }
  };

  let buffProcChance = 0.15;
  let debuffProcChance = 0.12;

  if (tier === 'regular') {
    // Regular: 1-3 skills, 0-2 buffs, 0-1 debuff (rare!)
    const targetCount = 1 + (seed % 3); // 1, 2, or 3
    pushUnique(pureStrikes[seed % Math.max(1, pureStrikes.length)] ?? pool[0]);
    if (targetCount >= 2) {
      if (seed % 2 === 0 && pureStrikes.length > 1) {
        pushUnique(pureStrikes[(seed + 1) % pureStrikes.length]);
      } else {
        pushUnique(buffSkills[seed % buffSkills.length]);
      }
    }
    if (targetCount >= 3) {
      if (seed % 3 === 0) {
        pushUnique(debuffSkills.find((s) => !s.selfBuff) ?? debuffSkills[0]);
      } else {
        pushUnique(buffSkills[(seed + 1) % buffSkills.length]);
      }
    }
    buffProcChance = 0.16;
    debuffProcChance = 0.12;
  } else if (tier === 'elite') {
    // Elite: 2-3 skills, 0-2 buffs, 0-1 debuff (moderate frequency)
    const targetCount = 2 + (seed % 2); // 2 or 3
    pushUnique(pureStrikes[seed % Math.max(1, pureStrikes.length)] ?? pool[0]);
    pushUnique(buffSkills[seed % buffSkills.length]);
    if (targetCount >= 3) {
      if (seed % 2 === 0) {
        pushUnique(debuffSkills.find((s) => !s.selfBuff) ?? debuffSkills[0]);
      } else {
        pushUnique(buffSkills[(seed + 2) % buffSkills.length]);
      }
    }
    buffProcChance = 0.44;
    debuffProcChance = 0.38;
  } else if (tier === 'miniboss') {
    // Mini-Boss: 2-4 skills, 1-2 buffs, 1-2 debuffs
    const targetCount = 2 + (seed % 3); // 2, 3, or 4
    pushUnique(buffSkills[seed % buffSkills.length]);
    pushUnique(debuffSkills.find((s) => !s.selfBuff) ?? debuffSkills[0]);
    if (targetCount >= 3) pushUnique(pureStrikes[0] ?? pool[0]);
    if (targetCount >= 4) {
      pushUnique(
        buffSkills.find((s) => !picked.some((p) => p.id === s.id)) ??
          debuffSkills[(seed + 1) % debuffSkills.length]
      );
    }
    buffProcChance = 0.62;
    debuffProcChance = 0.56;
  } else if (tier === 'boss' || tier === 'continent_boss') {
    // Boss: 3-5 skills, 2-4 buffs, 2-3 debuffs + Unique Mechanic
    const targetCount = Math.min(5, 3 + (seed % 3)); // 3, 4, or 5
    const hybridPool = [...pool, ...altPool, ...chaosPool].filter(
      (s) => Boolean(s.selfBuff) && Boolean(s.applyDebuff)
    );
    pushUnique(hybridPool[seed % Math.max(1, hybridPool.length)]);
    pushUnique(buffSkills[seed % buffSkills.length]);
    pushUnique(debuffSkills.find((s) => !s.selfBuff && !picked.some((p) => p.id === s.id)));
    if (targetCount >= 4) {
      pushUnique(hybridPool[(seed + 1) % Math.max(1, hybridPool.length)]);
    }
    if (targetCount >= 5) {
      pushUnique(pureStrikes[0] ?? chaosPool[0]);
    }
    buffProcChance = 0.78;
    debuffProcChance = 0.72;
  } else {
    // Overlord (Ch.2+): 4-5 skills, 2-5 buffs, 3-4 debuffs + Signature Mechanic
    const hybridPool = [...chaosPool, ...pool, ...altPool].filter(
      (s) => Boolean(s.selfBuff) && Boolean(s.applyDebuff)
    );
    hybridPool.slice(0, 3).forEach((s) => pushUnique(s));
    pushUnique(buffSkills.find((s) => !picked.some((p) => p.id === s.id)));
    pushUnique(debuffSkills.find((s) => !picked.some((p) => p.id === s.id)));
    buffProcChance = 0.88;
    debuffProcChance = 0.82;
  }

  // Armor calculation: armored archetypes always carry steel armor; mid/late elite+ can also roll armor
  const alwaysArmored =
    archetype === 'siege' ||
    archetype === 'general' ||
    archetype === 'cenotaph' ||
    archetype === 'pontiff' ||
    archetype === 'golem' ||
    archetype === 'sentinel';
  const rollArmored =
    alwaysArmored ||
    (stageId >= 8 &&
      tier !== 'regular' &&
      (archetype === 'rime' || archetype === 'corsair') &&
      seed % 3 === 0);

  const armorRatio = !rollArmored
    ? 0
    : tier === 'overlord'
    ? 0.55
    : tier === 'boss' || tier === 'continent_boss'
    ? 0.45
    : tier === 'miniboss'
    ? 0.36
    : tier === 'elite'
    ? 0.28
    : 0.22;

  // Elemental Shield calculation: casters, harbingers, or elemental champions carry elemental barrier
  const casterArch =
    archetype === 'acolyte' ||
    archetype === 'cantor' ||
    archetype === 'pontiff' ||
    archetype === 'harbinger' ||
    archetype === 'overlord' ||
    archetype === 'geomancer';
  const hasElemShield =
    tier === 'continent_boss' ||
    tier === 'overlord' ||
    (tier === 'boss' && (casterArch || seed % 2 === 0)) ||
    (tier === 'miniboss' && (casterArch || (stageId >= 15 && seed % 3 === 0))) ||
    (tier === 'elite' && casterArch);

  const shieldRatio = !hasElemShield
    ? 0
    : tier === 'overlord' || tier === 'continent_boss'
    ? 0.38
    : tier === 'boss'
    ? 0.3
    : tier === 'miniboss'
    ? 0.24
    : 0.18;

  const shieldReductionPct =
    tier === 'overlord' || tier === 'continent_boss' ? 75 : tier === 'boss' ? 70 : 60;

  const archetypeLabel = getEnemyArchetypeLabel(archetype);
  const uniqueMechanic = getUniqueMechanicForBoss({
    name,
    tier,
    archetype,
    element,
    locationId,
    isGeneralBoss,
  });

  const armorNote =
    armorRatio > 0 ? ' Protected by heavy Steel Armor that blunts blows until shattered.' : '';
  const shieldNote = hasElemShield
    ? ` Surrounded by a ${element} Barrier reducing ${element} damage by ${shieldReductionPct}%.`
    : '';
  const tierFlavor =
    tier === 'overlord'
      ? 'Sovereign entity commanding warped Eclipse power.'
      : tier === 'continent_boss'
      ? 'Apex regional guardian bound by dark currents.'
      : tier === 'boss'
      ? 'Formidable warlord leading fortified Darkness forces.'
      : tier === 'miniboss'
      ? 'Veteran champion anchoring the enemy vanguard.'
      : tier === 'elite'
      ? 'Hardened specialist trained in elemental combat arts.'
      : 'Frontline rank-and-file combatant.';

  return {
    skills: picked.slice(0, 5),
    uniqueMechanic,
    buffProcChance,
    debuffProcChance,
    armorRatio,
    shieldElement: hasElemShield ? element : undefined,
    shieldRatio: hasElemShield ? shieldRatio : undefined,
    shieldReductionPct: hasElemShield ? shieldReductionPct : undefined,
    archetypeLabel,
    description: `${archetypeLabel} (${element}). ${tierFlavor}${armorNote}${shieldNote}`,
  };
}

// =====================================================================
// TERRAVORA STORYLINE MONSTERS (32 Monsters: 14 Regulars, 8 Elites, 6 Mini-Bosses, 4 Bosses)
// Split: 11 Earth (1/3), 11 Void (1/3), 10 Discretion [Ash, Blight, Shadow] (1/3)
// =====================================================================

export interface TerravoraMonsterDef {
  id: string;
  name: string;
  tier: 'regular' | 'elite' | 'miniboss' | 'boss';
  element: SkillElement;
  archetype: EnemyArchetype;
  recommendedCp: number;
  location: string;
  lore: string;
  unlockNodes: string[];
}

/**
 * NOTE — ACT II+ ENEMY REUSE & CODEX EXCLUSION RULE:
 * Non-continent-themed Chaos, Darkness, Wilds, and Bandits enemies can be reused
 * across other Acts (including future Dungeons/Stages) instead of inventing redundant
 * variants. Reused enemies from prior Acts MUST NOT be re-added to the Codex in
 * another Act (each enemy keeps only its original single Codex entry).
 */
export const TERRAVO_STORY_MONSTERS: TerravoraMonsterDef[] = [
  // ---- 14 REGULARS (5 Earth, 5 Void, 4 Discretion) ----
  {
    id: 'terra_reg_sandstone_skirmisher',
    name: 'Sandstone Skirmisher',
    tier: 'regular',
    element: 'Earth',
    archetype: 'corsair',
    recommendedCp: 40000,
    location: 'Sandstone Crossing (II-1) / Red-Clay Drift (II-2A)',
    lore: 'Nimble desert-canyon scout wielding serrated flint sabers along Terravora’s western strait landings.',
    unlockNodes: ['sandstone_crossing', 'terra_ii_2a'],
  },
  {
    id: 'terra_reg_clay_shield_militia',
    name: 'Clay-Shield Militia',
    tier: 'regular',
    element: 'Earth',
    archetype: 'sentinel',
    recommendedCp: 44000,
    location: 'Terracotta Landing (II-2) / Canyon Ward (II-3) / Ochre Terrace (II-7)',
    lore: 'Conscripted canyon infantry braced behind kiln-fired terracotta bucklers and bronze spears.',
    unlockNodes: ['terracotta_landing', 'terra_ii_2b', 'canyon_ward', 'ochre_terrace', 'ironroot_bastion_4', 'mossforge_hollow'],
  },
  {
    id: 'terra_reg_bastion_stone_pikeman',
    name: 'Bastion Stone-Pikeman',
    tier: 'regular',
    element: 'Earth',
    archetype: 'sentinel',
    recommendedCp: 112000,
    location: 'Iron Bastion Walls & Rings (II-8 to II-15)',
    lore: 'Disciplined garrison pikemen manning Iron Bastion’s concentric stone walls and ring checkpoints.',
    unlockNodes: ['ironroot_bastion_1', 'ironroot_bastion_2', 'ironroot_bastion_3', 'ironroot_bastion_7', 'ironroot_bastion_8'],
  },
  {
    id: 'terra_reg_quarry_crag_hewer',
    name: 'Quarry Crag-Hewer',
    tier: 'regular',
    element: 'Earth',
    archetype: 'siege',
    recommendedCp: 74000,
    location: 'Redrock Crossing (II-5) / Iron Bastion Artisan Ring (II-13) / Coppervein Hold (II-18)',
    lore: 'Broad-shouldered quarry breaker swinging ironstone sledge-picks forged in canyon strip mines.',
    unlockNodes: ['redrock_crossing', 'terra_ii_7a', 'ironroot_bastion_6', 'coppervein_hold'],
  },
  {
    id: 'terra_reg_basalt_pillar_guard',
    name: 'Basalt Pillar-Guard',
    tier: 'regular',
    element: 'Earth',
    archetype: 'golem',
    recommendedCp: 126000,
    location: 'Iron Bastion Gatehouse & Middle Wall (II-9, II-12, II-15) / Granite Spire (II-20) / Basalt Reach (II-23)',
    lore: 'Animated hexagonal basalt sentry carved by Earth Wardens and twisted into silent gatekeepers.',
    unlockNodes: ['ironroot_bastion_2', 'ironroot_bastion_5', 'ironroot_bastion_8', 'granite_spire', 'basalt_reach', 'earth_harbinger', 'split_mesa_crag'],
  },
  {
    id: 'terra_reg_void_dust_stalker',
    name: 'Void-Dust Stalker',
    tier: 'regular',
    element: 'Void',
    archetype: 'corsair',
    recommendedCp: 42000,
    location: 'Sandstone Crossing (II-1) / Gorgewatch Keep (II-4) / Iron Bastion Outer Wall (II-8)',
    lore: 'Sand-cloaked ambusher infused with drifting abyssal dust that blurs its silhouette in canyon winds.',
    unlockNodes: ['sandstone_crossing', 'terra_ii_2b', 'outpost_gorgewatch', 'ironroot_bastion_1'],
  },
  {
    id: 'terra_reg_rift_fissure_acolyte',
    name: 'Rift-Fissure Acolyte',
    tier: 'regular',
    element: 'Void',
    archetype: 'geomancer',
    recommendedCp: 62000,
    location: 'Gorgewatch Keep (II-4) / Iron Bastion Upper Ring (II-14) / Basalt Reach (II-23)',
    lore: 'Channeler of subterranean Void fractures who destabilizes bedrock beneath advancing squads.',
    unlockNodes: ['outpost_gorgewatch', 'ironroot_bastion_7', 'basalt_reach'],
  },
  {
    id: 'terra_reg_null_quartz_thrall',
    name: 'Null-Quartz Thrall',
    tier: 'regular',
    element: 'Void',
    archetype: 'thrall',
    recommendedCp: 98000,
    location: 'Ochre Terrace (II-7) / Iron Bastion Middle Wall (II-12) / Amber Quarry (II-19)',
    lore: 'Quarry laborer crystallized by purple Void-quartz growths pulsing along the spine.',
    unlockNodes: ['ochre_terrace', 'ironroot_bastion_5', 'amber_quarry'],
  },
  {
    id: 'terra_reg_abyssal_shale_hound',
    name: 'Abyssal Shale-Hound',
    tier: 'regular',
    element: 'Void',
    archetype: 'beast',
    recommendedCp: 260000,
    location: 'Amber Quarry (II-19) / Cragspire City (II-21) / Ironmaw Bastion (II-22)',
    lore: 'Quadruped pack-predator plated in jagged obsidian shale plates that hunts across eastern mesas.',
    unlockNodes: ['terra_ii_15a', 'amber_quarry', 'cragspire_city', 'outpost_ironmaw'],
  },
  {
    id: 'terra_reg_eclipse_shard_bearer',
    name: 'Eclipse Shard-Bearer',
    tier: 'regular',
    element: 'Void',
    archetype: 'rime',
    recommendedCp: 140000,
    location: 'Iron Bastion Ramparts (II-10) / Granite Spire (II-20) / Cragspire City (II-21)',
    lore: 'Rift sentinel hoisting floating Void monolith shards that chill Light energy on impact.',
    unlockNodes: ['ironroot_bastion_3', 'granite_spire', 'cragspire_city', 'earth_harbinger', 'split_mesa_crag'],
  },
  {
    id: 'terra_reg_slag_cinder_raider',
    name: 'Slag-Cinder Raider',
    tier: 'regular',
    element: 'Ash',
    archetype: 'corsair',
    recommendedCp: 74000,
    location: 'Redrock Crossing (II-5) / Slaghammer Watch (II-6) / Coppervein Hold (II-18) / Sunforge Citadel (II-24)',
    lore: 'Forge-brigand armed with white-hot cleavers tempered in Terravora’s smelter trenches.',
    unlockNodes: ['redrock_crossing', 'outpost_slaghammer', 'coppervein_hold', 'outpost_ironmaw', 'sunforge_citadel'],
  },
  {
    id: 'terra_reg_furnace_spark_slinger',
    name: 'Furnace Spark-Slinger',
    tier: 'regular',
    element: 'Ash',
    archetype: 'geomancer',
    recommendedCp: 86000,
    location: 'Slaghammer Watch (II-6) / Iron Bastion Artisan Ring (II-13) / Sunforge Citadel (II-24)',
    lore: 'Foundry pyromancer hurling crucible cinders and molten slag canisters from ridge perches.',
    unlockNodes: ['outpost_slaghammer', 'terra_ii_7a', 'ironroot_bastion_6', 'sunforge_citadel'],
  },
  {
    id: 'terra_reg_moss_rot_crawler',
    name: 'Moss-Rot Crawler',
    tier: 'regular',
    element: 'Blight',
    archetype: 'beast',
    recommendedCp: 154000,
    location: 'Iron Bastion Agrarian Ring (II-11) / Mossforge Hollow (II-16) / Mudjaw Redoubt (II-17)',
    lore: 'Spore-crusted subterranean burrower infesting flooded mineral springs and terraced farmlands.',
    unlockNodes: ['ironroot_bastion_4', 'terra_ii_15a', 'mossforge_hollow', 'outpost_mudjaw'],
  },
  {
    id: 'terra_reg_canyon_shade_footpad',
    name: 'Canyon Shade-Footpad',
    tier: 'regular',
    element: 'Shadow',
    archetype: 'corsair',
    recommendedCp: 48000,
    location: 'Terracotta Landing (II-2) / Canyon Ward (II-3) / Mudjaw Redoubt (II-17)',
    lore: 'Strait-runner assassin slipping silently between narrow sandstone defiles and supply bridges.',
    unlockNodes: ['terracotta_landing', 'terra_ii_2a', 'canyon_ward', 'outpost_mudjaw'],
  },

  // ---- 8 ELITES (3 Earth, 3 Void, 2 Discretion) ----
  {
    id: 'terra_elite_terracotta_halberdier',
    name: 'Terracotta Halberdier',
    tier: 'elite',
    element: 'Earth',
    archetype: 'sentinel',
    recommendedCp: 48000,
    location: 'Western Canyon & Iron Bastion Outer Rings (II-1 to II-10)',
    lore: 'Armored vanguard polearm champion clad in kiln-hardened jade-and-terracotta plate.',
    unlockNodes: ['sandstone_crossing', 'terracotta_landing', 'terra_ii_2a', 'canyon_ward', 'outpost_slaghammer', 'ironroot_bastion_1', 'ironroot_bastion_3'],
  },
  {
    id: 'terra_elite_jade_plate_enforcer',
    name: 'Jade-Plate Enforcer',
    tier: 'elite',
    element: 'Earth',
    archetype: 'sentinel',
    recommendedCp: 168000,
    location: 'Iron Bastion Inner Rings (II-9 to II-15) / Basalt Reach (II-23)',
    lore: 'Royal Earth Palace shock-warden carrying heavy greenstone shields and seismic poleaxes.',
    unlockNodes: ['ochre_terrace', 'ironroot_bastion_2', 'ironroot_bastion_4', 'ironroot_bastion_5', 'ironroot_bastion_7', 'ironroot_bastion_8', 'mossforge_hollow', 'basalt_reach'],
  },
  {
    id: 'terra_elite_granite_siege_drummer',
    name: 'Granite Siege-Drummer',
    tier: 'elite',
    element: 'Earth',
    archetype: 'golem',
    recommendedCp: 126000,
    location: 'Redrock Crossing (II-5) / Iron Bastion (II-8, II-9, II-13, II-15) / Granite Spire (II-20)',
    lore: 'Living stone colossus hammering resonant basalt drums that rattle walls and empower allies.',
    unlockNodes: ['redrock_crossing', 'terra_ii_7a', 'ironroot_bastion_1', 'ironroot_bastion_2', 'ironroot_bastion_6', 'ironroot_bastion_8', 'coppervein_hold', 'granite_spire', 'sunforge_citadel', 'earth_harbinger', 'split_mesa_crag'],
  },
  {
    id: 'terra_elite_void_seam_spellblade',
    name: 'Void-Seam Spellblade',
    tier: 'elite',
    element: 'Void',
    archetype: 'geomancer',
    recommendedCp: 98000,
    location: 'Canyon Ward (II-3) / Ochre Terrace (II-7) / Upper Bastion (II-14) / Amber Quarry (II-19)',
    lore: 'Dusk-robed duelists weaving razor faultlines of Void energy along obsidian rapier blades.',
    unlockNodes: ['canyon_ward', 'ochre_terrace', 'ironroot_bastion_7', 'outpost_mudjaw', 'amber_quarry', 'basalt_reach'],
  },
  {
    id: 'terra_elite_obsidian_rift_cenotaph',
    name: 'Obsidian Rift-Cenotaph',
    tier: 'elite',
    element: 'Void',
    archetype: 'cenotaph',
    recommendedCp: 168000,
    location: 'Gorgewatch Keep (II-4) / Middle Wall (II-12) / Amber Quarry (II-19) / Cragspire City (II-21)',
    lore: 'Towering monolith-knight forged from volcanic glass and bound around a humming Void reliquary.',
    unlockNodes: ['outpost_gorgewatch', 'ironroot_bastion_5', 'amber_quarry', 'cragspire_city', 'outpost_ironmaw', 'earth_harbinger', 'split_mesa_crag'],
  },
  {
    id: 'terra_elite_null_core_arbalist',
    name: 'Null-Core Arbalist',
    tier: 'elite',
    element: 'Void',
    archetype: 'rime',
    recommendedCp: 62000,
    location: 'Gorgewatch Keep (II-4) / Wall Ramparts (II-10) / Granite Spire (II-20) / Cragspire City (II-21)',
    lore: 'Heavy siege crossbowman firing stasis bolts tipped with condensed abyssal crystals.',
    unlockNodes: ['sandstone_crossing', 'terra_ii_2b', 'outpost_gorgewatch', 'ironroot_bastion_3', 'granite_spire', 'cragspire_city'],
  },
  {
    id: 'terra_elite_smelter_forgemaster',
    name: 'Smelter Forgemaster',
    tier: 'elite',
    element: 'Ash',
    archetype: 'siege',
    recommendedCp: 86000,
    location: 'Slaghammer Watch (II-6) / Artisan Ring (II-13) / Coppervein Hold (II-18) / Sunforge Citadel (II-24)',
    lore: 'Crucible-armored siege smith wielding glowing slag mauls and scorching apron shields.',
    unlockNodes: ['redrock_crossing', 'outpost_slaghammer', 'ironroot_bastion_6', 'coppervein_hold', 'outpost_ironmaw', 'sunforge_citadel'],
  },
  {
    id: 'terra_elite_mire_jade_lasher',
    name: 'Mire-Jade Lasher',
    tier: 'elite',
    element: 'Blight',
    archetype: 'beast',
    recommendedCp: 154000,
    location: 'Agrarian Ring (II-11) / Mossforge Hollow (II-16) / Mudjaw Redoubt (II-17)',
    lore: 'Armored mineral-bog drake lashing intruders with corrosive jade tendrils.',
    unlockNodes: ['terracotta_landing', 'ironroot_bastion_4', 'terra_ii_15a', 'mossforge_hollow', 'outpost_mudjaw'],
  },

  // ---- 6 MINI-BOSSES (2 Earth, 2 Void, 2 Discretion) ----
  {
    id: 'terra_mini_dune_reaver_kroll',
    name: 'Dune-Reaver Kroll',
    tier: 'miniboss',
    element: 'Earth',
    archetype: 'siege',
    recommendedCp: 40000,
    location: 'Sandstone Crossing (II-1) & Canyon Ward Guard (II-3)',
    lore: 'Ruthless canyon war-captain guarding Terravora’s western ferry docks with granite tower-cleavers.',
    unlockNodes: ['sandstone_crossing', 'canyon_ward'],
  },
  {
    id: 'terra_mini_gatehouse_colossus',
    name: 'Gatehouse Colossus',
    tier: 'miniboss',
    element: 'Earth',
    archetype: 'golem',
    recommendedCp: 126000,
    location: 'Iron Bastion - Great Gatehouse (II-9) & Royal Palace Vanguard (II-15)',
    lore: 'Ancient colossal door-warden awakening within Iron Bastion’s Outer Gatehouse when breaches occur.',
    unlockNodes: ['ironroot_bastion_2', 'ironroot_bastion_8', 'earth_harbinger', 'split_mesa_crag'],
  },
  {
    id: 'terra_mini_warden_cragjaw',
    name: 'Warden Cragjaw',
    tier: 'miniboss',
    element: 'Void',
    archetype: 'siege',
    recommendedCp: 62000,
    location: 'Gorgewatch Keep (II-4)',
    lore: 'Obsidian-jawed garrison warden commanding cliffside Void beacons above Stonevein Gorge.',
    unlockNodes: ['outpost_gorgewatch'],
  },
  {
    id: 'terra_mini_quarry_lord_malgrim',
    name: 'Quarry-Lord Malgrim',
    tier: 'miniboss',
    element: 'Void',
    archetype: 'cenotaph',
    recommendedCp: 274000,
    location: 'Amber Quarry (II-19) & Cragspire Guard (II-21)',
    lore: 'Armored Void-seam overlord enslaving excavation cranes and rift crystal pits across Amber Quarry.',
    unlockNodes: ['amber_quarry', 'cragspire_city'],
  },
  {
    id: 'terra_mini_commander_slaghammer',
    name: 'Commander Slaghammer',
    tier: 'miniboss',
    element: 'Ash',
    archetype: 'siege',
    recommendedCp: 86000,
    location: 'Slaghammer Watch (II-6) & Sunforge Vanguard (II-24)',
    lore: 'Belligerent forge-captain raining molten mortar volleys from the northern canyon cliffs.',
    unlockNodes: ['outpost_slaghammer', 'sunforge_citadel'],
  },
  {
    id: 'terra_mini_blight_root_colossal',
    name: 'Blight-Root Colossal',
    tier: 'miniboss',
    element: 'Blight',
    archetype: 'golem',
    recommendedCp: 232000,
    location: 'Mossforge Hollow (II-16)',
    lore: 'Towering stone-and-root juggernaut corrupted by poisoned mineral springs in the Jade Basin.',
    unlockNodes: ['mossforge_hollow'],
  },

  // ---- 4 BOSSES (1 Earth, 1 Void, 2 Discretion) ----
  {
    id: 'terra_boss_strait_breaker_golg',
    name: 'Strait-Breaker Golg',
    tier: 'boss',
    element: 'Shadow',
    archetype: 'general',
    recommendedCp: 52000,
    location: 'Canyon Ward (II-3)',
    lore: 'Shadow-veiled siege general holding Terravora’s northwestern sea-gate against Pelagos fleets.',
    unlockNodes: ['canyon_ward'],
  },
  {
    id: 'terra_boss_stone_marshal_crag',
    name: 'Stone-Marshal Crag',
    tier: 'boss',
    element: 'Earth',
    archetype: 'general',
    recommendedCp: 216000,
    location: 'Iron Bastion - Royal Earth Palace (II-15)',
    lore: 'Grand Marshal of Iron Bastion’s inner citadel, wielding impenetrable tectonic wards and royal greenstone armor.',
    unlockNodes: ['ironroot_bastion_8', 'ironroot_bastion'],
  },
  {
    id: 'terra_boss_ironvein_warden_tharok',
    name: 'Ironvein Warden Tharok',
    tier: 'boss',
    element: 'Void',
    archetype: 'general',
    recommendedCp: 302000,
    location: 'Cragspire City (II-21)',
    lore: 'Abyssal fault-commander ruling the cliffside foundry spires through Void-crystal resonance.',
    unlockNodes: ['cragspire_city'],
  },
  {
    id: 'terra_boss_sunforge_archon_vex',
    name: 'Sunforge Archon Vex',
    tier: 'boss',
    element: 'Ash',
    archetype: 'general',
    recommendedCp: 338000,
    location: 'Sunforge Citadel (II-24)',
    lore: 'Crucible archon commanding the eastern basalt citadel before Harbinger Bramok’s Split Mesa throne.',
    unlockNodes: ['sunforge_citadel'],
  },
];

export interface TerravoraStoryRoster {
  wavePreset: 'standard' | 'settlement_end' | 'city_end';
  enemyName: string;
  enemyElement: SkillElement;
  enemyArchetype: EnemyArchetype;
  enemyAltName: string;
  enemyAltElement: SkillElement;
  enemyAltArchetype: EnemyArchetype;
  eliteName: string;
  eliteElement: SkillElement;
  eliteArchetype: EnemyArchetype;
  eliteAltName: string;
  eliteAltElement: SkillElement;
  eliteAltArchetype: EnemyArchetype;
  minibossName?: string;
  minibossElement?: SkillElement;
  minibossArchetype?: EnemyArchetype;
  bossName: string;
  bossElement: SkillElement;
  bossArchetype: EnemyArchetype;
  bossTier: EnemyTier;
}

const TERRA_BY_NAME = new Map<string, TerravoraMonsterDef>(
  TERRAVO_STORY_MONSTERS.map((m) => [m.name, m])
);

function makeTerraRoster(cfg: {
  wavePreset: 'standard' | 'settlement_end' | 'city_end';
  reg1: string;
  reg2: string;
  elite1: string;
  elite2: string;
  mini?: string;
  boss?: string;
}): TerravoraStoryRoster {
  const r1 = TERRA_BY_NAME.get(cfg.reg1)!;
  const r2 = TERRA_BY_NAME.get(cfg.reg2)!;
  const e1 = TERRA_BY_NAME.get(cfg.elite1)!;
  const e2 = TERRA_BY_NAME.get(cfg.elite2)!;
  const mini = cfg.mini ? TERRA_BY_NAME.get(cfg.mini) : undefined;
  const boss = cfg.boss ? TERRA_BY_NAME.get(cfg.boss) : undefined;
  const endUnit = boss ?? mini ?? e1;
  return {
    wavePreset: cfg.wavePreset,
    enemyName: r1.name,
    enemyElement: r1.element,
    enemyArchetype: r1.archetype,
    enemyAltName: r2.name,
    enemyAltElement: r2.element,
    enemyAltArchetype: r2.archetype,
    eliteName: e1.name,
    eliteElement: e1.element,
    eliteArchetype: e1.archetype,
    eliteAltName: e2.name,
    eliteAltElement: e2.element,
    eliteAltArchetype: e2.archetype,
    minibossName: mini?.name,
    minibossElement: mini?.element,
    minibossArchetype: mini?.archetype,
    bossName: endUnit.name,
    bossElement: endUnit.element,
    bossArchetype: endUnit.archetype,
    bossTier: boss ? 'boss' : mini ? 'miniboss' : 'elite',
  };
}

export const TERRAVO_STORY_ROSTERS: Record<string, TerravoraStoryRoster> = {
  // II-1 Sandstone Crossing (Mini-Boss 1/6: Dune-Reaver Kroll)
  sandstone_crossing: makeTerraRoster({
    wavePreset: 'settlement_end',
    reg1: 'Sandstone Skirmisher',
    reg2: 'Void-Dust Stalker',
    elite1: 'Terracotta Halberdier',
    elite2: 'Null-Core Arbalist',
    mini: 'Dune-Reaver Kroll',
  }),
  // II-2 Terracotta Landing
  terracotta_landing: makeTerraRoster({
    wavePreset: 'standard',
    reg1: 'Clay-Shield Militia',
    reg2: 'Canyon Shade-Footpad',
    elite1: 'Terracotta Halberdier',
    elite2: 'Mire-Jade Lasher',
  }),
  // Optional Branches (II-2A, II-2B)
  terra_ii_2a: makeTerraRoster({
    wavePreset: 'standard',
    reg1: 'Sandstone Skirmisher',
    reg2: 'Canyon Shade-Footpad',
    elite1: 'Terracotta Halberdier',
    elite2: 'Void-Seam Spellblade',
  }),
  terra_ii_2b: makeTerraRoster({
    wavePreset: 'standard',
    reg1: 'Void-Dust Stalker',
    reg2: 'Clay-Shield Militia',
    elite1: 'Null-Core Arbalist',
    elite2: 'Terracotta Halberdier',
  }),
  // II-3 Canyon Ward (Boss 1/4: Strait-Breaker Golg)
  canyon_ward: makeTerraRoster({
    wavePreset: 'city_end',
    reg1: 'Canyon Shade-Footpad',
    reg2: 'Clay-Shield Militia',
    elite1: 'Void-Seam Spellblade',
    elite2: 'Terracotta Halberdier',
    mini: 'Dune-Reaver Kroll',
    boss: 'Strait-Breaker Golg',
  }),
  // II-4 Gorgewatch Keep (Mini-Boss 2/6: Warden Cragjaw)
  outpost_gorgewatch: makeTerraRoster({
    wavePreset: 'settlement_end',
    reg1: 'Void-Dust Stalker',
    reg2: 'Rift-Fissure Acolyte',
    elite1: 'Obsidian Rift-Cenotaph',
    elite2: 'Null-Core Arbalist',
    mini: 'Warden Cragjaw',
  }),
  // II-5 Redrock Crossing
  redrock_crossing: makeTerraRoster({
    wavePreset: 'standard',
    reg1: 'Quarry Crag-Hewer',
    reg2: 'Slag-Cinder Raider',
    elite1: 'Smelter Forgemaster',
    elite2: 'Granite Siege-Drummer',
  }),
  // II-6 Slaghammer Watch (Mini-Boss 3/6: Commander Slaghammer)
  outpost_slaghammer: makeTerraRoster({
    wavePreset: 'settlement_end',
    reg1: 'Slag-Cinder Raider',
    reg2: 'Furnace Spark-Slinger',
    elite1: 'Smelter Forgemaster',
    elite2: 'Terracotta Halberdier',
    mini: 'Commander Slaghammer',
  }),
  // II-7 Ochre Terrace & II-7A Sunstone Ridge Pass
  ochre_terrace: makeTerraRoster({
    wavePreset: 'standard',
    reg1: 'Clay-Shield Militia',
    reg2: 'Null-Quartz Thrall',
    elite1: 'Void-Seam Spellblade',
    elite2: 'Jade-Plate Enforcer',
  }),
  terra_ii_7a: makeTerraRoster({
    wavePreset: 'standard',
    reg1: 'Quarry Crag-Hewer',
    reg2: 'Furnace Spark-Slinger',
    elite1: 'Granite Siege-Drummer',
    elite2: 'Smelter Forgemaster',
  }),
  // II-8 to II-15 Iron Bastion (Ba Sing Se 3-Ring Capital)
  ironroot_bastion_1: makeTerraRoster({
    wavePreset: 'standard',
    reg1: 'Bastion Stone-Pikeman',
    reg2: 'Void-Dust Stalker',
    elite1: 'Terracotta Halberdier',
    elite2: 'Granite Siege-Drummer',
  }),
  // II-9 Great Gatehouse (Mini-Boss 4/6: Gatehouse Colossus)
  ironroot_bastion_2: makeTerraRoster({
    wavePreset: 'settlement_end',
    reg1: 'Basalt Pillar-Guard',
    reg2: 'Bastion Stone-Pikeman',
    elite1: 'Granite Siege-Drummer',
    elite2: 'Jade-Plate Enforcer',
    mini: 'Gatehouse Colossus',
  }),
  ironroot_bastion_3: makeTerraRoster({
    wavePreset: 'standard',
    reg1: 'Bastion Stone-Pikeman',
    reg2: 'Eclipse Shard-Bearer',
    elite1: 'Null-Core Arbalist',
    elite2: 'Terracotta Halberdier',
  }),
  ironroot_bastion_4: makeTerraRoster({
    wavePreset: 'standard',
    reg1: 'Clay-Shield Militia',
    reg2: 'Moss-Rot Crawler',
    elite1: 'Mire-Jade Lasher',
    elite2: 'Jade-Plate Enforcer',
  }),
  ironroot_bastion_5: makeTerraRoster({
    wavePreset: 'standard',
    reg1: 'Basalt Pillar-Guard',
    reg2: 'Null-Quartz Thrall',
    elite1: 'Jade-Plate Enforcer',
    elite2: 'Obsidian Rift-Cenotaph',
  }),
  ironroot_bastion_6: makeTerraRoster({
    wavePreset: 'standard',
    reg1: 'Quarry Crag-Hewer',
    reg2: 'Furnace Spark-Slinger',
    elite1: 'Smelter Forgemaster',
    elite2: 'Granite Siege-Drummer',
  }),
  ironroot_bastion_7: makeTerraRoster({
    wavePreset: 'standard',
    reg1: 'Bastion Stone-Pikeman',
    reg2: 'Rift-Fissure Acolyte',
    elite1: 'Jade-Plate Enforcer',
    elite2: 'Void-Seam Spellblade',
  }),
  // II-15 Iron Bastion - Royal Earth Palace (Boss 2/4: Stone-Marshal Crag)
  ironroot_bastion_8: makeTerraRoster({
    wavePreset: 'city_end',
    reg1: 'Basalt Pillar-Guard',
    reg2: 'Bastion Stone-Pikeman',
    elite1: 'Jade-Plate Enforcer',
    elite2: 'Granite Siege-Drummer',
    mini: 'Gatehouse Colossus',
    boss: 'Stone-Marshal Crag',
  }),
  // II-15A Jade Basin Watch
  terra_ii_15a: makeTerraRoster({
    wavePreset: 'standard',
    reg1: 'Moss-Rot Crawler',
    reg2: 'Abyssal Shale-Hound',
    elite1: 'Mire-Jade Lasher',
    elite2: 'Jade-Plate Enforcer',
  }),
  // II-16 Mossforge Hollow (Mini-Boss 5/6: Blight-Root Colossal)
  mossforge_hollow: makeTerraRoster({
    wavePreset: 'settlement_end',
    reg1: 'Moss-Rot Crawler',
    reg2: 'Clay-Shield Militia',
    elite1: 'Mire-Jade Lasher',
    elite2: 'Jade-Plate Enforcer',
    mini: 'Blight-Root Colossal',
  }),
  // II-17 Mudjaw Redoubt
  outpost_mudjaw: makeTerraRoster({
    wavePreset: 'standard',
    reg1: 'Moss-Rot Crawler',
    reg2: 'Canyon Shade-Footpad',
    elite1: 'Mire-Jade Lasher',
    elite2: 'Void-Seam Spellblade',
  }),
  // II-18 Coppervein Hold
  coppervein_hold: makeTerraRoster({
    wavePreset: 'standard',
    reg1: 'Quarry Crag-Hewer',
    reg2: 'Slag-Cinder Raider',
    elite1: 'Smelter Forgemaster',
    elite2: 'Granite Siege-Drummer',
  }),
  // II-19 Amber Quarry (Mini-Boss 6/6: Quarry-Lord Malgrim)
  amber_quarry: makeTerraRoster({
    wavePreset: 'settlement_end',
    reg1: 'Null-Quartz Thrall',
    reg2: 'Abyssal Shale-Hound',
    elite1: 'Obsidian Rift-Cenotaph',
    elite2: 'Void-Seam Spellblade',
    mini: 'Quarry-Lord Malgrim',
  }),
  // II-20 Granite Spire
  granite_spire: makeTerraRoster({
    wavePreset: 'standard',
    reg1: 'Basalt Pillar-Guard',
    reg2: 'Eclipse Shard-Bearer',
    elite1: 'Granite Siege-Drummer',
    elite2: 'Null-Core Arbalist',
  }),
  // II-21 Cragspire City (Boss 3/4: Ironvein Warden Tharok)
  cragspire_city: makeTerraRoster({
    wavePreset: 'city_end',
    reg1: 'Abyssal Shale-Hound',
    reg2: 'Eclipse Shard-Bearer',
    elite1: 'Obsidian Rift-Cenotaph',
    elite2: 'Null-Core Arbalist',
    mini: 'Quarry-Lord Malgrim',
    boss: 'Ironvein Warden Tharok',
  }),
  // II-22 Ironmaw Bastion
  outpost_ironmaw: makeTerraRoster({
    wavePreset: 'standard',
    reg1: 'Slag-Cinder Raider',
    reg2: 'Abyssal Shale-Hound',
    elite1: 'Smelter Forgemaster',
    elite2: 'Obsidian Rift-Cenotaph',
  }),
  // II-23 Basalt Reach
  basalt_reach: makeTerraRoster({
    wavePreset: 'standard',
    reg1: 'Basalt Pillar-Guard',
    reg2: 'Rift-Fissure Acolyte',
    elite1: 'Jade-Plate Enforcer',
    elite2: 'Void-Seam Spellblade',
  }),
  // II-24 Sunforge Citadel (Boss 4/4: Sunforge Archon Vex)
  sunforge_citadel: makeTerraRoster({
    wavePreset: 'city_end',
    reg1: 'Furnace Spark-Slinger',
    reg2: 'Slag-Cinder Raider',
    elite1: 'Smelter Forgemaster',
    elite2: 'Granite Siege-Drummer',
    mini: 'Commander Slaghammer',
    boss: 'Sunforge Archon Vex',
  }),
  // II-25 Split Mesa Crag (Harbinger Bramok Continent Finale)
  earth_harbinger: {
    ...makeTerraRoster({
      wavePreset: 'city_end',
      reg1: 'Basalt Pillar-Guard',
      reg2: 'Eclipse Shard-Bearer',
      elite1: 'Obsidian Rift-Cenotaph',
      elite2: 'Granite Siege-Drummer',
      mini: 'Gatehouse Colossus',
    }),
    bossName: 'Bramok, Titan of the Split Mesa',
    bossElement: 'Earth',
    bossArchetype: 'harbinger',
    bossTier: 'continent_boss',
  },
};

export function getTerravoraStoryRoster(nodeId: string): TerravoraStoryRoster | undefined {
  return TERRAVO_STORY_ROSTERS[nodeId];
}

const TERRAVORA_BOSS_TRIAL_DEFS: Array<{
  id: number;
  code: string;
  name: string;
  chapterTitle: string;
  nodeKey: string;
  locationId: string;
  recommendedCp: number;
  requiredHeroLevel: number;
  isGeneralBoss?: boolean;
}> = [
  {
    id: 201,
    code: 'II-3',
    name: 'Canyon Ward',
    chapterTitle: 'Trial II-3',
    nodeKey: 'canyon_ward',
    locationId: 'canyon_ward',
    recommendedCp: 52000,
    requiredHeroLevel: 31,
  },
  {
    id: 202,
    code: 'II-6',
    name: 'Slaghammer Watch',
    chapterTitle: 'Trial II-6',
    nodeKey: 'outpost_slaghammer',
    locationId: 'outpost_slaghammer',
    recommendedCp: 86000,
    requiredHeroLevel: 36,
  },
  {
    id: 203,
    code: 'II-15',
    name: 'Iron Bastion Palace',
    chapterTitle: 'Trial II-15',
    nodeKey: 'ironroot_bastion_8',
    locationId: 'ironroot_bastion',
    recommendedCp: 216000,
    requiredHeroLevel: 48,
    isGeneralBoss: true,
  },
  {
    id: 204,
    code: 'II-21',
    name: 'Cragspire City',
    chapterTitle: 'Trial II-21',
    nodeKey: 'cragspire_city',
    locationId: 'cragspire_city',
    recommendedCp: 302000,
    requiredHeroLevel: 58,
    isGeneralBoss: true,
  },
  {
    id: 205,
    code: 'II-24',
    name: 'Sunforge Citadel',
    chapterTitle: 'Trial II-24',
    nodeKey: 'sunforge_citadel',
    locationId: 'sunforge_citadel',
    recommendedCp: 338000,
    requiredHeroLevel: 66,
    isGeneralBoss: true,
  },
];

export const TERRAVORA_BOSS_TRIAL_STAGES: StageDef[] = TERRAVORA_BOSS_TRIAL_DEFS.map((def, idx) => {
  const roster = TERRAVO_STORY_ROSTERS[def.nodeKey];
  const stats = getWorldBossStats(def.recommendedCp);
  return {
    id: def.id,
    code: def.code,
    name: def.name,
    actLabel: 'Act II',
    chapterTitle: def.chapterTitle,
    wavePreset: roster?.wavePreset ?? 'city_end',
    continentId: 'earth',
    locationId: def.locationId,
    biome: 'shrine',
    element: 'Earth',
    recommendedCp: def.recommendedCp,
    enemyName: roster?.enemyName ?? 'Basalt Pillar-Guard',
    enemyElement: roster?.enemyElement ?? 'Earth',
    enemyArchetype: roster?.enemyArchetype ?? 'siege',
    enemyAltName: roster?.enemyAltName,
    enemyAltElement: roster?.enemyAltElement,
    enemyAltArchetype: roster?.enemyAltArchetype,
    eliteName: roster?.eliteName,
    eliteElement: roster?.eliteElement,
    eliteArchetype: roster?.eliteArchetype,
    eliteAltName: roster?.eliteAltName,
    eliteAltElement: roster?.eliteAltElement,
    eliteAltArchetype: roster?.eliteAltArchetype,
    minibossName: roster?.minibossName,
    minibossElement: roster?.minibossElement,
    minibossArchetype: roster?.minibossArchetype,
    bossName: roster?.bossName ?? def.name,
    bossElement: roster?.bossElement ?? 'Earth',
    bossTier: roster?.bossTier ?? 'boss',
    bossArchetype: roster?.bossArchetype ?? 'siege',
    isGeneralBoss: Boolean(def.isGeneralBoss),
    enemyHp: stats.enemyHp,
    enemyAtk: stats.enemyAtk,
    goldReward: Math.max(420, Math.round(def.recommendedCp * 0.014)),
    expReward: Math.max(850, Math.round(def.recommendedCp * 0.025)),
    shardReward: 12 + idx * 3,
    requiredHeroLevel: def.requiredHeroLevel,
  };
});

export function getEnemySkillsForTarget(
  element: SkillElement | 'Chaos',
  tier: EnemyTier
): EnemySkillDef[] {
  return buildEnemyKitProfile({
    name: `${element}_${tier}`,
    tier,
    archetype: tier === 'boss' ? 'general' : tier === 'elite' ? 'corsair' : 'thrall',
    element,
    stageId: 18,
  }).skills;
}

export function getChaosAgentForStage(stageId: number): {
  name: string;
  tier: EnemyTier;
  archetype: EnemyArchetype;
  element: 'Chaos';
} {
  const agents = [
    'Malakor, Rift Herald',
    'Vespera, Rift-Mask Emissary',
    'Nihil, Voice of the Eclipse',
  ];
  return {
    name: agents[stageId % agents.length],
    tier: stageId >= 18 ? 'boss' : 'miniboss',
    archetype: 'harbinger',
    element: 'Chaos',
  };
}

export const QUESTS: QuestDef[] = [
  {
    id: 'q_slime_10',
    title: 'Clear 10 Enemies',
    target: 10,
    metric: 'kills',
    rewardGold: 45,
    rewardShards: 4,
    rewardEssence: 6,
    rewardOre: 2,
    rewardExp: 55,
  },
  {
    id: 'q_enhance_5',
    title: 'Upgrade Slots ×5',
    target: 5,
    metric: 'enhances',
    rewardGold: 70,
    rewardShards: 5,
    rewardEssence: 8,
    rewardOre: 2,
    rewardExp: 85,
  },
  {
    id: 'q_stage_2',
    title: 'Clear Stage 1-2',
    target: 3,
    metric: 'stage',
    rewardGold: 110,
    rewardShards: 7,
    rewardEssence: 10,
    rewardOre: 3,
    rewardSeals: 1,
    rewardExp: 130,
  },
  {
    id: 'q_prayer_3',
    title: 'Pray at Altar ×3',
    target: 3,
    metric: 'prayers',
    rewardGold: 60,
    rewardShards: 5,
    rewardEssence: 8,
    rewardOre: 2,
    rewardExp: 75,
  },
  {
    id: 'q_boss_5',
    title: 'Defeat 15 Bosses',
    target: 15,
    metric: 'bosses',
    rewardGold: 260,
    rewardShards: 18,
    rewardEssence: 20,
    rewardOre: 5,
    rewardSeals: 2,
    rewardExp: 320,
  },
];

export interface GearCatalogEntry {
  id: string;
  name: string;
  slot: EquipSlot;
  tier: number; // 0 = Prologue T0, 1 = Chapter 1 T1, 2 = Chapter 2 T2
  act: 'act1' | 'act2';
  rarity: Rarity;
  classVariant: GearClassVariant;
  styleVariant: number;
  setId?: string;
  minGearLevel: number;
  maxGearLevel: number;
  lockedGearLevel?: number;
  legacyArchived?: boolean;
  baseAtk: number;
  baseDef: number;
  baseHp: number;
  baseSpd: number;
  lore: string;
  dropSource: string;
}

export const GEAR_CATALOG: GearCatalogEntry[] = [
  // ==================== T0 · PROLOGUE (PELAGOS · Lv.1–15) ====================
  // WEAPONS (T0)
  {
    id: 't0_wpn_traveler',
    name: 'Traveler Armament',
    slot: 'weapon',
    tier: 0,
    act: 'act1',
    rarity: 'common',
    classVariant: 'neutral',
    styleVariant: 2,
    minGearLevel: 1,
    maxGearLevel: 8,
    baseAtk: 24,
    baseDef: 0,
    baseHp: 0,
    baseSpd: 10,
    lore: 'A balanced iron-forged halberd-blade issued to crossroads scouts patrolling Valenport walls.',
    dropSource: 'Prologue · Stages 1-1 to 3-1 & Smithy',
  },
  {
    id: 't0_wpn_halberd',
    name: 'Quayside Halberd',
    slot: 'weapon',
    tier: 0,
    act: 'act1',
    rarity: 'uncommon',
    classVariant: 'neutral',
    styleVariant: 3,
    minGearLevel: 4,
    maxGearLevel: 12,
    baseAtk: 31,
    baseDef: 0,
    baseHp: 0,
    baseSpd: 12,
    lore: 'Bronze-collared dockside polearm tempered to break corsair boarding pikes.',
    dropSource: 'Prologue · Stage Clears, Outposts & Smithy',
  },
  {
    id: 't0_wpn_broadsword',
    name: 'Venetian Broadsword',
    slot: 'weapon',
    tier: 0,
    act: 'act1',
    rarity: 'rare',
    classVariant: 'swordsman',
    styleVariant: 1,
    minGearLevel: 8,
    maxGearLevel: 15,
    baseAtk: 40,
    baseDef: 0,
    baseHp: 0,
    baseSpd: 14,
    lore: 'Forged in Valenport shipyards, its crimson fuller slices cleanly through salt-soaked corsair mail.',
    dropSource: 'Prologue · Boss Trials & Rare Chests',
  },
  {
    id: 't0_wpn_sunruby',
    name: 'Sun-Ruby Staff',
    slot: 'weapon',
    tier: 0,
    act: 'act1',
    rarity: 'rare',
    classVariant: 'mage',
    styleVariant: 0,
    minGearLevel: 8,
    maxGearLevel: 15,
    baseAtk: 44,
    baseDef: 0,
    baseHp: 0,
    baseSpd: 16,
    lore: 'A gilded ashwood stave crowned with a cut sun-ruby that focuses radiant Light spells.',
    dropSource: 'Prologue · Boss Trials & Rare Chests',
  },

  // OFFHANDS (T0)
  {
    id: 't0_off_buckler',
    name: 'Harbor Buckler',
    slot: 'offhand',
    tier: 0,
    act: 'act1',
    rarity: 'common',
    classVariant: 'neutral',
    styleVariant: 2,
    minGearLevel: 1,
    maxGearLevel: 8,
    baseAtk: 10,
    baseDef: 14,
    baseHp: 0,
    baseSpd: 0,
    lore: 'Riveted oak and harbor-iron targe carried by Pelagos dockwardens against coastal raids.',
    dropSource: 'Prologue · Stages 1-1 to 3-1 & Smithy',
  },
  {
    id: 't0_off_targe',
    name: 'Tidewatch Targe',
    slot: 'offhand',
    tier: 0,
    act: 'act1',
    rarity: 'uncommon',
    classVariant: 'neutral',
    styleVariant: 3,
    minGearLevel: 4,
    maxGearLevel: 12,
    baseAtk: 13,
    baseDef: 18,
    baseHp: 0,
    baseSpd: 0,
    lore: 'Banded steel-rimmed shield painted in turquoise sea-beacon stripes.',
    dropSource: 'Prologue · Stage Clears, Outposts & Smithy',
  },
  {
    id: 't0_off_aegis',
    name: 'Aegis Kite Shield',
    slot: 'offhand',
    tier: 0,
    act: 'act1',
    rarity: 'rare',
    classVariant: 'swordsman',
    styleVariant: 1,
    minGearLevel: 8,
    maxGearLevel: 15,
    baseAtk: 16,
    baseDef: 24,
    baseHp: 0,
    baseSpd: 0,
    lore: 'Towering kite shield emblazoned with the Vanguard crest, built to weather siegebreaker blows.',
    dropSource: 'Prologue · Boss Trials & Rare Chests',
  },
  {
    id: 't0_off_grimoire',
    name: 'Sapphire Grimoire',
    slot: 'offhand',
    tier: 0,
    act: 'act1',
    rarity: 'rare',
    classVariant: 'mage',
    styleVariant: 0,
    minGearLevel: 8,
    maxGearLevel: 15,
    baseAtk: 20,
    baseDef: 20,
    baseHp: 0,
    baseSpd: 0,
    lore: 'Azure-bound spellcodex inscribed with First Tide runes that orbit its wielder in battle.',
    dropSource: 'Prologue · Boss Trials & Rare Chests',
  },

  // HELMS (T0)
  {
    id: 't0_hlm_hood',
    name: 'Sailor Hood',
    slot: 'helm',
    tier: 0,
    act: 'act1',
    rarity: 'common',
    classVariant: 'neutral',
    styleVariant: 2,
    minGearLevel: 1,
    maxGearLevel: 8,
    baseAtk: 0,
    baseDef: 12,
    baseHp: 85,
    baseSpd: 0,
    lore: 'Sturdy storm-cloth hood and leather cowl favored along Mistwatch cliffs and Valenport quays.',
    dropSource: 'Prologue · Stages 1-1 to 3-1 & Smithy',
  },
  {
    id: 't0_hlm_sallet',
    name: 'Aqueduct Sallet',
    slot: 'helm',
    tier: 0,
    act: 'act1',
    rarity: 'uncommon',
    classVariant: 'neutral',
    styleVariant: 3,
    minGearLevel: 4,
    maxGearLevel: 12,
    baseAtk: 0,
    baseDef: 16,
    baseHp: 110,
    baseSpd: 0,
    lore: 'Open-faced bridge guard sallet brushed with salt-resistant brass.',
    dropSource: 'Prologue · Stage Clears, Outposts & Smithy',
  },
  {
    id: 't0_hlm_visor',
    name: 'Vanguard Visor',
    slot: 'helm',
    tier: 0,
    act: 'act1',
    rarity: 'rare',
    classVariant: 'swordsman',
    styleVariant: 1,
    minGearLevel: 8,
    maxGearLevel: 15,
    baseAtk: 0,
    baseDef: 21,
    baseHp: 145,
    baseSpd: 0,
    lore: 'Plumed steel bascinet with an angular brow guard forged for front-line vanguard captains.',
    dropSource: 'Prologue · Boss Trials & Rare Chests',
  },
  {
    id: 't0_hlm_circlet',
    name: 'Skywing Circlet',
    slot: 'helm',
    tier: 0,
    act: 'act1',
    rarity: 'rare',
    classVariant: 'mage',
    styleVariant: 0,
    minGearLevel: 8,
    maxGearLevel: 15,
    baseAtk: 0,
    baseDef: 18,
    baseHp: 128,
    baseSpd: 0,
    lore: 'Winged silver circlet set with a sky-gem that sharpens arcane clarity during long sieges.',
    dropSource: 'Prologue · Boss Trials & Rare Chests',
  },

  // ARMOR (T0)
  {
    id: 't0_arm_doublet',
    name: 'Linen Doublet',
    slot: 'armor',
    tier: 0,
    act: 'act1',
    rarity: 'common',
    classVariant: 'neutral',
    styleVariant: 2,
    minGearLevel: 1,
    maxGearLevel: 8,
    baseAtk: 0,
    baseDef: 22,
    baseHp: 140,
    baseSpd: 0,
    lore: 'Layered quilted linen reinforced with brass buckles for agile travel between settlements.',
    dropSource: 'Prologue · Stages 1-1 to 3-1 & Smithy',
  },
  {
    id: 't0_arm_jerkin',
    name: 'Vanguard Jerkin',
    slot: 'armor',
    tier: 0,
    act: 'act1',
    rarity: 'uncommon',
    classVariant: 'neutral',
    styleVariant: 3,
    minGearLevel: 4,
    maxGearLevel: 12,
    baseAtk: 0,
    baseDef: 28,
    baseHp: 180,
    baseSpd: 0,
    lore: 'Studded sea-leather vest lined with chain links to blunt stray blades.',
    dropSource: 'Prologue · Stage Clears, Outposts & Smithy',
  },
  {
    id: 't0_arm_brigandine',
    name: 'Noble Brigandine',
    slot: 'armor',
    tier: 0,
    act: 'act1',
    rarity: 'rare',
    classVariant: 'swordsman',
    styleVariant: 1,
    minGearLevel: 8,
    maxGearLevel: 15,
    baseAtk: 0,
    baseDef: 38,
    baseHp: 238,
    baseSpd: 0,
    lore: 'Articulated silver brigandine worn over a crimson surcoat by defenders of the Golden Horn.',
    dropSource: 'Prologue · Boss Trials & Rare Chests',
  },
  {
    id: 't0_arm_robe',
    name: 'Cloudweaver Robe',
    slot: 'armor',
    tier: 0,
    act: 'act1',
    rarity: 'rare',
    classVariant: 'mage',
    styleVariant: 0,
    minGearLevel: 8,
    maxGearLevel: 15,
    baseAtk: 0,
    baseDef: 32,
    baseHp: 208,
    baseSpd: 0,
    lore: 'Silk-woven mantle threaded with astral filaments that deflect incoming elemental strikes.',
    dropSource: 'Prologue · Boss Trials & Rare Chests',
  },

  // BOOTS (T0)
  {
    id: 't0_bts_dock',
    name: 'Dock Boots',
    slot: 'boots',
    tier: 0,
    act: 'act1',
    rarity: 'common',
    classVariant: 'neutral',
    styleVariant: 2,
    minGearLevel: 1,
    maxGearLevel: 8,
    baseAtk: 0,
    baseDef: 0,
    baseHp: 65,
    baseSpd: 22,
    lore: 'Tar-sealed leather boots made to keep footing steady on slick harbor flagstones.',
    dropSource: 'Prologue · Stages 1-1 to 3-1 & Smithy',
  },
  {
    id: 't0_bts_cobble',
    name: 'Cobble Striders',
    slot: 'boots',
    tier: 0,
    act: 'act1',
    rarity: 'uncommon',
    classVariant: 'neutral',
    styleVariant: 3,
    minGearLevel: 4,
    maxGearLevel: 12,
    baseAtk: 0,
    baseDef: 0,
    baseHp: 84,
    baseSpd: 28,
    lore: 'Supple calfskin courier boots reinforced at heel and toe for swift marches.',
    dropSource: 'Prologue · Stage Clears, Outposts & Smithy',
  },
  {
    id: 't0_bts_greaves',
    name: 'Meadow Greaves',
    slot: 'boots',
    tier: 0,
    act: 'act1',
    rarity: 'rare',
    classVariant: 'swordsman',
    styleVariant: 1,
    minGearLevel: 8,
    maxGearLevel: 15,
    baseAtk: 0,
    baseDef: 0,
    baseHp: 110,
    baseSpd: 33,
    lore: 'Iron-shod greaves padded for rapid charges across broken bridges and stone courtyards.',
    dropSource: 'Prologue · Boss Trials & Rare Chests',
  },
  {
    id: 't0_bts_cobalt',
    name: 'Cobalt Striders',
    slot: 'boots',
    tier: 0,
    act: 'act1',
    rarity: 'rare',
    classVariant: 'mage',
    styleVariant: 0,
    minGearLevel: 8,
    maxGearLevel: 15,
    baseAtk: 0,
    baseDef: 0,
    baseHp: 96,
    baseSpd: 37,
    lore: 'Feather-trimmed cobalt boots enchanted with a gentle gale step for swift spellcasting.',
    dropSource: 'Prologue · Boss Trials & Rare Chests',
  },

  // ==================== T1 · CHAPTER 1 (PELAGOS · Rare→Legendary, Cap Lv.30) ====================
  // WEAPONS (T1)
  {
    id: 't1_wpn_pike',
    name: 'Pelagic Mariner Pike',
    slot: 'weapon',
    tier: 1,
    act: 'act1',
    rarity: 'common',
    classVariant: 'neutral',
    styleVariant: 2,
    minGearLevel: 10,
    maxGearLevel: 18,
    legacyArchived: true,
    baseAtk: 38,
    baseDef: 0,
    baseHp: 0,
    baseSpd: 14,
    lore: 'Salt-tempered iron pike issued to Pelagos harbor regulars guarding reclaimed sea-walls.',
    dropSource: 'Legacy Chapter 1 Archive',
  },
  {
    id: 't1_wpn_harpoon',
    name: 'Reef-Iron Glaive',
    slot: 'weapon',
    tier: 1,
    act: 'act1',
    rarity: 'uncommon',
    classVariant: 'neutral',
    styleVariant: 3,
    minGearLevel: 12,
    maxGearLevel: 20,
    legacyArchived: true,
    baseAtk: 47,
    baseDef: 0,
    baseHp: 0,
    baseSpd: 16,
    lore: 'Barbed brass-and-steel sea glaive forged to pierce coral carapaces and corsair mail.',
    dropSource: 'Legacy Chapter 1 Archive',
  },
  {
    id: 't1_wpn_cutlass',
    name: 'Tempest Cutlass',
    slot: 'weapon',
    tier: 1,
    act: 'act1',
    rarity: 'rare',
    classVariant: 'neutral',
    styleVariant: 4,
    minGearLevel: 12,
    maxGearLevel: 26,
    baseAtk: 56,
    baseDef: 0,
    baseHp: 0,
    baseSpd: 18,
    lore: 'Curved sea-steel saber forged for Chapter 1 maritime expeditions beyond Pelagos.',
    dropSource: 'Chapter 1 · Pelagos Story, Cathedral & Frostcrown',
  },
  {
    id: 't1_wpn_claymore',
    name: 'Solstice Claymore',
    slot: 'weapon',
    tier: 1,
    act: 'act1',
    rarity: 'epic',
    classVariant: 'swordsman',
    styleVariant: 5,
    minGearLevel: 18,
    maxGearLevel: 28,
    baseAtk: 74,
    baseDef: 0,
    baseHp: 0,
    baseSpd: 20,
    lore: 'Two-handed solar blade whose tempered fuller hums with ember heat on every cleave.',
    dropSource: 'Chapter 1 · Elite Trials, Cathedral F21+ & Frostcrown',
  },
  {
    id: 't1_wpn_astralrod',
    name: 'Astral Spire Scepter',
    slot: 'weapon',
    tier: 1,
    act: 'act1',
    rarity: 'epic',
    classVariant: 'mage',
    styleVariant: 6,
    minGearLevel: 18,
    maxGearLevel: 28,
    baseAtk: 82,
    baseDef: 0,
    baseHp: 0,
    baseSpd: 24,
    lore: 'Crystalline frost-and-starlight rod channeling high-tier elemental invocations.',
    dropSource: 'Chapter 1 · Elite Trials, Cathedral F21+ & Frostcrown',
  },
  {
    id: 't1_wpn_dawnblade',
    name: 'Sovereign Dawnblade',
    slot: 'weapon',
    tier: 1,
    act: 'act1',
    rarity: 'legendary',
    classVariant: 'swordsman',
    styleVariant: 7,
    minGearLevel: 30,
    maxGearLevel: 30,
    lockedGearLevel: 30,
    baseAtk: 98,
    baseDef: 0,
    baseHp: 0,
    baseSpd: 24,
    lore: 'Ancient sunlit greatsword locked at Act I’s Lv.30 apex with a bonus substat seal.',
    dropSource: 'Frostcrown Spire (Normal/Hard) & Cathedral Milestones',
  },
  {
    id: 't1_wpn_celestia',
    name: 'Celestial Starwand',
    slot: 'weapon',
    tier: 1,
    act: 'act1',
    rarity: 'legendary',
    classVariant: 'mage',
    styleVariant: 8,
    minGearLevel: 30,
    maxGearLevel: 30,
    lockedGearLevel: 30,
    baseAtk: 108,
    baseDef: 0,
    baseHp: 0,
    baseSpd: 28,
    lore: 'Astral-forged conduit locked at Act I’s Lv.30 apex, awakening bonus substats.',
    dropSource: 'Frostcrown Spire (Normal/Hard) & Cathedral Milestones',
  },

  // OFFHANDS (T1)
  {
    id: 't1_off_driftwood',
    name: 'Breakwater Roundshield',
    slot: 'offhand',
    tier: 1,
    act: 'act1',
    rarity: 'common',
    classVariant: 'neutral',
    styleVariant: 2,
    minGearLevel: 10,
    maxGearLevel: 18,
    legacyArchived: true,
    baseAtk: 15,
    baseDef: 21,
    baseHp: 0,
    baseSpd: 0,
    lore: 'Iron-banded cedar shield salvaged from Pelagos patrol cutters.',
    dropSource: 'Legacy Chapter 1 Archive',
  },
  {
    id: 't1_off_seaguard',
    name: 'Seawatch Heater Shield',
    slot: 'offhand',
    tier: 1,
    act: 'act1',
    rarity: 'uncommon',
    classVariant: 'neutral',
    styleVariant: 3,
    minGearLevel: 12,
    maxGearLevel: 20,
    legacyArchived: true,
    baseAtk: 18,
    baseDef: 25,
    baseHp: 0,
    baseSpd: 0,
    lore: 'Riveted bronze-edged guard carried by coastal garrison defenders.',
    dropSource: 'Legacy Chapter 1 Archive',
  },
  {
    id: 't1_off_coral',
    name: 'Coral Bulwark',
    slot: 'offhand',
    tier: 1,
    act: 'act1',
    rarity: 'rare',
    classVariant: 'neutral',
    styleVariant: 4,
    minGearLevel: 12,
    maxGearLevel: 26,
    baseAtk: 22,
    baseDef: 30,
    baseHp: 0,
    baseSpd: 0,
    lore: 'Calcified deep-reef shield stronger than iron yet light enough for agile parries.',
    dropSource: 'Chapter 1 · Pelagos Story, Cathedral & Frostcrown',
  },
  {
    id: 't1_off_lionwall',
    name: 'Lioncrest Tower Shield',
    slot: 'offhand',
    tier: 1,
    act: 'act1',
    rarity: 'epic',
    classVariant: 'swordsman',
    styleVariant: 5,
    minGearLevel: 18,
    maxGearLevel: 28,
    baseAtk: 28,
    baseDef: 42,
    baseHp: 0,
    baseSpd: 0,
    lore: 'Gilded fortress shield cast for vanguard champions holding Chapter 1 breaches.',
    dropSource: 'Chapter 1 · Elite Trials, Cathedral F21+ & Frostcrown',
  },
  {
    id: 't1_off_starcodex',
    name: "Siren's Star-Codex",
    slot: 'offhand',
    tier: 1,
    act: 'act1',
    rarity: 'epic',
    classVariant: 'mage',
    styleVariant: 6,
    minGearLevel: 18,
    maxGearLevel: 28,
    baseAtk: 36,
    baseDef: 34,
    baseHp: 0,
    baseSpd: 0,
    lore: 'Floating obsidian-and-sapphire tome bound with tide-silver clasps.',
    dropSource: 'Chapter 1 · Elite Trials, Cathedral F21+ & Frostcrown',
  },
  {
    id: 't1_off_aegis_sovereign',
    name: 'Dawnwall Bastion Shield',
    slot: 'offhand',
    tier: 1,
    act: 'act1',
    rarity: 'legendary',
    classVariant: 'swordsman',
    styleVariant: 7,
    minGearLevel: 30,
    maxGearLevel: 30,
    lockedGearLevel: 30,
    baseAtk: 38,
    baseDef: 58,
    baseHp: 0,
    baseSpd: 0,
    lore: 'Radiant sun-crest pavilion shield locked at Act I’s Lv.30 apex.',
    dropSource: 'Frostcrown Spire (Normal/Hard) & Cathedral Milestones',
  },
  {
    id: 't1_off_astral_lexicon',
    name: 'Celestial Tide-Lexicon',
    slot: 'offhand',
    tier: 1,
    act: 'act1',
    rarity: 'legendary',
    classVariant: 'mage',
    styleVariant: 8,
    minGearLevel: 30,
    maxGearLevel: 30,
    lockedGearLevel: 30,
    baseAtk: 48,
    baseDef: 46,
    baseHp: 0,
    baseSpd: 0,
    lore: 'Golden-ringed astral treatise locked at Act I’s Lv.30 apex with bonus substat seals.',
    dropSource: 'Frostcrown Spire (Normal/Hard) & Cathedral Milestones',
  },

  // HELMS (T1)
  {
    id: 't1_hlm_mariner',
    name: 'Mariner Coif',
    slot: 'helm',
    tier: 1,
    act: 'act1',
    rarity: 'common',
    classVariant: 'neutral',
    styleVariant: 2,
    minGearLevel: 10,
    maxGearLevel: 18,
    legacyArchived: true,
    baseAtk: 0,
    baseDef: 18,
    baseHp: 120,
    baseSpd: 0,
    lore: 'Salt-cured chain coif worn under woolen watch caps along windy piers.',
    dropSource: 'Legacy Chapter 1 Archive',
  },
  {
    id: 't1_hlm_seahelm',
    name: 'Tidecrest Barbute',
    slot: 'helm',
    tier: 1,
    act: 'act1',
    rarity: 'uncommon',
    classVariant: 'neutral',
    styleVariant: 3,
    minGearLevel: 12,
    maxGearLevel: 20,
    legacyArchived: true,
    baseAtk: 0,
    baseDef: 22,
    baseHp: 148,
    baseSpd: 0,
    lore: 'Fluted steel helm shaped to deflect salt-spray and corsair arrows.',
    dropSource: 'Legacy Chapter 1 Archive',
  },
  {
    id: 't1_hlm_galecrest',
    name: 'Gale-Crest Helm',
    slot: 'helm',
    tier: 1,
    act: 'act1',
    rarity: 'rare',
    classVariant: 'neutral',
    styleVariant: 4,
    minGearLevel: 12,
    maxGearLevel: 26,
    baseAtk: 0,
    baseDef: 26,
    baseHp: 175,
    baseSpd: 0,
    lore: 'Aerodynamic steel helm worn by Chapter 1 sky-scouts crossing storm ridges.',
    dropSource: 'Chapter 1 · Pelagos Story, Cathedral & Frostcrown',
  },
  {
    id: 't1_hlm_crimson',
    name: 'Crimson Plate Helm',
    slot: 'helm',
    tier: 1,
    act: 'act1',
    rarity: 'epic',
    classVariant: 'swordsman',
    styleVariant: 5,
    minGearLevel: 18,
    maxGearLevel: 28,
    baseAtk: 0,
    baseDef: 36,
    baseHp: 235,
    baseSpd: 0,
    lore: 'Horned scarlet-lacquered greathelm forged for frontline vanguard knights.',
    dropSource: 'Chapter 1 · Elite Trials, Cathedral F21+ & Frostcrown',
  },
  {
    id: 't1_hlm_diadem',
    name: 'Starlight Diadem',
    slot: 'helm',
    tier: 1,
    act: 'act1',
    rarity: 'epic',
    classVariant: 'mage',
    styleVariant: 6,
    minGearLevel: 18,
    maxGearLevel: 28,
    baseAtk: 0,
    baseDef: 30,
    baseHp: 205,
    baseSpd: 0,
    lore: 'Filigree platinum crown set with twin astral prisms to amplify mana flow.',
    dropSource: 'Chapter 1 · Elite Trials, Cathedral F21+ & Frostcrown',
  },
  {
    id: 't1_hlm_dawn_crown',
    name: 'Sovereign Dawn Greathelm',
    slot: 'helm',
    tier: 1,
    act: 'act1',
    rarity: 'legendary',
    classVariant: 'swordsman',
    styleVariant: 7,
    minGearLevel: 30,
    maxGearLevel: 30,
    lockedGearLevel: 30,
    baseAtk: 0,
    baseDef: 48,
    baseHp: 315,
    baseSpd: 0,
    lore: 'Sun-crowned vanguard helm locked at Act I’s Lv.30 apex.',
    dropSource: 'Frostcrown Spire (Normal/Hard) & Cathedral Milestones',
  },
  {
    id: 't1_hlm_celestial_halo',
    name: 'Celestial Star-Crown',
    slot: 'helm',
    tier: 1,
    act: 'act1',
    rarity: 'legendary',
    classVariant: 'mage',
    styleVariant: 8,
    minGearLevel: 30,
    maxGearLevel: 30,
    lockedGearLevel: 30,
    baseAtk: 0,
    baseDef: 40,
    baseHp: 275,
    baseSpd: 0,
    lore: 'Floating halo crown locked at Act I’s Lv.30 apex with First Tide starlight.',
    dropSource: 'Frostcrown Spire (Normal/Hard) & Cathedral Milestones',
  },

  // ARMOR (T1)
  {
    id: 't1_arm_corslet',
    name: 'Pelagos Ringmail',
    slot: 'armor',
    tier: 1,
    act: 'act1',
    rarity: 'common',
    classVariant: 'neutral',
    styleVariant: 2,
    minGearLevel: 10,
    maxGearLevel: 18,
    legacyArchived: true,
    baseAtk: 0,
    baseDef: 32,
    baseHp: 205,
    baseSpd: 0,
    lore: 'Oiled iron-ring hauberk issued to coastal escort squads.',
    dropSource: 'Legacy Chapter 1 Archive',
  },
  {
    id: 't1_arm_garrison',
    name: 'Harbor Cuirass',
    slot: 'armor',
    tier: 1,
    act: 'act1',
    rarity: 'uncommon',
    classVariant: 'neutral',
    styleVariant: 3,
    minGearLevel: 12,
    maxGearLevel: 20,
    legacyArchived: true,
    baseAtk: 0,
    baseDef: 39,
    baseHp: 245,
    baseSpd: 0,
    lore: 'Segmented breastplate lacquered against frost-wind and sea-salt.',
    dropSource: 'Legacy Chapter 1 Archive',
  },
  {
    id: 't1_arm_reefscale',
    name: 'Reefscale Hauberk',
    slot: 'armor',
    tier: 1,
    act: 'act1',
    rarity: 'rare',
    classVariant: 'neutral',
    styleVariant: 4,
    minGearLevel: 12,
    maxGearLevel: 26,
    baseAtk: 0,
    baseDef: 46,
    baseHp: 285,
    baseSpd: 0,
    lore: 'Overlapping sea-drake scale coat shrugging off arrows and cold salt.',
    dropSource: 'Chapter 1 · Pelagos Story, Cathedral & Frostcrown',
  },
  {
    id: 't1_arm_solstice',
    name: 'Solstice Plate Mail',
    slot: 'armor',
    tier: 1,
    act: 'act1',
    rarity: 'epic',
    classVariant: 'swordsman',
    styleVariant: 5,
    minGearLevel: 18,
    maxGearLevel: 28,
    baseAtk: 0,
    baseDef: 64,
    baseHp: 385,
    baseSpd: 0,
    lore: 'Sun-etched chestplate with reinforced pauldrons built for fortress assaults.',
    dropSource: 'Chapter 1 · Elite Trials, Cathedral F21+ & Frostcrown',
  },
  {
    id: 't1_arm_astral',
    name: 'Astral Vestments',
    slot: 'armor',
    tier: 1,
    act: 'act1',
    rarity: 'epic',
    classVariant: 'mage',
    styleVariant: 6,
    minGearLevel: 18,
    maxGearLevel: 28,
    baseAtk: 0,
    baseDef: 52,
    baseHp: 330,
    baseSpd: 0,
    lore: 'Layered midnight-silk vestments woven with shimmering constellation wards.',
    dropSource: 'Chapter 1 · Elite Trials, Cathedral F21+ & Frostcrown',
  },
  {
    id: 't1_arm_dawnplate',
    name: 'Sovereign Dawnplate',
    slot: 'armor',
    tier: 1,
    act: 'act1',
    rarity: 'legendary',
    classVariant: 'swordsman',
    styleVariant: 7,
    minGearLevel: 30,
    maxGearLevel: 30,
    lockedGearLevel: 30,
    baseAtk: 0,
    baseDef: 86,
    baseHp: 515,
    baseSpd: 0,
    lore: 'Gilded fortress armor locked at Act I’s Lv.30 apex.',
    dropSource: 'Frostcrown Spire (Normal/Hard) & Cathedral Milestones',
  },
  {
    id: 't1_arm_celestial_mantle',
    name: 'Celestial Star-Mantle',
    slot: 'armor',
    tier: 1,
    act: 'act1',
    rarity: 'legendary',
    classVariant: 'mage',
    styleVariant: 8,
    minGearLevel: 30,
    maxGearLevel: 30,
    lockedGearLevel: 30,
    baseAtk: 0,
    baseDef: 72,
    baseHp: 445,
    baseSpd: 0,
    lore: 'Astral-woven archmage mantle locked at Act I’s Lv.30 apex.',
    dropSource: 'Frostcrown Spire (Normal/Hard) & Cathedral Milestones',
  },

  // BOOTS (T1)
  {
    id: 't1_bts_deck',
    name: 'Seawall Boots',
    slot: 'boots',
    tier: 1,
    act: 'act1',
    rarity: 'common',
    classVariant: 'neutral',
    styleVariant: 2,
    minGearLevel: 10,
    maxGearLevel: 18,
    legacyArchived: true,
    baseAtk: 0,
    baseDef: 0,
    baseHp: 95,
    baseSpd: 32,
    lore: 'Hobnailed leather patrol boots built for wet stone breakwaters.',
    dropSource: 'Legacy Chapter 1 Archive',
  },
  {
    id: 't1_bts_skirmisher',
    name: 'Gale-Stitch Striders',
    slot: 'boots',
    tier: 1,
    act: 'act1',
    rarity: 'uncommon',
    classVariant: 'neutral',
    styleVariant: 3,
    minGearLevel: 12,
    maxGearLevel: 20,
    legacyArchived: true,
    baseAtk: 0,
    baseDef: 0,
    baseHp: 115,
    baseSpd: 37,
    lore: 'Supple ridge-runner boots braced with bronze ankle plates.',
    dropSource: 'Legacy Chapter 1 Archive',
  },
  {
    id: 't1_bts_windrunner',
    name: 'Windrunner Boots',
    slot: 'boots',
    tier: 1,
    act: 'act1',
    rarity: 'rare',
    classVariant: 'neutral',
    styleVariant: 4,
    minGearLevel: 12,
    maxGearLevel: 26,
    baseAtk: 0,
    baseDef: 0,
    baseHp: 135,
    baseSpd: 42,
    lore: 'Wing-stitched frontier boots crafted for swift flank maneuvers.',
    dropSource: 'Chapter 1 · Pelagos Story, Cathedral & Frostcrown',
  },
  {
    id: 't1_bts_sabatons',
    name: 'Titan Sabatons',
    slot: 'boots',
    tier: 1,
    act: 'act1',
    rarity: 'epic',
    classVariant: 'swordsman',
    styleVariant: 5,
    minGearLevel: 18,
    maxGearLevel: 28,
    baseAtk: 0,
    baseDef: 0,
    baseHp: 180,
    baseSpd: 48,
    lore: 'Articulated war-greaves with golden knee-cops that anchor devastating charges.',
    dropSource: 'Chapter 1 · Elite Trials, Cathedral F21+ & Frostcrown',
  },
  {
    id: 't1_bts_starstep',
    name: 'Starstep Slippers',
    slot: 'boots',
    tier: 1,
    act: 'act1',
    rarity: 'epic',
    classVariant: 'mage',
    styleVariant: 6,
    minGearLevel: 18,
    maxGearLevel: 28,
    baseAtk: 0,
    baseDef: 0,
    baseHp: 155,
    baseSpd: 56,
    lore: 'Weightless indigo boots inlaid with silver stardust that glide across any terrain.',
    dropSource: 'Chapter 1 · Elite Trials, Cathedral F21+ & Frostcrown',
  },
  {
    id: 't1_bts_dawn_greaves',
    name: 'Sovereign Dawn Greaves',
    slot: 'boots',
    tier: 1,
    act: 'act1',
    rarity: 'legendary',
    classVariant: 'swordsman',
    styleVariant: 7,
    minGearLevel: 30,
    maxGearLevel: 30,
    lockedGearLevel: 30,
    baseAtk: 0,
    baseDef: 0,
    baseHp: 240,
    baseSpd: 58,
    lore: 'Sun-forged champion greaves locked at Act I’s Lv.30 apex.',
    dropSource: 'Frostcrown Spire (Normal/Hard) & Cathedral Milestones',
  },
  {
    id: 't1_bts_celestial_treads',
    name: 'Celestial Star-Treads',
    slot: 'boots',
    tier: 1,
    act: 'act1',
    rarity: 'legendary',
    classVariant: 'mage',
    styleVariant: 8,
    minGearLevel: 30,
    maxGearLevel: 30,
    lockedGearLevel: 30,
    baseAtk: 0,
    baseDef: 0,
    baseHp: 210,
    baseSpd: 68,
    lore: 'Hovering astral slippers locked at Act I’s Lv.30 apex.',
    dropSource: 'Frostcrown Spire (Normal/Hard) & Cathedral Milestones',
  },

  // ==================== T2 · ACT II TERRAVORA (Lv.31–75 · 50 Items) ====================
  // 1) T2 RARE — SANDSTONE / CANYON SET (Neutral, Scaling Lv.31–72)
  {
    id: 't2_wpn_sandstone',
    name: 'Sandstone Crescent Glaive',
    slot: 'weapon',
    tier: 2,
    act: 'act2',
    rarity: 'rare',
    classVariant: 'neutral',
    styleVariant: 9,
    setId: 't2_rare',
    minGearLevel: 31,
    maxGearLevel: 72,
    baseAtk: 106,
    baseDef: 0,
    baseHp: 0,
    baseSpd: 27,
    lore: 'Sun-baked ochre bronze polearm balanced for canyon skirmishes and arcane channeling.',
    dropSource: 'Terravora · Story Fights, Deep Mines & All Dungeons',
  },
  {
    id: 't2_off_sandstone',
    name: 'Canyon Basalt Targe',
    slot: 'offhand',
    tier: 2,
    act: 'act2',
    rarity: 'rare',
    classVariant: 'neutral',
    styleVariant: 9,
    setId: 't2_rare',
    minGearLevel: 31,
    maxGearLevel: 72,
    baseAtk: 45,
    baseDef: 54,
    baseHp: 0,
    baseSpd: 0,
    lore: 'Layered basalt-and-sandstone buckler ringed with copper quarry bands.',
    dropSource: 'Terravora · Story Fights, Deep Mines & All Dungeons',
  },
  {
    id: 't2_hlm_sandstone',
    name: 'Dune-Strider Casque',
    slot: 'helm',
    tier: 2,
    act: 'act2',
    rarity: 'rare',
    classVariant: 'neutral',
    styleVariant: 9,
    setId: 't2_rare',
    minGearLevel: 31,
    maxGearLevel: 72,
    baseAtk: 0,
    baseDef: 46,
    baseHp: 308,
    baseSpd: 0,
    lore: 'Sandstone-visored open casque shielded against canyon dust storms.',
    dropSource: 'Terravora · Story Fights, Deep Mines & All Dungeons',
  },
  {
    id: 't2_arm_sandstone',
    name: 'Ochre Lamellar Coat',
    slot: 'armor',
    tier: 2,
    act: 'act2',
    rarity: 'rare',
    classVariant: 'neutral',
    styleVariant: 9,
    setId: 't2_rare',
    minGearLevel: 31,
    maxGearLevel: 72,
    baseAtk: 0,
    baseDef: 82,
    baseHp: 500,
    baseSpd: 0,
    lore: 'Laced terracotta scale coat favored by Terravora strait rangers.',
    dropSource: 'Terravora · Story Fights, Deep Mines & All Dungeons',
  },
  {
    id: 't2_bts_sandstone',
    name: 'Canyon-Tread Boots',
    slot: 'boots',
    tier: 2,
    act: 'act2',
    rarity: 'rare',
    classVariant: 'neutral',
    styleVariant: 9,
    setId: 't2_rare',
    minGearLevel: 31,
    maxGearLevel: 72,
    baseAtk: 0,
    baseDef: 0,
    baseHp: 234,
    baseSpd: 66,
    lore: 'Split-sole quarry boots built to grip steep limestone ledges.',
    dropSource: 'Terravora · Story Fights, Deep Mines & All Dungeons',
  },

  // 2) T2 EPIC — IRONVEIN / QUARRY SET (Neutral, Scaling Lv.38–74)
  {
    id: 't2_wpn_ironvein',
    name: 'Ironvein Earth-Halberd',
    slot: 'weapon',
    tier: 2,
    act: 'act2',
    rarity: 'epic',
    classVariant: 'neutral',
    styleVariant: 10,
    setId: 't2_epic',
    minGearLevel: 38,
    maxGearLevel: 74,
    baseAtk: 117,
    baseDef: 0,
    baseHp: 0,
    baseSpd: 30,
    lore: 'Heavy amber-veined quarry halberd capable of splitting stone construct plating.',
    dropSource: 'Terravora · Mid/Late Fights, Deep Mines & Dungeons 1–3',
  },
  {
    id: 't2_off_ironvein',
    name: 'Quarry Crucible Guard',
    slot: 'offhand',
    tier: 2,
    act: 'act2',
    rarity: 'epic',
    classVariant: 'neutral',
    styleVariant: 10,
    setId: 't2_epic',
    minGearLevel: 38,
    maxGearLevel: 74,
    baseAtk: 49,
    baseDef: 59,
    baseHp: 0,
    baseSpd: 0,
    lore: 'Smelted iron-and-quartz focus shield forged inside Ironroot’s artisan ring.',
    dropSource: 'Terravora · Mid/Late Fights, Deep Mines & Dungeons 1–3',
  },
  {
    id: 't2_hlm_ironvein',
    name: 'Quarry-Forged Barbute',
    slot: 'helm',
    tier: 2,
    act: 'act2',
    rarity: 'epic',
    classVariant: 'neutral',
    styleVariant: 10,
    setId: 't2_epic',
    minGearLevel: 38,
    maxGearLevel: 74,
    baseAtk: 0,
    baseDef: 50,
    baseHp: 338,
    baseSpd: 0,
    lore: 'Reinforced ironvein barbute inlaid with glowing earthstone channels.',
    dropSource: 'Terravora · Mid/Late Fights, Deep Mines & Dungeons 1–3',
  },
  {
    id: 't2_arm_ironvein',
    name: 'Ironvein Brigandine',
    slot: 'armor',
    tier: 2,
    act: 'act2',
    rarity: 'epic',
    classVariant: 'neutral',
    styleVariant: 10,
    setId: 't2_epic',
    minGearLevel: 38,
    maxGearLevel: 74,
    baseAtk: 0,
    baseDef: 90,
    baseHp: 548,
    baseSpd: 0,
    lore: 'Tempered quarry-steel breastplate layered over amber-threaded mail.',
    dropSource: 'Terravora · Mid/Late Fights, Deep Mines & Dungeons 1–3',
  },
  {
    id: 't2_bts_ironvein',
    name: 'Granite-Strider Greaves',
    slot: 'boots',
    tier: 2,
    act: 'act2',
    rarity: 'epic',
    classVariant: 'neutral',
    styleVariant: 10,
    setId: 't2_epic',
    minGearLevel: 38,
    maxGearLevel: 74,
    baseAtk: 0,
    baseDef: 0,
    baseHp: 256,
    baseSpd: 72,
    lore: 'Weighted bronze-and-iron greaves engineered for steady seismic footing.',
    dropSource: 'Terravora · Mid/Late Fights, Deep Mines & Dungeons 1–3',
  },

  // 3A) T2 LEGENDARY SET 1A — MAGE (Sun-Stone Hierophant, Scaling Lv.38–52)
  {
    id: 't2_wpn_sunstone_mage',
    name: 'Sun-Stone Hierophant Scepter',
    slot: 'weapon',
    tier: 2,
    act: 'act2',
    rarity: 'legendary',
    classVariant: 'mage',
    styleVariant: 11,
    setId: 't2_leg_1',
    minGearLevel: 38,
    maxGearLevel: 52,
    baseAtk: 121,
    baseDef: 0,
    baseHp: 0,
    baseSpd: 31,
    lore: 'Golden pyramid rod crowned with an amber sun-disk from Terravora’s early desert sanctums.',
    dropSource: 'Dungeon 1 (Sun-Stone Pyramid), Terravora II-1–II-8 & Mines Sub-1–35',
  },
  {
    id: 't2_off_sunstone_mage',
    name: 'Pyramid Obelisk Tablet',
    slot: 'offhand',
    tier: 2,
    act: 'act2',
    rarity: 'legendary',
    classVariant: 'mage',
    styleVariant: 11,
    setId: 't2_leg_1',
    minGearLevel: 38,
    maxGearLevel: 52,
    baseAtk: 54,
    baseDef: 52,
    baseHp: 0,
    baseSpd: 0,
    lore: 'Floating sandstone stele carved with Hierophant sun-sigils.',
    dropSource: 'Dungeon 1 (Sun-Stone Pyramid), Terravora II-1–II-8 & Mines Sub-1–35',
  },
  {
    id: 't2_hlm_sunstone_mage',
    name: 'Hierophant Sun-Crest',
    slot: 'helm',
    tier: 2,
    act: 'act2',
    rarity: 'legendary',
    classVariant: 'mage',
    styleVariant: 11,
    setId: 't2_leg_1',
    minGearLevel: 38,
    maxGearLevel: 52,
    baseAtk: 0,
    baseDef: 45,
    baseHp: 308,
    baseSpd: 0,
    lore: 'Winged amber-and-gold diadem worn by Sun-Stone Pyramid spell-keepers.',
    dropSource: 'Dungeon 1 (Sun-Stone Pyramid), Terravora II-1–II-8 & Mines Sub-1–35',
  },
  {
    id: 't2_arm_sunstone_mage',
    name: 'Hierophant Solar Vestments',
    slot: 'armor',
    tier: 2,
    act: 'act2',
    rarity: 'legendary',
    classVariant: 'mage',
    styleVariant: 11,
    setId: 't2_leg_1',
    minGearLevel: 38,
    maxGearLevel: 52,
    baseAtk: 0,
    baseDef: 81,
    baseHp: 498,
    baseSpd: 0,
    lore: 'Sun-bleached linen and gold filigree mantle humming with sandstone wards.',
    dropSource: 'Dungeon 1 (Sun-Stone Pyramid), Terravora II-1–II-8 & Mines Sub-1–35',
  },
  {
    id: 't2_bts_sunstone_mage',
    name: 'Hierophant Sandstone Treads',
    slot: 'boots',
    tier: 2,
    act: 'act2',
    rarity: 'legendary',
    classVariant: 'mage',
    styleVariant: 11,
    setId: 't2_leg_1',
    minGearLevel: 38,
    maxGearLevel: 52,
    baseAtk: 0,
    baseDef: 0,
    baseHp: 235,
    baseSpd: 76,
    lore: 'Gilded pyramid sandals carried aloft by warm thermal currents.',
    dropSource: 'Dungeon 1 (Sun-Stone Pyramid), Terravora II-1–II-8 & Mines Sub-1–35',
  },

  // 3B) T2 LEGENDARY SET 1B — SWORDSMAN (Sun-Stone Phalanx, Scaling Lv.38–52)
  {
    id: 't2_wpn_sunstone_war',
    name: 'Sun-Stone Khopesh',
    slot: 'weapon',
    tier: 2,
    act: 'act2',
    rarity: 'legendary',
    classVariant: 'swordsman',
    styleVariant: 12,
    setId: 't2_leg_1',
    minGearLevel: 38,
    maxGearLevel: 52,
    baseAtk: 110,
    baseDef: 0,
    baseHp: 0,
    baseSpd: 27,
    lore: 'Curved bronze-and-sunstone warblade forged to cleave through pyramid monolith guards.',
    dropSource: 'Dungeon 1 (Sun-Stone Pyramid), Terravora II-1–II-8 & Mines Sub-1–35',
  },
  {
    id: 't2_off_sunstone_war',
    name: 'Phalanx Monolith Pavise',
    slot: 'offhand',
    tier: 2,
    act: 'act2',
    rarity: 'legendary',
    classVariant: 'swordsman',
    styleVariant: 12,
    setId: 't2_leg_1',
    minGearLevel: 38,
    maxGearLevel: 52,
    baseAtk: 43,
    baseDef: 65,
    baseHp: 0,
    baseSpd: 0,
    lore: 'Towering sandstone-ribbed bronze pavise bearing the scarab-sun crest.',
    dropSource: 'Dungeon 1 (Sun-Stone Pyramid), Terravora II-1–II-8 & Mines Sub-1–35',
  },
  {
    id: 't2_hlm_sunstone_war',
    name: 'Phalanx Bronze Greathelm',
    slot: 'helm',
    tier: 2,
    act: 'act2',
    rarity: 'legendary',
    classVariant: 'swordsman',
    styleVariant: 12,
    setId: 't2_leg_1',
    minGearLevel: 38,
    maxGearLevel: 52,
    baseAtk: 0,
    baseDef: 54,
    baseHp: 353,
    baseSpd: 0,
    lore: 'Jackal-crested bronze warhelm battered clean by gorge sandstorms.',
    dropSource: 'Dungeon 1 (Sun-Stone Pyramid), Terravora II-1–II-8 & Mines Sub-1–35',
  },
  {
    id: 't2_arm_sunstone_war',
    name: 'Phalanx Sandstone Cuirass',
    slot: 'armor',
    tier: 2,
    act: 'act2',
    rarity: 'legendary',
    classVariant: 'swordsman',
    styleVariant: 12,
    setId: 't2_leg_1',
    minGearLevel: 38,
    maxGearLevel: 52,
    baseAtk: 0,
    baseDef: 96,
    baseHp: 577,
    baseSpd: 0,
    lore: 'Segmented sun-bronze scale plate built for Pyramid vanguard breaches.',
    dropSource: 'Dungeon 1 (Sun-Stone Pyramid), Terravora II-1–II-8 & Mines Sub-1–35',
  },
  {
    id: 't2_bts_sunstone_war',
    name: 'Phalanx Sun-Iron Sabatons',
    slot: 'boots',
    tier: 2,
    act: 'act2',
    rarity: 'legendary',
    classVariant: 'swordsman',
    styleVariant: 12,
    setId: 't2_leg_1',
    minGearLevel: 38,
    maxGearLevel: 52,
    baseAtk: 0,
    baseDef: 0,
    baseHp: 269,
    baseSpd: 65,
    lore: 'Heavy bronze-plated greaves that anchor frontline charges on shifting dunes.',
    dropSource: 'Dungeon 1 (Sun-Stone Pyramid), Terravora II-1–II-8 & Mines Sub-1–35',
  },

  // 4A) T2 LEGENDARY SET 2A — MAGE (Jade-Fault Arcanist, Scaling Lv.54–72, NO Dungeons)
  {
    id: 't2_wpn_jade_mage',
    name: 'Jade-Fault Arcanist Rod',
    slot: 'weapon',
    tier: 2,
    act: 'act2',
    rarity: 'legendary',
    classVariant: 'mage',
    styleVariant: 13,
    setId: 't2_leg_2',
    minGearLevel: 54,
    maxGearLevel: 72,
    baseAtk: 130,
    baseDef: 0,
    baseHp: 0,
    baseSpd: 34,
    lore: 'Emerald fault-crystal focus rod tuned to Terravora’s deepest tectonic ley-lines; at Lv.68–72 it surpasses Mythic Set 1.',
    dropSource: 'Terravora 2nd Half (II-13 to II-25) & Deep Mines Sub-45–100 (No Dungeons)',
  },
  {
    id: 't2_off_jade_mage',
    name: 'Emerald Rift Grimoire',
    slot: 'offhand',
    tier: 2,
    act: 'act2',
    rarity: 'legendary',
    classVariant: 'mage',
    styleVariant: 13,
    setId: 't2_leg_2',
    minGearLevel: 54,
    maxGearLevel: 72,
    baseAtk: 58,
    baseDef: 55,
    baseHp: 0,
    baseSpd: 0,
    lore: 'Jade-plated arcane codex radiating stabilized fissure energy.',
    dropSource: 'Terravora 2nd Half (II-13 to II-25) & Deep Mines Sub-45–100 (No Dungeons)',
  },
  {
    id: 't2_hlm_jade_mage',
    name: 'Jade-Fault Diadem',
    slot: 'helm',
    tier: 2,
    act: 'act2',
    rarity: 'legendary',
    classVariant: 'mage',
    styleVariant: 13,
    setId: 't2_leg_2',
    minGearLevel: 54,
    maxGearLevel: 72,
    baseAtk: 0,
    baseDef: 48,
    baseHp: 330,
    baseSpd: 0,
    lore: 'Faceted emerald-jade crown amplifying arcane clarity across high-plateau battles.',
    dropSource: 'Terravora 2nd Half (II-13 to II-25) & Deep Mines Sub-45–100 (No Dungeons)',
  },
  {
    id: 't2_arm_jade_mage',
    name: 'Jade-Fault Arcane Robes',
    slot: 'armor',
    tier: 2,
    act: 'act2',
    rarity: 'legendary',
    classVariant: 'mage',
    styleVariant: 13,
    setId: 't2_leg_2',
    minGearLevel: 54,
    maxGearLevel: 72,
    baseAtk: 0,
    baseDef: 86,
    baseHp: 534,
    baseSpd: 0,
    lore: 'Deep-jade woven mantle reinforced with crystallized mineral-silk wards.',
    dropSource: 'Terravora 2nd Half (II-13 to II-25) & Deep Mines Sub-45–100 (No Dungeons)',
  },
  {
    id: 't2_bts_jade_mage',
    name: 'Jade-Fault Rift Slippers',
    slot: 'boots',
    tier: 2,
    act: 'act2',
    rarity: 'legendary',
    classVariant: 'mage',
    styleVariant: 13,
    setId: 't2_leg_2',
    minGearLevel: 54,
    maxGearLevel: 72,
    baseAtk: 0,
    baseDef: 0,
    baseHp: 252,
    baseSpd: 82,
    lore: 'Emerald-inlaid steppers gliding effortlessly over jagged basalt fractures.',
    dropSource: 'Terravora 2nd Half (II-13 to II-25) & Deep Mines Sub-45–100 (No Dungeons)',
  },

  // 4B) T2 LEGENDARY SET 2B — SWORDSMAN (Iron-Bastion Marshal, Scaling Lv.54–72, NO Dungeons)
  {
    id: 't2_wpn_bastion_war',
    name: 'Iron-Bastion Cleaver',
    slot: 'weapon',
    tier: 2,
    act: 'act2',
    rarity: 'legendary',
    classVariant: 'swordsman',
    styleVariant: 14,
    setId: 't2_leg_2',
    minGearLevel: 54,
    maxGearLevel: 72,
    baseAtk: 118,
    baseDef: 0,
    baseHp: 0,
    baseSpd: 29,
    lore: 'Colossal jade-edged citadel greatsword; at Lv.68–72 its raw edge outweighs Lv.60 Mythic Set 1.',
    dropSource: 'Terravora 2nd Half (II-13 to II-25) & Deep Mines Sub-45–100 (No Dungeons)',
  },
  {
    id: 't2_off_bastion_war',
    name: 'Bastion Rampart Tower-Shield',
    slot: 'offhand',
    tier: 2,
    act: 'act2',
    rarity: 'legendary',
    classVariant: 'swordsman',
    styleVariant: 14,
    setId: 't2_leg_2',
    minGearLevel: 54,
    maxGearLevel: 72,
    baseAtk: 46,
    baseDef: 70,
    baseHp: 0,
    baseSpd: 0,
    lore: 'Thick jade-and-steel citadel gate shield issued to Iron Bastion marshals.',
    dropSource: 'Terravora 2nd Half (II-13 to II-25) & Deep Mines Sub-45–100 (No Dungeons)',
  },
  {
    id: 't2_hlm_bastion_war',
    name: 'Bastion Marshal Visor',
    slot: 'helm',
    tier: 2,
    act: 'act2',
    rarity: 'legendary',
    classVariant: 'swordsman',
    styleVariant: 14,
    setId: 't2_leg_2',
    minGearLevel: 54,
    maxGearLevel: 72,
    baseAtk: 0,
    baseDef: 58,
    baseHp: 378,
    baseSpd: 0,
    lore: 'Jade-crested fortress helm forged inside Cragspire’s high foundries.',
    dropSource: 'Terravora 2nd Half (II-13 to II-25) & Deep Mines Sub-45–100 (No Dungeons)',
  },
  {
    id: 't2_arm_bastion_war',
    name: 'Bastion Siege-Plate',
    slot: 'armor',
    tier: 2,
    act: 'act2',
    rarity: 'legendary',
    classVariant: 'swordsman',
    styleVariant: 14,
    setId: 't2_leg_2',
    minGearLevel: 54,
    maxGearLevel: 72,
    baseAtk: 0,
    baseDef: 103,
    baseHp: 618,
    baseSpd: 0,
    lore: 'Layered jade-iron siege cuirass capable of halting basalt Titan blows.',
    dropSource: 'Terravora 2nd Half (II-13 to II-25) & Deep Mines Sub-45–100 (No Dungeons)',
  },
  {
    id: 't2_bts_bastion_war',
    name: 'Bastion Ironclad Greaves',
    slot: 'boots',
    tier: 2,
    act: 'act2',
    rarity: 'legendary',
    classVariant: 'swordsman',
    styleVariant: 14,
    setId: 't2_leg_2',
    minGearLevel: 54,
    maxGearLevel: 72,
    baseAtk: 0,
    baseDef: 0,
    baseHp: 288,
    baseSpd: 70,
    lore: 'Heavy emerald-trimmed war-greaves built for the eastern mesa push.',
    dropSource: 'Terravora 2nd Half (II-13 to II-25) & Deep Mines Sub-45–100 (No Dungeons)',
  },

  // 5A) T2 MYTHIC SET 1A — MAGE (Astral-Geode, LOCKED Lv.60 · Dungeon 2 Exclusive)
  {
    id: 't2_wpn_geode_mage',
    name: 'Astral-Geode Resonator',
    slot: 'weapon',
    tier: 2,
    act: 'act2',
    rarity: 'mythic',
    classVariant: 'mage',
    styleVariant: 15,
    setId: 't2_mythic_1',
    minGearLevel: 60,
    maxGearLevel: 60,
    lockedGearLevel: 60,
    baseAtk: 138,
    baseDef: 0,
    baseHp: 0,
    baseSpd: 36,
    lore: 'Amethyst-jade crystal stave locked at Lv.60 with dual Mythic substats; outclasses early Leg Set 2, overtaken by Lv.68–72 Leg Set 2.',
    dropSource: 'Dungeon 2 Only · Jade Fault Sanctum (Chance Drop)',
  },
  {
    id: 't2_off_geode_mage',
    name: 'Sanctum Prism Codex',
    slot: 'offhand',
    tier: 2,
    act: 'act2',
    rarity: 'mythic',
    classVariant: 'mage',
    styleVariant: 15,
    setId: 't2_mythic_1',
    minGearLevel: 60,
    maxGearLevel: 60,
    lockedGearLevel: 60,
    baseAtk: 61,
    baseDef: 59,
    baseHp: 0,
    baseSpd: 0,
    lore: 'Geode-bound crystalline treatise locked at Lv.60 with dual Mythic substats.',
    dropSource: 'Dungeon 2 Only · Jade Fault Sanctum (Chance Drop)',
  },
  {
    id: 't2_hlm_geode_mage',
    name: 'Astral-Geode Crown',
    slot: 'helm',
    tier: 2,
    act: 'act2',
    rarity: 'mythic',
    classVariant: 'mage',
    styleVariant: 15,
    setId: 't2_mythic_1',
    minGearLevel: 60,
    maxGearLevel: 60,
    lockedGearLevel: 60,
    baseAtk: 0,
    baseDef: 51,
    baseHp: 352,
    baseSpd: 0,
    lore: 'Violet crystal crown locked at Lv.60 mined from the heart of Jade Fault Sanctum.',
    dropSource: 'Dungeon 2 Only · Jade Fault Sanctum (Chance Drop)',
  },
  {
    id: 't2_arm_geode_mage',
    name: 'Astral-Geode Mantle',
    slot: 'armor',
    tier: 2,
    act: 'act2',
    rarity: 'mythic',
    classVariant: 'mage',
    styleVariant: 15,
    setId: 't2_mythic_1',
    minGearLevel: 60,
    maxGearLevel: 60,
    lockedGearLevel: 60,
    baseAtk: 0,
    baseDef: 92,
    baseHp: 570,
    baseSpd: 0,
    lore: 'Prismatic amethyst-veined mantle locked at Lv.60 with resonant ward-threads.',
    dropSource: 'Dungeon 2 Only · Jade Fault Sanctum (Chance Drop)',
  },
  {
    id: 't2_bts_geode_mage',
    name: 'Astral-Geode Striders',
    slot: 'boots',
    tier: 2,
    act: 'act2',
    rarity: 'mythic',
    classVariant: 'mage',
    styleVariant: 15,
    setId: 't2_mythic_1',
    minGearLevel: 60,
    maxGearLevel: 60,
    lockedGearLevel: 60,
    baseAtk: 0,
    baseDef: 0,
    baseHp: 269,
    baseSpd: 87,
    lore: 'Levitating geode boots locked at Lv.60 humming with Jade Fault resonance.',
    dropSource: 'Dungeon 2 Only · Jade Fault Sanctum (Chance Drop)',
  },

  // 5B) T2 MYTHIC SET 1B — SWORDSMAN (Slag-Monarch, LOCKED Lv.60 · Dungeon 2 Exclusive)
  {
    id: 't2_wpn_slag_war',
    name: 'Slag-Monarch Greatsword',
    slot: 'weapon',
    tier: 2,
    act: 'act2',
    rarity: 'mythic',
    classVariant: 'swordsman',
    styleVariant: 16,
    setId: 't2_mythic_1',
    minGearLevel: 60,
    maxGearLevel: 60,
    lockedGearLevel: 60,
    baseAtk: 125,
    baseDef: 0,
    baseHp: 0,
    baseSpd: 31,
    lore: 'Obsidian-amethyst greatsword locked at Lv.60; outclasses early Leg Set 2, overtaken by Lv.68–72 Leg Set 2.',
    dropSource: 'Dungeon 2 Only · Jade Fault Sanctum (Chance Drop)',
  },
  {
    id: 't2_off_slag_war',
    name: 'Slag-Monarch Bulwark',
    slot: 'offhand',
    tier: 2,
    act: 'act2',
    rarity: 'mythic',
    classVariant: 'swordsman',
    styleVariant: 16,
    setId: 't2_mythic_1',
    minGearLevel: 60,
    maxGearLevel: 60,
    lockedGearLevel: 60,
    baseAtk: 49,
    baseDef: 74,
    baseHp: 0,
    baseSpd: 0,
    lore: 'Crystalline slag-plate fortress shield locked at Lv.60.',
    dropSource: 'Dungeon 2 Only · Jade Fault Sanctum (Chance Drop)',
  },
  {
    id: 't2_hlm_slag_war',
    name: 'Slag-Monarch Horned Helm',
    slot: 'helm',
    tier: 2,
    act: 'act2',
    rarity: 'mythic',
    classVariant: 'swordsman',
    styleVariant: 16,
    setId: 't2_mythic_1',
    minGearLevel: 60,
    maxGearLevel: 60,
    lockedGearLevel: 60,
    baseAtk: 0,
    baseDef: 61,
    baseHp: 403,
    baseSpd: 0,
    lore: 'Monarch’s geode-horned greathelm locked at Lv.60.',
    dropSource: 'Dungeon 2 Only · Jade Fault Sanctum (Chance Drop)',
  },
  {
    id: 't2_arm_slag_war',
    name: 'Slag-Monarch Warplate',
    slot: 'armor',
    tier: 2,
    act: 'act2',
    rarity: 'mythic',
    classVariant: 'swordsman',
    styleVariant: 16,
    setId: 't2_mythic_1',
    minGearLevel: 60,
    maxGearLevel: 60,
    lockedGearLevel: 60,
    baseAtk: 0,
    baseDef: 110,
    baseHp: 659,
    baseSpd: 0,
    lore: 'Molten-violet crystal battleplate locked at Lv.60.',
    dropSource: 'Dungeon 2 Only · Jade Fault Sanctum (Chance Drop)',
  },
  {
    id: 't2_bts_slag_war',
    name: 'Slag-Monarch War-Greaves',
    slot: 'boots',
    tier: 2,
    act: 'act2',
    rarity: 'mythic',
    classVariant: 'swordsman',
    styleVariant: 16,
    setId: 't2_mythic_1',
    minGearLevel: 60,
    maxGearLevel: 60,
    lockedGearLevel: 60,
    baseAtk: 0,
    baseDef: 0,
    baseHp: 307,
    baseSpd: 74,
    lore: 'Spiked geode-steel greaves locked at Lv.60.',
    dropSource: 'Dungeon 2 Only · Jade Fault Sanctum (Chance Drop)',
  },

  // 6A) T2 MYTHIC SET 2A — MAGE (Solar-Eclipse, LOCKED Lv.75 MAX · Dungeon 3 Exclusive)
  {
    id: 't2_wpn_eclipse_mage',
    name: 'Solar-Eclipse Archstaff',
    slot: 'weapon',
    tier: 2,
    act: 'act2',
    rarity: 'mythic',
    classVariant: 'mage',
    styleVariant: 17,
    setId: 't2_mythic_2',
    minGearLevel: 75,
    maxGearLevel: 75,
    lockedGearLevel: 75,
    baseAtk: 149,
    baseDef: 0,
    baseHp: 0,
    baseSpd: 39,
    lore: 'Pinnacle Act II archstaff locked at Lv.75 MAX, forged inside the Obsidian Sunforge Core.',
    dropSource: 'Dungeon 3 Only · Obsidian Sunforge Core (100% on Insane)',
  },
  {
    id: 't2_off_eclipse_mage',
    name: 'Eclipse Sunforge Lexicon',
    slot: 'offhand',
    tier: 2,
    act: 'act2',
    rarity: 'mythic',
    classVariant: 'mage',
    styleVariant: 17,
    setId: 't2_mythic_2',
    minGearLevel: 75,
    maxGearLevel: 75,
    lockedGearLevel: 75,
    baseAtk: 66,
    baseDef: 63,
    baseHp: 0,
    baseSpd: 0,
    lore: 'Solar-core grimoire locked at Lv.75 MAX with blazing crimson-gold sigils.',
    dropSource: 'Dungeon 3 Only · Obsidian Sunforge Core (100% on Insane)',
  },
  {
    id: 't2_hlm_eclipse_mage',
    name: 'Solar-Eclipse Aureole',
    slot: 'helm',
    tier: 2,
    act: 'act2',
    rarity: 'mythic',
    classVariant: 'mage',
    styleVariant: 17,
    setId: 't2_mythic_2',
    minGearLevel: 75,
    maxGearLevel: 75,
    lockedGearLevel: 75,
    baseAtk: 0,
    baseDef: 55,
    baseHp: 380,
    baseSpd: 0,
    lore: 'Incandescent eclipse halo locked at Lv.75 MAX.',
    dropSource: 'Dungeon 3 Only · Obsidian Sunforge Core (100% on Insane)',
  },
  {
    id: 't2_arm_eclipse_mage',
    name: 'Solar-Eclipse Archrobe',
    slot: 'armor',
    tier: 2,
    act: 'act2',
    rarity: 'mythic',
    classVariant: 'mage',
    styleVariant: 17,
    setId: 't2_mythic_2',
    minGearLevel: 75,
    maxGearLevel: 75,
    lockedGearLevel: 75,
    baseAtk: 0,
    baseDef: 99,
    baseHp: 614,
    baseSpd: 0,
    lore: 'Obsidian-and-sunfire vestments locked at Lv.75 MAX, pinnacle mage armor of Terravora.',
    dropSource: 'Dungeon 3 Only · Obsidian Sunforge Core (100% on Insane)',
  },
  {
    id: 't2_bts_eclipse_mage',
    name: 'Solar-Eclipse Sky-Treads',
    slot: 'boots',
    tier: 2,
    act: 'act2',
    rarity: 'mythic',
    classVariant: 'mage',
    styleVariant: 17,
    setId: 't2_mythic_2',
    minGearLevel: 75,
    maxGearLevel: 75,
    lockedGearLevel: 75,
    baseAtk: 0,
    baseDef: 0,
    baseHp: 290,
    baseSpd: 94,
    lore: 'Sunfire-threaded levitation treads locked at Lv.75 MAX.',
    dropSource: 'Dungeon 3 Only · Obsidian Sunforge Core (100% on Insane)',
  },

  // 6B) T2 MYTHIC SET 2B — SWORDSMAN (Sunforged Titan, LOCKED Lv.75 MAX · Dungeon 3 Exclusive)
  {
    id: 't2_wpn_titan_war',
    name: 'Sunforged Titan Executioner',
    slot: 'weapon',
    tier: 2,
    act: 'act2',
    rarity: 'mythic',
    classVariant: 'swordsman',
    styleVariant: 18,
    setId: 't2_mythic_2',
    minGearLevel: 75,
    maxGearLevel: 75,
    lockedGearLevel: 75,
    baseAtk: 135,
    baseDef: 0,
    baseHp: 0,
    baseSpd: 33,
    lore: 'Pinnacle Act II Titan colossus blade locked at Lv.75 MAX, tempered in the Obsidian Sunforge Core.',
    dropSource: 'Dungeon 3 Only · Obsidian Sunforge Core (100% on Insane)',
  },
  {
    id: 't2_off_titan_war',
    name: 'Sunforged Titan Aegis',
    slot: 'offhand',
    tier: 2,
    act: 'act2',
    rarity: 'mythic',
    classVariant: 'swordsman',
    styleVariant: 18,
    setId: 't2_mythic_2',
    minGearLevel: 75,
    maxGearLevel: 75,
    lockedGearLevel: 75,
    baseAtk: 52,
    baseDef: 80,
    baseHp: 0,
    baseSpd: 0,
    lore: 'Unbreakable magma-gold bastion shield locked at Lv.75 MAX.',
    dropSource: 'Dungeon 3 Only · Obsidian Sunforge Core (100% on Insane)',
  },
  {
    id: 't2_hlm_titan_war',
    name: 'Sunforged Titan Greathelm',
    slot: 'helm',
    tier: 2,
    act: 'act2',
    rarity: 'mythic',
    classVariant: 'swordsman',
    styleVariant: 18,
    setId: 't2_mythic_2',
    minGearLevel: 75,
    maxGearLevel: 75,
    lockedGearLevel: 75,
    baseAtk: 0,
    baseDef: 66,
    baseHp: 435,
    baseSpd: 0,
    lore: 'Sunforged obsidian sovereign crown-helm locked at Lv.75 MAX.',
    dropSource: 'Dungeon 3 Only · Obsidian Sunforge Core (100% on Insane)',
  },
  {
    id: 't2_arm_titan_war',
    name: 'Sunforged Titan Colossus-Plate',
    slot: 'armor',
    tier: 2,
    act: 'act2',
    rarity: 'mythic',
    classVariant: 'swordsman',
    styleVariant: 18,
    setId: 't2_mythic_2',
    minGearLevel: 75,
    maxGearLevel: 75,
    lockedGearLevel: 75,
    baseAtk: 0,
    baseDef: 119,
    baseHp: 711,
    baseSpd: 0,
    lore: 'Molten-gold Titan warplate locked at Lv.75 MAX, pinnacle armor of Terravora.',
    dropSource: 'Dungeon 3 Only · Obsidian Sunforge Core (100% on Insane)',
  },
  {
    id: 't2_bts_titan_war',
    name: 'Sunforged Titan Vanguard-Greaves',
    slot: 'boots',
    tier: 2,
    act: 'act2',
    rarity: 'mythic',
    classVariant: 'swordsman',
    styleVariant: 18,
    setId: 't2_mythic_2',
    minGearLevel: 75,
    maxGearLevel: 75,
    lockedGearLevel: 75,
    baseAtk: 0,
    baseDef: 0,
    baseHp: 331,
    baseSpd: 80,
    lore: 'Sunforged Titan war-greaves locked at Lv.75 MAX.',
    dropSource: 'Dungeon 3 Only · Obsidian Sunforge Core (100% on Insane)',
  },
];

const SUBSTAT_POOL: { id: GearSubstatId; label: string; min: number; max: number }[] = [
  { id: 'critRate', label: 'Crit Rate', min: 3, max: 6 },
  { id: 'critDmg', label: 'Crit DMG', min: 8, max: 18 },
  { id: 'lightGain', label: 'Light Gain', min: 6, max: 14 },
];

function rollSubstats(rarity: Rarity): GearSubstat[] | undefined {
  if (!LEGENDARY_PLUS_RARITIES.includes(rarity)) return undefined;
  const count =
    rarity === 'legendary'
      ? 1
      : rarity === 'mythic' || rarity === 'ancient'
      ? 2
      : 3;
  const rarScale =
    rarity === 'unknown'
      ? 1.8
      : rarity === 'divine'
      ? 1.5
      : rarity === 'ancient'
      ? 1.3
      : rarity === 'mythic'
      ? 1.15
      : 1;
  const shuffled = [...SUBSTAT_POOL].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count).map((entry) => {
    const val = Math.round(
      (entry.min + Math.random() * (entry.max - entry.min)) * rarScale
    );
    return { id: entry.id, label: entry.label, value: val };
  });
}

export const SUBSTAT_REROLL_TOKEN_COST = 1;
export const SUBSTAT_REROLL_GOLD_COST = 120;

export function rerollGearSubstats(item: GearItem): GearItem {
  const nextSubs = rollSubstats(item.rarity);
  if (!nextSubs) return item;
  return {
    ...item,
    substats: nextSubs,
  };
}

export function rollGearLevelForEntry(
  entry: GearCatalogEntry,
  targetLevelHint?: number
): number {
  if (typeof entry.lockedGearLevel === 'number') {
    return entry.lockedGearLevel;
  }
  const minLv = entry.minGearLevel;
  const maxLv = entry.maxGearLevel;
  if (minLv >= maxLv) return minLv;
  if (typeof targetLevelHint === 'number' && Number.isFinite(targetLevelHint)) {
    const jitter = Math.floor(Math.random() * 5) - 2; // -2..+2
    return Math.max(minLv, Math.min(maxLv, Math.round(targetLevelHint + jitter)));
  }
  return minLv + Math.floor(Math.random() * (maxLv - minLv + 1));
}

export function createGearFromEntry(
  entry: GearCatalogEntry,
  targetLevelHint?: number
): GearItem {
  const gearLevel = rollGearLevelForEntry(entry, targetLevelHint);
  return {
    uid: `${entry.id}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    templateId: entry.id,
    name: entry.name,
    slot: entry.slot,
    tier: entry.tier,
    rarity: entry.rarity,
    classVariant: entry.classVariant,
    gearLevel,
    levelLocked: typeof entry.lockedGearLevel === 'number',
    setId: entry.setId,
    baseAtk: entry.baseAtk,
    baseDef: entry.baseDef,
    baseHp: entry.baseHp,
    baseSpd: entry.baseSpd,
    substats: rollSubstats(entry.rarity),
    styleVariant: entry.styleVariant,
  };
}

export function migrateLegacyGearItem(item: GearItem): GearItem {
  const entry =
    GEAR_CATALOG.find((e) => e.id === item.templateId) ??
    GEAR_CATALOG.find(
      (e) =>
        e.tier === (item.tier ?? 0) &&
        e.slot === item.slot &&
        e.rarity === item.rarity &&
        e.classVariant === item.classVariant
    );
  const resolvedLevel =
    typeof item.gearLevel === 'number' && Number.isFinite(item.gearLevel)
      ? typeof entry?.lockedGearLevel === 'number'
        ? entry.lockedGearLevel
        : entry
        ? Math.max(entry.minGearLevel, Math.min(entry.maxGearLevel, Math.round(item.gearLevel)))
        : Math.max(1, Math.round(item.gearLevel))
      : entry
      ? typeof entry.lockedGearLevel === 'number'
        ? entry.lockedGearLevel
        : Math.round((entry.minGearLevel + entry.maxGearLevel) / 2)
      : (item.tier ?? 0) === 0
      ? 8
      : (item.tier ?? 0) === 1
      ? item.rarity === 'legendary'
        ? 30
        : 20
      : 45;

  return {
    ...item,
    gearLevel: resolvedLevel,
    levelLocked:
      item.levelLocked ?? (typeof entry?.lockedGearLevel === 'number' || (item.tier === 1 && item.rarity === 'legendary')),
    setId: item.setId ?? entry?.setId,
  };
}

export function createGearItem(
  slot: EquipSlot,
  rarity: Rarity,
  _enhanceLevel = 1,
  classVariant: GearClassVariant = 'neutral',
  tier = 0,
  targetLevelHint?: number,
  setId?: string
): GearItem {
  const match =
    GEAR_CATALOG.find(
      (e) =>
        e.tier === tier &&
        e.slot === slot &&
        e.rarity === rarity &&
        e.classVariant === classVariant &&
        (!setId || e.setId === setId)
    ) ??
    GEAR_CATALOG.find(
      (e) =>
        e.tier === tier &&
        e.slot === slot &&
        e.rarity === rarity &&
        (!setId || e.setId === setId)
    ) ??
    GEAR_CATALOG.find(
      (e) => e.tier === tier && e.slot === slot && e.rarity === rarity
    ) ??
    GEAR_CATALOG.find((e) => e.slot === slot)!;

  return createGearFromEntry(match, targetLevelHint);
}

/**
 * Rolls a rarity from the given loot table and selects a matching non-archived item.
 */
export function rollLootFromTable(
  lootTable: Rarity[],
  slot: EquipSlot,
  _enhanceLevel = 1,
  preferredClass?: HeroClassId,
  tier = 0,
  targetLevelHint?: number
): GearItem {
  const idxRoll = Math.random();
  let rarity = lootTable[0];
  if (lootTable.length === 3) {
    rarity = idxRoll > 0.8 ? lootTable[2] : idxRoll > 0.44 ? lootTable[1] : lootTable[0];
  } else if (lootTable.length >= 4) {
    const t = Math.floor(Math.pow(idxRoll, 1.45) * lootTable.length);
    rarity = lootTable[Math.min(lootTable.length - 1, t)];
  } else if (lootTable.length === 2) {
    rarity = idxRoll > 0.68 ? lootTable[1] : lootTable[0];
  }

  const candidates = GEAR_CATALOG.filter(
    (e) => !e.legacyArchived && e.tier === tier && e.slot === slot && e.rarity === rarity
  );
  if (candidates.length === 0) {
    return createGearItem(slot, rarity, 1, preferredClass ?? 'neutral', tier, targetLevelHint);
  }
  if (candidates.length === 1) {
    return createGearFromEntry(candidates[0], targetLevelHint);
  }
  if (preferredClass && Math.random() < 0.68) {
    const classMatch = candidates.find((c) => c.classVariant === preferredClass);
    if (classMatch) return createGearFromEntry(classMatch, targetLevelHint);
  }
  return createGearFromEntry(
    candidates[Math.floor(Math.random() * candidates.length)],
    targetLevelHint
  );
}

export function getTerravoraTargetLevelFromCp(
  recommendedCp: number,
  isBoss = false
): number {
  const p = Math.max(0, Math.min(1, (recommendedCp - 40000) / (350000 - 40000)));
  const base = Math.round(32 + p * 40 + (isBoss ? 2 : 0));
  return Math.max(31, Math.min(74, base));
}

/**
 * Terravora open-world / Story / Deep Mines drop table:
 * - 1st ~1/3 (II-1..II-8 or Mines Sub-1..35): Rare, Epic, and Legendary Set 1 (Lv.38-52).
 * - Middle bridge (II-9..II-12 or Mines Sub-36..44): Rare and Epic.
 * - 2nd Half (II-13..II-25, Outposts, Cities, Mines Sub-45..100): Rare, Epic, and Legendary Set 2 (Lv.54-72).
 * - NEVER drops Mythic Sets 1 or 2 (Dungeon 2 & Dungeon 3 exclusives).
 */
export function rollTerravoraCampaignGear(params: {
  slot?: EquipSlot;
  heroClass: HeroClassId;
  recommendedCp: number;
  terraStepIndex?: number;
  minesSubFloor?: number;
  isBoss?: boolean;
}): GearItem {
  const slots: EquipSlot[] = ['weapon', 'offhand', 'helm', 'armor', 'boots'];
  const slot = params.slot ?? slots[Math.floor(Math.random() * slots.length)];
  const targetLv = params.minesSubFloor
    ? Math.max(
        31,
        Math.min(74, Math.round(31 + ((params.minesSubFloor - 1) / 99) * 43))
      )
    : getTerravoraTargetLevelFromCp(params.recommendedCp, params.isBoss);

  const inFirstThird =
    params.minesSubFloor !== undefined
      ? params.minesSubFloor <= 35
      : params.terraStepIndex !== undefined
      ? params.terraStepIndex <= 7
      : params.recommendedCp <= 115000;

  const inSecondHalf =
    params.minesSubFloor !== undefined
      ? params.minesSubFloor >= 45
      : params.terraStepIndex !== undefined
      ? params.terraStepIndex >= 12
      : params.recommendedCp >= 165000;

  const r = Math.random();
  let desiredRarity: 'rare' | 'epic' | 'legendary' = 'rare';
  let setId = 't2_rare';

  if (inFirstThird) {
    const legChance = params.isBoss ? 0.28 : 0.12;
    const epicChance = params.recommendedCp >= 50000 || (params.minesSubFloor ?? 0) >= 12 ? 0.36 : 0.22;
    if (r < legChance) {
      desiredRarity = 'legendary';
      setId = 't2_leg_1';
    } else if (r < legChance + epicChance) {
      desiredRarity = 'epic';
      setId = 't2_epic';
    }
  } else if (inSecondHalf) {
    const legChance = params.isBoss ? 0.36 : 0.18;
    const epicChance = 0.42;
    if (r < legChance) {
      desiredRarity = 'legendary';
      setId = 't2_leg_2';
    } else if (r < legChance + epicChance) {
      desiredRarity = 'epic';
      setId = 't2_epic';
    }
  } else {
    if (r < (params.isBoss ? 0.55 : 0.4)) {
      desiredRarity = 'epic';
      setId = 't2_epic';
    }
  }

  const preferredClass: GearClassVariant =
    desiredRarity === 'legendary'
      ? Math.random() < 0.72
        ? params.heroClass
        : params.heroClass === 'mage'
        ? 'swordsman'
        : 'mage'
      : 'neutral';

  return createGearItem(slot, desiredRarity, 1, preferredClass, 2, targetLv, setId);
}

/**
 * Terravora Dungeon-exclusive gear roller:
 * - D1 (sun_pyramid): Rare/Epic + Legendary Set 1 (Lv.38-52).
 * - D2 (jade_fault_sanctum): Rare/Epic + Mythic Set 1 (Lv.60 LOCKED). Never Leg Set 2.
 * - D3 (obsidian_sunforge_core): Rare/Epic + Mythic Set 2 (Lv.75 MAX). Never Leg Set 2 / Mythic 1.
 */
export function rollTerravoraDungeonGear(params: {
  dungeonId: 'sun_pyramid' | 'jade_fault_sanctum' | 'obsidian_sunforge_core';
  rarity: 'rare' | 'epic' | 'legendary' | 'mythic';
  heroClass: HeroClassId;
  slot?: EquipSlot;
  targetLevel?: number;
}): GearItem {
  const slots: EquipSlot[] = ['weapon', 'offhand', 'helm', 'armor', 'boots'];
  const slot = params.slot ?? slots[Math.floor(Math.random() * slots.length)];

  let actualRarity: 'rare' | 'epic' | 'legendary' | 'mythic' = params.rarity;
  let setId = 't2_rare';
  let defaultLv = 44;

  if (params.dungeonId === 'sun_pyramid') {
    defaultLv = 46;
    if (actualRarity === 'mythic' || actualRarity === 'legendary') {
      actualRarity = 'legendary';
      setId = 't2_leg_1';
    } else if (actualRarity === 'epic') {
      setId = 't2_epic';
    } else {
      setId = 't2_rare';
    }
  } else if (params.dungeonId === 'jade_fault_sanctum') {
    defaultLv = 58;
    if (actualRarity === 'mythic' || actualRarity === 'legendary') {
      actualRarity = 'mythic';
      setId = 't2_mythic_1';
    } else if (actualRarity === 'epic') {
      setId = 't2_epic';
    } else {
      setId = 't2_rare';
    }
  } else {
    defaultLv = 70;
    if (actualRarity === 'mythic' || actualRarity === 'legendary') {
      actualRarity = 'mythic';
      setId = 't2_mythic_2';
    } else if (actualRarity === 'epic') {
      setId = 't2_epic';
    } else {
      setId = 't2_rare';
    }
  }

  const classVariant: GearClassVariant =
    actualRarity === 'legendary' || actualRarity === 'mythic'
      ? Math.random() < 0.78
        ? params.heroClass
        : params.heroClass === 'mage'
        ? 'swordsman'
        : 'mage'
      : 'neutral';

  return createGearItem(
    slot,
    actualRarity,
    1,
    classVariant,
    2,
    params.targetLevel ?? defaultLv,
    setId
  );
}

export function canEquipGear(item: GearItem, heroClass: HeroClassId): boolean {
  return item.classVariant === 'neutral' || item.classVariant === heroClass;
}

export function getSlotResonanceMult(slotLevel = 1): number {
  const safeLv = Math.max(0, slotLevel);
  if (safeLv <= 30) {
    return 1 + Math.floor(safeLv / 10) * 0.14;
  }
  return 1.42 + Math.floor((safeLv - 30) / 10) * 0.085;
}

export function getTierGearScale(tier = 0): number {
  if (tier <= 0) return 1.0;
  return 1.08;
}

export function getGearLevelScale(gearLevel?: number, tier = 0): number {
  const fallbackLv = tier <= 0 ? 8 : tier === 1 ? 24 : 45;
  const lv = Math.max(1, Math.min(75, Math.round(gearLevel ?? fallbackLv)));
  if (tier <= 0) {
    return 0.88 + Math.max(0, lv - 1) * 0.012;
  }
  if (tier === 1) {
    return 0.86 + Math.max(0, lv - 12) * 0.012;
  }
  // Act II Terravora (Lv.31-75): keeps Lv.75 endgame CP < 500,000 while Lv.68-72 Leg Set 2 surpasses Lv.60 Mythic Set 1
  return 0.58 + Math.max(0, lv - 31) * 0.0095;
}

export function getGearStats(item: GearItem, slotLevel = 1) {
  const safeSlotLv = Math.max(1, slotLevel);
  const linearScale =
    safeSlotLv <= 30
      ? 1 + (safeSlotLv - 1) * 0.125
      : 4.625 + (safeSlotLv - 30) * 0.082;
  const scale =
    linearScale *
    getSlotResonanceMult(safeSlotLv) *
    getTierGearScale(item.tier ?? 0) *
    getGearLevelScale(item.gearLevel, item.tier ?? 0);
  return {
    atk: item.baseAtk > 0 ? Math.round(item.baseAtk * scale) : 0,
    def: item.baseDef > 0 ? Math.round(item.baseDef * scale) : 0,
    hp: item.baseHp > 0 ? Math.round(item.baseHp * scale) : 0,
    spd: item.baseSpd > 0 ? Math.round(item.baseSpd * scale) : 0,
  };
}

export function getGearPower(
  item: GearItem,
  activeClass: HeroClassId,
  slotLevel = 15
): number {
  if (!canEquipGear(item, activeClass)) return -1;
  const s = getGearStats(item, slotLevel);
  const w = HERO_CLASSES[activeClass]?.statWeights ?? HERO_CLASSES.mage.statWeights;
  const matchBonus = item.classVariant === activeClass ? 1.08 : 1;
  const subBonus = (item.substats ?? []).reduce((sum, sub) => {
    if (sub.id === 'critRate') return sum + sub.value * 4.5;
    if (sub.id === 'critDmg') return sum + sub.value * 1.6;
    return sum + sub.value * 1.8;
  }, 0);
  return (
    (s.atk * w.atk * 3.1 +
      s.def * w.def * 2.4 +
      s.hp * w.hp * 0.48 +
      s.spd * w.spd * 1.8) *
      matchBonus +
    subBonus
  );
}

export function autoEquipBestGear(state: GameState): {
  nextState: GameState;
  changedCount: number;
} {
  const slots: EquipSlot[] = ['weapon', 'offhand', 'helm', 'armor', 'boots'];
  const nextEquipped = { ...state.equipped };
  let pool = [...state.inventory];
  let changedCount = 0;

  slots.forEach((slot) => {
    const current = nextEquipped[slot];
    const slotLv = state.slotLevels?.[slot] ?? 1;
    const candidates = pool.filter(
      (g) => g.slot === slot && canEquipGear(g, state.heroClass)
    );
    if (candidates.length === 0) return;

    let best: GearItem | null = current && canEquipGear(current, state.heroClass) ? current : null;
    let bestScore = best ? getGearPower(best, state.heroClass, slotLv) : 0;

    candidates.forEach((cand) => {
      const score = getGearPower(cand, state.heroClass, slotLv);
      if (score > bestScore + 0.5) {
        best = cand;
        bestScore = score;
      }
    });

    if (best && (!current || best.uid !== current.uid)) {
      changedCount += 1;
      pool = pool.filter((g) => g.uid !== best!.uid);
      if (current) {
        pool.unshift(current);
      }
      nextEquipped[slot] = best;
    }
  });

  if (changedCount === 0) {
    return { nextState: state, changedCount: 0 };
  }

  return {
    changedCount,
    nextState: {
      ...state,
      equipped: nextEquipped,
      inventory: pool.slice(0, 40),
    },
  };
}

export function getSkillCombatScore(
  skill: SkillDef,
  level = 1,
  rarity: Rarity = 'common',
  stars = 0
): number {
  const rarityIdx = Math.max(0, RARITY_ORDER.indexOf(rarity));
  const clampedStars = Math.max(0, Math.min(SKILL_MAX_STARS, stars));
  const scaled = getSkillScaling(skill, level, rarity, clampedStars);
  const dmgScore = scaled.flatAtk * 1.2 + scaled.atkPercent * 1.9;
  const hitMult = 1 + Math.max(0, skill.hits - 1) * 0.05;
  const healScore = (scaled.healPercent ?? 0) * 1.5;
  const cdDiv = Math.max(1, 0.85 + skill.cooldownTurns * 0.18);
  // Prioritize skill rarity tier & ascension stars first so Uncommon 1★ always beats Common 2★
  const rarityTierWeight = rarityIdx * 750 + clampedStars * 110;
  return rarityTierWeight + (dmgScore * hitMult + healScore) / cdDiv;
}

export function autoEquipBestSkills(state: GameState): {
  nextState: GameState;
  changed: boolean;
} {
  const unlockedLight = SKILLS.filter(
    (s) =>
      s.origin === 'Light' &&
      s.classType === state.heroClass &&
      state.unlockedSkills.includes(s.id)
  );

  const rankedElem = unlockedLight
    .filter((s) => !s.isUltimate)
    .sort((a, b) => {
      const scoreB = getSkillCombatScore(
        b,
        state.skillLevels?.[b.id] ?? 1,
        state.skillRarities?.[b.id] ?? 'common',
        state.skillStars?.[b.id] ?? 0
      );
      const scoreA = getSkillCombatScore(
        a,
        state.skillLevels?.[a.id] ?? 1,
        state.skillRarities?.[a.id] ?? 'common',
        state.skillStars?.[a.id] ?? 0
      );
      return scoreB - scoreA;
    });

  const bestElemIds = rankedElem.slice(0, 3).map((s) => s.id);
  const rankedUlt = unlockedLight
    .filter((s) => s.isUltimate)
    .sort((a, b) => {
      const scoreB = getSkillCombatScore(
        b,
        state.skillLevels?.[b.id] ?? 1,
        state.skillRarities?.[b.id] ?? 'common',
        state.skillStars?.[b.id] ?? 0
      );
      const scoreA = getSkillCombatScore(
        a,
        state.skillLevels?.[a.id] ?? 1,
        state.skillRarities?.[a.id] ?? 'common',
        state.skillStars?.[a.id] ?? 0
      );
      return scoreB - scoreA;
    });

  const bestUltId = rankedUlt[0]?.id ?? state.equippedUltimate;
  const elemSame =
    bestElemIds.length === state.equippedSkills.length &&
    bestElemIds.every((id, idx) => state.equippedSkills[idx] === id);
  const ultSame = bestUltId === state.equippedUltimate;

  if (elemSame && ultSame) {
    return { nextState: state, changed: false };
  }

  return {
    changed: true,
    nextState: {
      ...state,
      equippedSkills: bestElemIds,
      equippedUltimate: bestUltId,
    },
  };
}

/**
 * Slot upgrades apply to the Gear Slot itself (persisting across all gear swaps)
 * and consume scarce Ore (plus Refined Ore every 5th slot level).
 */
export function getSlotUpgradeCost(slotLevel: number): GearUpgradeCost {
  const nextLv = slotLevel + 1;
  const isMilestone5 = nextLv % 5 === 0;

  const gold = 30 + slotLevel * 25;
  const ore = Math.max(2, 1 + slotLevel * 2);
  const refinedOre = isMilestone5 ? Math.max(1, Math.floor(nextLv / 5)) : 0;

  return {
    gold,
    ore,
    refinedOre,
    astralOre: 0,
    isMilestone5,
  };
}

export function canAffordGearUpgrade(
  cost: GearUpgradeCost,
  materials: GameState['materials'],
  gold = Infinity
): boolean {
  return (
    gold >= cost.gold &&
    materials.ore >= cost.ore &&
    materials.refinedOre >= cost.refinedOre &&
    materials.astralOre >= cost.astralOre
  );
}

const CONTINENT_EXP_MULTIPLIERS = [1, 18, 280, 4200, 64000, 960000, 14400000];

// Smooth 5× Act I EXP requirements across Act II's 3 rank sets (Lv.31–75)
const ACT2_EXP_CURVE_31_TO_75: number[] = [
  // Journeyman I (Lv.31–35): ~445K
  75000, 81000, 88000, 96000, 105000,
  // Journeyman II (Lv.36–40): ~695K
  120000, 129000, 139000, 149000, 160000,
  // Journeyman III (Lv.41–45): ~1.01M (reaches 5× Lv.30 baseline cleanly)
  180000, 190000, 201000, 213000, 225000,
  // Specialist I (Lv.46–50): ~1.40M
  250000, 264000, 278000, 294000, 310000,
  // Specialist II (Lv.51–55): ~1.92M
  345000, 363000, 383000, 403000, 425000,
  // Specialist III (Lv.56–60): ~2.62M
  470000, 495000, 522000, 550000, 580000,
  // Veteran I (Lv.61–65): ~3.54M
  640000, 672000, 706000, 742000, 780000,
  // Veteran II (Lv.66–70): ~4.74M
  860000, 902000, 946000, 992000, 1040000,
  // Veteran III (Lv.71–75): ~6.28M
  1140000, 1196000, 1254000, 1315000, 1380000,
];

export function getExpForNextLevel(level: number): number {
  const safeLevel = Math.max(1, Math.floor(level));
  if (safeLevel >= 31 && safeLevel <= 75) {
    return ACT2_EXP_CURVE_31_TO_75[safeLevel - 31];
  }
  const rankTierIdx = Math.floor((safeLevel - 1) / 5);
  const continentIdx = Math.floor(rankTierIdx / 3);
  const subRankInContinent = rankTierIdx % 3;
  const posInContinent = (safeLevel - 1) % 15;

  const continentMult =
    continentIdx < CONTINENT_EXP_MULTIPLIERS.length
      ? CONTINENT_EXP_MULTIPLIERS[continentIdx]
      : CONTINENT_EXP_MULTIPLIERS[CONTINENT_EXP_MULTIPLIERS.length - 1] *
        Math.pow(15, continentIdx - (CONTINENT_EXP_MULTIPLIERS.length - 1));

  return Math.round(
    160 * continentMult * Math.pow(1.24, subRankInContinent) * Math.pow(1.18, posInContinent)
  );
}

export function computeHeroStats(state: GameState): ComputedStats {
  const cls = HERO_CLASSES[state.heroClass] ?? HERO_CLASSES.mage;
  const rank = RANK_TIERS[Math.min(state.rankIndex, RANK_TIERS.length - 1)];

  const famBonuses = computeFamiliarHeroBonuses(state, FAMILIARS);

  let rawAtk = 18 + (state.level - 1) * 20;
  let rawDef = 9 + (state.level - 1) * 10;
  let rawHp = 135 + (state.level - 1) * 100;
  let rawSpd = 38 + (state.level - 1) * 7.5;
  let subCritRate = 0;
  let subCritDmg = 0;
  let subLightGain = 0;

  (Object.keys(state.equipped) as EquipSlot[]).forEach((slot) => {
    const item = state.equipped[slot];
    if (!item) return;
    const slotLv = state.slotLevels?.[slot] ?? 1;
    const g = getGearStats(item, slotLv);
    const matchBonus = item.classVariant === state.heroClass ? 1.08 : 1;
    rawAtk += g.atk * matchBonus;
    rawDef += g.def * matchBonus;
    rawHp += g.hp * matchBonus;
    rawSpd += g.spd * matchBonus;
    item.substats?.forEach((sub) => {
      if (sub.id === 'critRate') subCritRate += sub.value;
      else if (sub.id === 'critDmg') subCritDmg += sub.value;
      else if (sub.id === 'lightGain') subLightGain += sub.value;
    });
  });

  const shrineCount = Math.min(3, state.activatedShrines?.length ?? 0);
  const shrineStatMult = 1 + shrineCount * 0.04;

  const famAtkMult = 1 + famBonuses.heroAtkPct / 100;
  const famDefMult = 1 + famBonuses.heroDefPct / 100;
  const famHpMult = 1 + famBonuses.heroHpPct / 100;
  const famSpdMult = 1 + famBonuses.heroSpdPct / 100;

  const act1Blessing =
    state.act1FinaleClaimed ||
    (state.reclaimedContinents?.includes('water') &&
      (state.clearedOutposts?.includes('megacamp_redhand') ||
        state.liberatedNodes?.includes('megacamp_redhand')) &&
      (state.clearedOutposts?.includes('megacamp_eclipse') ||
        state.liberatedNodes?.includes('megacamp_eclipse')))
      ? 1.1
      : 1;

  const earthBlessAtkMult =
    state.earthBlessing && state.earthBlessing.battlesRemaining > 0
      ? 1 + (state.earthBlessing.atkPct ?? 0) / 100
      : 1;
  const earthBlessDefMult =
    state.earthBlessing && state.earthBlessing.battlesRemaining > 0
      ? 1 + (state.earthBlessing.defPct ?? 0) / 100
      : 1;

  const atk = Math.round(
    rawAtk * cls.statWeights.atk * rank.bonusMult * shrineStatMult * famAtkMult * act1Blessing * earthBlessAtkMult
  );
  const def = Math.round(
    rawDef * cls.statWeights.def * rank.bonusMult * shrineStatMult * famDefMult * earthBlessDefMult
  );
  const maxHp = Math.round(
    rawHp * cls.statWeights.hp * rank.bonusMult * shrineStatMult * famHpMult * act1Blessing
  );
  const spd = Math.round(rawSpd * cls.statWeights.spd * rank.bonusMult * shrineStatMult * famSpdMult);
  const critRate = Math.min(75, Math.round(cls.statWeights.crit + subCritRate + famBonuses.heroCritRate));
  const critDmg = 150 + Math.round(state.rankIndex * 3) + subCritDmg + famBonuses.heroCritDmg;
  const totalLightGain = subLightGain + famBonuses.heroLightGain;

  const critFactor = 1 + (critRate / 100) * ((critDmg - 100) / 100);
  const lightFactor = 1 + totalLightGain / 400;

  let skillPower = 0;
  const countedElem = state.equippedSkills.slice(0, 3);
  countedElem.forEach((id) => {
    const sk = SKILLS.find((s) => s.id === id && s.classType === state.heroClass && !s.isUltimate);
    if (!sk) return;
    const lv = Math.max(1, state.skillLevels?.[id] ?? 1);
    const rar = state.skillRarities?.[id] ?? 'common';
    const stars = state.skillStars?.[id] ?? 0;
    const mult = getSkillAscensionMultiplier(rar, stars) * (1 + (lv - 1) * 0.05);
    skillPower += Math.round(14 * Math.pow(mult, 2.9));
  });
  const ultSkill = SKILLS.find(
    (s) => s.id === state.equippedUltimate && s.classType === state.heroClass && s.isUltimate
  );
  if (ultSkill) {
    const lv = Math.max(1, state.skillLevels?.[ultSkill.id] ?? 1);
    const rar = state.skillRarities?.[ultSkill.id] ?? 'common';
    const stars = state.skillStars?.[ultSkill.id] ?? 0;
    const mult = getSkillAscensionMultiplier(rar, stars) * (1 + (lv - 1) * 0.05);
    skillPower += Math.round(22 * Math.pow(mult, 2.9));
  }

  const combatPower = Math.round(
    atk * 3.1 * critFactor * lightFactor +
      def * 2.4 +
      maxHp * 0.48 +
      spd * 1.8 +
      skillPower
  );

  return {
    atk,
    def,
    maxHp,
    spd,
    critRate,
    critDmg,
    lightGainBonus: totalLightGain,
    combatPower,
  };
}

export function getWorldBossStats(recommendedCp: number): {
  enemyHp: number;
  enemyAtk: number;
  bossBattleHp: number;
  bossBattleAtk: number;
} {
  const p = Math.min(1, Math.max(0, (recommendedCp - 1500) / 38500));
  const enemyHp = Math.max(180, Math.round(recommendedCp * (0.39 + p * 0.2)));
  const enemyAtk = Math.max(20, Math.round(recommendedCp * (0.049 + p * 0.021)));
  return {
    enemyHp,
    enemyAtk,
    bossBattleHp: Math.round(enemyHp * 2.45),
    bossBattleAtk: Math.round(enemyAtk * 1.36),
  };
}

export const MAX_HUB_UPGRADE_LEVEL = 5;

export type UpgradeableHubTier = 'capital' | 'city' | 'settlement';

export function isUpgradeableHubTier(tier: string): tier is UpgradeableHubTier {
  return tier === 'capital' || tier === 'city' || tier === 'settlement';
}

const SETTLEMENT_CONTINENT_CACHE: Record<string, string> = (() => {
  const map: Record<string, string> = {};
  for (const c of CONTINENTS) {
    for (const s of c.settlements ?? []) {
      map[s.id] = c.id;
    }
  }
  return map;
})();

export function isHubConquered(
  settlementId: string,
  tier: string,
  state: Pick<GameState, 'liberatedNodes' | 'reclaimedContinents'>
): boolean {
  if (!isUpgradeableHubTier(tier)) return false;
  const ownerContinentId = SETTLEMENT_CONTINENT_CACHE[settlementId] ?? 'water';
  if (state.reclaimedContinents.includes(ownerContinentId)) return true;
  if (settlementId === 'valenport') {
    return state.liberatedNodes.includes('valenport_prologue');
  }
  return state.liberatedNodes.includes(settlementId);
}

export const MAX_MATERIAL_SWEEPS_PER_DAY = 3;

export function getTodayDayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

export function isPrologueCleared(state: Pick<GameState, 'highestStage'>): boolean {
  return (state.highestStage ?? 1) >= 18;
}

/**
 * Intentionally very small fixed passive income per conquered hub (since many exist across continents).
 */
export function getHubWagonRates(
  tier: UpgradeableHubTier,
  level: number
): { goldPerMin: number; expPerMin: number } {
  const lv = Math.max(1, Math.min(MAX_HUB_UPGRADE_LEVEL, Math.round(level)));
  if (tier === 'capital') {
    return { goldPerMin: lv * 2, expPerMin: 1 + lv * 2 };
  }
  if (tier === 'city') {
    return { goldPerMin: lv * 2, expPerMin: lv * 2 };
  }
  return { goldPerMin: lv, expPerMin: lv };
}

export function getHubUpgradeCost(
  tier: UpgradeableHubTier,
  currentLevel: number
): { gold: number; wood: number; stone: number } {
  const lv = Math.max(1, Math.round(currentLevel));
  if (tier === 'settlement') {
    return { gold: 55 * lv, wood: 2 * lv, stone: 2 * lv };
  }
  return { gold: 85 * lv, wood: 3 * lv, stone: 3 * lv };
}

export interface ConqueredHubSummary {
  id: string;
  name: string;
  tier: UpgradeableHubTier;
  level: number;
  goldPerMin: number;
  expPerMin: number;
  isCaptured?: boolean;
  nextCost: { gold: number; wood: number; stone: number } | null;
}

export interface WagonIncomeSummary {
  elapsedMinutes: number;
  effectiveMinutes: number;
  baseGoldPerMin: number;
  baseExpPerMin: number;
  territoryGoldPerMin: number;
  territoryExpPerMin: number;
  totalGoldPerMin: number;
  totalExpPerMin: number;
  pendingGold: number;
  pendingExp: number;
  pendingOre: number;
  pendingEssence: number;
  pendingShards: number;
  conqueredHubs: ConqueredHubSummary[];
}

export function getWagonIncomeSummary(
  state: GameState,
  nowMs = Date.now()
): WagonIncomeSummary {
  const elapsedSec = Math.max(
    0,
    Math.min(8 * 3600, Math.floor((nowMs - state.lastIdleCollectAt) / 1000))
  );
  const elapsedMinutes = elapsedSec / 60;
  const effectiveMinutes = elapsedMinutes;
  const terraUnlocked = hasTerravoraUnlocked(state);
  const baseGoldPerMin = 2 + state.highestStage * 2;
  const baseExpPerMin = (3 + state.highestStage * 2) * (terraUnlocked ? 4 : 1);

  let territoryGoldPerMin = 0;
  let territoryExpPerMin = 0;
  const conqueredHubs: ConqueredHubSummary[] = [];

  for (const continent of CONTINENTS) {
    for (const hub of continent.settlements ?? []) {
      if (!isUpgradeableHubTier(hub.tier)) continue;
      if (!isHubConquered(hub.id, hub.tier, state)) continue;
      const isCaptured = state.townThreats?.[hub.id]?.status === 'captured';
      const level = Math.max(
        1,
        Math.min(MAX_HUB_UPGRADE_LEVEL, state.settlementLevels?.[hub.id] ?? 1)
      );
      const baseRates = getHubWagonRates(hub.tier, level);
      const actExpMult = continent.id === 'earth' ? 4 : 1;
      const hubExpPerMin = baseRates.expPerMin * actExpMult;
      if (!isCaptured) {
        territoryGoldPerMin += baseRates.goldPerMin;
        territoryExpPerMin += hubExpPerMin;
      }
      conqueredHubs.push({
        id: hub.id,
        name: hub.name,
        tier: hub.tier,
        level,
        goldPerMin: isCaptured ? 0 : baseRates.goldPerMin,
        expPerMin: isCaptured ? 0 : hubExpPerMin,
        isCaptured,
        nextCost:
          level < MAX_HUB_UPGRADE_LEVEL ? getHubUpgradeCost(hub.tier, level) : null,
      });
    }
  }

  const repairedGorgeBridge = state.repairedBridges?.includes('quarry_gorge_span') ?? false;
  if (repairedGorgeBridge) {
    territoryGoldPerMin += 60;
    territoryExpPerMin += 140;
  }

  const totalGoldPerMin = baseGoldPerMin + territoryGoldPerMin;
  const totalExpPerMin = baseExpPerMin + territoryExpPerMin;

  return {
    elapsedMinutes,
    effectiveMinutes,
    baseGoldPerMin,
    baseExpPerMin,
    territoryGoldPerMin,
    territoryExpPerMin,
    totalGoldPerMin,
    totalExpPerMin,
    pendingGold: Math.floor(effectiveMinutes * totalGoldPerMin),
    pendingExp: Math.floor(effectiveMinutes * totalExpPerMin),
    pendingOre: Math.min(5, Math.floor(elapsedSec / 600)),
    pendingEssence: Math.min(5, Math.floor(elapsedSec / 720)),
    pendingShards: Math.min(2, Math.floor(elapsedSec / 3600)),
    conqueredHubs,
  };
}

export function createInitialState(): GameState {
  const initialClass: HeroClassId = 'mage';
  const defaults = getDefaultSkillsForClass(initialClass);

  return {
    heroName: 'Aiden',
    heroClass: initialClass,
    level: 1,
    exp: 0,
    rankIndex: 0,
    gold: 40,
    starShards: 10,
    prayerSeals: 1,
    skillEssence: 4,
    prayersToday: 0,
    prayerPity: 0,
    prayerFocusClass: initialClass,
    energy: 300,
    classBadges: {
      swordsman: 0,
      mage: 0,
    },
    materials: {
      ore: 1,
      refinedOre: 0,
      astralOre: 0,
      wood: 0,
      stone: 0,
      seaGlass: 0,
      coralAmber: 0,
      abyssalPearl: 0,
      ochreShard: 0,
      ironrootAmber: 0,
      slagQuartz: 0,
      basaltCore: 0,
      sunforgeRelic: 0,
      spiritDew: 0,
      soulFruit: 0,
      emberRoot: 0,
      tideKelp: 0,
      iceDew: 0,
    },
    settlementLevels: {},
    slotLevels: {
      weapon: 1,
      offhand: 1,
      helm: 1,
      armor: 1,
      boots: 1,
    },
    equipped: {
      weapon: null,
      offhand: null,
      helm: null,
      armor: null,
      boots: null,
    },
    inventory: [],
    equippedSkills: defaults.equippedSkills,
    equippedUltimate: defaults.equippedUltimate,
    skillLevels: {
      mg_fire_orb: 1,
      mg_light_ult: 1,
      sw_fire_edge: 1,
      sw_light_ult: 1,
    },
    skillShards: {},
    skillRarities: {
      mg_fire_orb: 'common',
      mg_light_ult: 'common',
      sw_fire_edge: 'common',
      sw_light_ult: 'common',
    },
    skillStars: {
      mg_fire_orb: 0,
      mg_light_ult: 0,
      sw_fire_edge: 0,
      sw_light_ult: 0,
    },
    unlockedSkills: [
      'mg_fire_orb',
      'mg_light_ult',
      'sw_fire_edge',
      'sw_light_ult',
    ],
    familiarUnlocked: false,
    activeFamiliarId: null,
    ownedFamiliars: {},
    familiarSkillTrees: {},
    outfitId: 'blossom_noble',
    currentStage: 1,
    highestStage: 1,
    currentContinentId: 'water',
    reclaimedContinents: [],
    activatedShrines: [],
    salvagedNodes: {},
    completedContracts: [],
    clearedOutposts: [],
    liberatedNodes: [],
    discoveredLore: [],
    smugglerUnlocked: false,
    armyReserve: {
      swordsman: 0,
      ranger: 0,
      mage: 0,
      cavalry: 0,
      assassin: 0,
    },
    townGarrisons: {},
    trainingQueue: [],
    townThreats: {},
    lastRaidRollAt: Date.now(),
    lastSavedAt: Date.now(),
    combatMode: 'turn_based',
    autoBattle: false,
    autoAdvance: true,
    soundEnabled: true,
    lastIdleCollectAt: Date.now(),
    claimedQuests: [],
    statsTracker: {
      kills: 0,
      enhances: 0,
      prayers: 0,
      bosses: 0,
    },
    codexGear: [],
    codexEnemies: [],
    codexEnemyNames: [],
    rankTierVersion: 2,
    cathedralHighestFloor: 0,
    cathedralAutoClimb: false,
    cathedralKeys: 8,
    cathedralLastKeyAt: Date.now(),
    cathedralClaimedGoals: [],
    minesHighestSubFloor: 0,
    minesAutoClimb: false,
    minesClaimedGoals: [],
    repairedBridges: [],
    earthBlessing: null,
    frostspireNormalCleared: false,
    frostspireHardCleared: false,
    frostspireCrests: 0,
    dungeonClears: {},
    clearedMaterialDungeons: [],
    materialSweepsUsedToday: 0,
    materialSweepsDay: getTodayDayKey(),
    bountyHeat: 1,
    activeMercenaries: [],
    discoveredMercenaries: [],
    defeatedMercenaries: [],
    bribedMercenaries: {},
    mercAmbushGraceUntil: 0,
    trackedMercenaryId: null,
    orderClues: [],
    revealedOrderNodes: [],
    defeatedOrderNodes: [],
    autoGarrisonTopUp: false,
    overflowExp: 0,
    rerollTokens: 0,
    activeCauldronBuff: null,
    dailyBountiesDay: getTodayDayKey(),
    dailyBountyProgress: {},
    claimedDailyBounties: [],
    loadoutPresets: [null, null, null],
  };
}

export interface CauldronIngredientReq {
  kind: CauldronIngredientKind;
  amount: number;
}

export interface CauldronBrewDef {
  id: CauldronBuffId;
  name: string;
  desc: string;
  continentTag: string;
  battles: number;
  goldCost: number;
  ingredients: CauldronIngredientReq[];
  atkPct?: number;
  defPct?: number;
  maxHpPct?: number;
  critRate?: number;
  lightGainPct?: number;
  color: string;
}

export const CAULDRON_BREWS: CauldronBrewDef[] = [
  {
    id: 'ember_stew',
    name: 'Emberheart Potion',
    desc: '+8% Hero ATK for 4 victories.',
    continentTag: 'Valenport Foothills',
    battles: 4,
    goldCost: 90,
    ingredients: [
      { kind: 'gold', amount: 90 },
      { kind: 'emberRoot', amount: 3 },
    ],
    atkPct: 8,
    color: '#F97316',
  },
  {
    id: 'ironbark_tonic',
    name: 'Tideguard Potion',
    desc: '+9% DEF & +8% Max HP for 4 victories.',
    continentTag: 'Pelagos Coast & Reefs',
    battles: 4,
    goldCost: 100,
    ingredients: [
      { kind: 'gold', amount: 100 },
      { kind: 'tideKelp', amount: 3 },
      { kind: 'seaGlass', amount: 1 },
    ],
    defPct: 9,
    maxHpPct: 8,
    color: '#38BDF8',
  },
  {
    id: 'starlight_elixir',
    name: 'Frostglow Potion',
    desc: '+4% Crit Rate & +14% Light Charge gain for 4 victories.',
    continentTag: 'Northern Frost Frontier',
    battles: 4,
    goldCost: 125,
    ingredients: [
      { kind: 'gold', amount: 125 },
      { kind: 'iceDew', amount: 3 },
      { kind: 'tideKelp', amount: 2 },
    ],
    critRate: 4,
    lightGainPct: 14,
    color: '#67E8F9',
  },
  {
    id: 'crimson_draught',
    name: 'Pelagos Vanguard Potion',
    desc: '+6% ATK, +6% DEF & +3% Crit Rate for 4 victories.',
    continentTag: 'All-Pelagos Blend',
    battles: 4,
    goldCost: 180,
    ingredients: [
      { kind: 'gold', amount: 180 },
      { kind: 'emberRoot', amount: 2 },
      { kind: 'tideKelp', amount: 2 },
      { kind: 'iceDew', amount: 3 },
      { kind: 'spiritDew', amount: 1 },
    ],
    atkPct: 6,
    defPct: 6,
    critRate: 3,
    color: '#C084FC',
  },
];

export const DAILY_BOUNTIES: DailyBountyDef[] = [
  {
    id: 'daily_slayer',
    title: 'Frontline Sweep',
    desc: 'Defeat 25 enemies in any mode',
    metric: 'kills',
    target: 25,
    rewardGold: 180,
    rewardEssence: 4,
    rewardShards: 4,
    rewardRerollTokens: 1,
  },
  {
    id: 'daily_materials',
    title: 'Quarry & Timber Run',
    desc: 'Clear or sweep 2 Material Realms',
    metric: 'material_clears',
    target: 2,
    rewardGold: 160,
    rewardEssence: 4,
    rewardShards: 3,
    rewardRerollTokens: 1,
  },
  {
    id: 'daily_cathedral',
    title: 'Sanctum Ascent',
    desc: 'Clear 2 Cathedral floors or 1 Frostcrown run',
    metric: 'cathedral_floors',
    target: 2,
    rewardGold: 220,
    rewardEssence: 6,
    rewardShards: 5,
    rewardRerollTokens: 1,
  },
  {
    id: 'daily_mercs',
    title: 'Bounty Board',
    desc: 'Defeat 1 Wandering Mercenary',
    metric: 'mercenaries',
    target: 1,
    rewardGold: 240,
    rewardEssence: 5,
    rewardShards: 6,
    rewardRerollTokens: 2,
  },
  {
    id: 'daily_towns',
    title: 'Pelagos Defender',
    desc: 'Defend, recapture, or clear 1 town/outpost',
    metric: 'town_actions',
    target: 1,
    rewardGold: 200,
    rewardEssence: 5,
    rewardShards: 4,
    rewardRerollTokens: 1,
  },
];

export const OVERFLOW_EXP_STEP = 500;
export const OVERFLOW_ACT2_EXP_STEP = 2500;
export const ACT1_OVERFLOW_CARRYOVER_EXP_CAP = 445000;

export const OVERFLOW_EXCHANGE_OPTIONS = [
  { id: 'gold', label: '+350 Gold', expCost: OVERFLOW_EXP_STEP },
  { id: 'essence', label: '+6 Skill Essence', expCost: OVERFLOW_EXP_STEP },
  { id: 'reroll', label: '+1 Reroll Crystal', expCost: OVERFLOW_EXP_STEP },
] as const;

export const OVERFLOW_ACT2_EXCHANGE_OPTIONS = [
  { id: 'gold', label: '+1,600 Gold', expCost: OVERFLOW_ACT2_EXP_STEP },
  { id: 'essence', label: '+24 Skill Essence', expCost: OVERFLOW_ACT2_EXP_STEP },
  { id: 'reroll', label: '+4 Reroll Crystals', expCost: OVERFLOW_ACT2_EXP_STEP },
] as const;



