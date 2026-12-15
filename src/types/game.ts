export type HeroClassId = 'swordsman' | 'mage';

export type EquipSlot = 'weapon' | 'offhand' | 'helm' | 'armor' | 'boots';

export type Rarity =
  | 'common'
  | 'uncommon'
  | 'rare'
  | 'epic'
  | 'legendary'
  | 'mythic'
  | 'ancient'
  | 'divine'
  | 'unknown';

export type GearClassVariant = 'neutral' | 'swordsman' | 'mage';

export type GearSubstatId = 'critRate' | 'critDmg' | 'lightGain';

export interface GearSubstat {
  id: GearSubstatId;
  label: string;
  value: number;
}

export type NavTab =
  | 'character'
  | 'map'
  | 'settlement'
  | 'tome'
  | 'sanctuary'
  | 'arena'
  | 'codex'
  | 'mercenaries'
  | 'order'
  | 'portal';

export type CharacterDrawer =
  | 'none'
  | 'skill'
  | 'class'
  | 'rank'
  | 'familiar'
  | 'inventory'
  | 'outfit'
  | 'stats';

export type CombatMode = 'turn_based';

export type BattleSpeed = 1 | 2 | 3;

export type ElementOrigin = 'Light' | 'Dark';

export type SkillElement =
  | 'Earth'
  | 'Fire'
  | 'Water'
  | 'Air'
  | 'Blight'
  | 'Shadow'
  | 'Ash'
  | 'Void'
  | 'Light';

export type ElementType =
  | 'Earth'
  | 'Fire'
  | 'Water'
  | 'Air'
  | 'Blight'
  | 'Shadow'
  | 'Ash'
  | 'Void'
  | 'Chaos';

export interface ContinentFunctionDef {
  id: 'sunforge_temper' | 'tidal_charter' | 'terra_bulwark' | 'gale_blessing' | 'none';
  title: string;
  actionLabel: string;
  description: string;
  goldCost: number;
}

export type SettlementTier =
  | 'capital'
  | 'city'
  | 'settlement'
  | 'dungeon'
  | 'tower'
  | 'lore'
  | 'outpost'
  | 'megacamp'
  | 'shrine'
  | 'wreck'
  | 'cove'
  | 'monolith';

export interface SettlementDef {
  id: string;
  name: string;
  tier: SettlementTier;
  role: string;
  description: string;
  position: [number, number]; // world [x, z]
  elevationY?: number; // sky altitude for floating islands (Continent 3: Air)
  color: string;
  recommendedCp?: number;
  bossName?: string;
  loreEntry?: string;
  occupiedByDarkness?: boolean;
  megacampFaction?: 'bandits' | 'darkness';
  isOptionalBranch?: boolean;
  branchLabel?: string;
}

export interface ContinentDef {
  id: string;
  name: string;
  regionTitle: string;
  element: ElementType;
  origin: 'Light' | 'Dark' | 'Nexus';
  harbingerName: string;
  harbingerTitle: string;
  lore: string;
  position: [number, number]; // x, z on 3D world map
  primaryColor: number;
  secondaryColor: number;
  glowColor: number;
  hexColor: string;
  recommendedCp: number;
  biome: 'meadow' | 'woods' | 'ruins' | 'shrine' | 'spire';
  links: string[];
  specialFunction?: ContinentFunctionDef;
  settlements?: SettlementDef[];
}

export type DungeonId =
  | 'frostcrown'
  | 'sun_pyramid'
  | 'jade_fault_sanctum'
  | 'obsidian_sunforge_core';

export type DungeonDifficulty = 'normal' | 'hard' | 'insane';

export interface GearItem {
  uid: string;
  templateId: string;
  name: string;
  slot: EquipSlot;
  tier: number; // 0 = T0 Prologue, 1 = T1 Chapter 1, 2 = T2 Chapter 2 (Terravora)
  rarity: Rarity;
  classVariant: GearClassVariant;
  gearLevel?: number; // Drop-rolled item level (immutable; separate from slotLevel)
  levelLocked?: boolean; // True when capped/locked to a tier milestone (e.g. Lv.30, Lv.60, Lv.75)
  setId?: string; // Identifies set grouping (e.g. t2_leg_1, t2_leg_2, t2_mythic_1, t2_mythic_2)
  enhanceLevel?: number; // Legacy field kept optional only for save migration
  baseAtk: number;
  baseDef: number;
  baseHp: number;
  baseSpd: number;
  substats?: GearSubstat[]; // Unlocked on Legendary+ gear
  styleVariant: number;
}

export interface GearUpgradeCost {
  gold: number;
  ore: number;
  refinedOre: number;
  astralOre: number;
  isMilestone5: boolean;
}

export interface SkillDef {
  id: string;
  name: string;
  classType: HeroClassId;
  origin: ElementOrigin;
  element: SkillElement;
  isUltimate?: boolean;
  cooldownTurns: number;
  flatAtk: number; // Whole-number bonus ATK damage
  atkPercent: number; // Percentage of hero ATK (e.g. 20 = 20% ATK)
  healPercent?: number;
  hits: number;
  color: string;
  unlockCostShards: number;
}

export type FamiliarSkillNodeId = 'root' | 'fam_1' | 'fam_2' | 'hero_1' | 'hero_2' | 'capstone';

export interface FamiliarSkillNodeDef {
  id: FamiliarSkillNodeId;
  name: string;
  branch: 'core' | 'familiar' | 'hero' | 'capstone';
  maxRank: number;
  requires?: Array<{ nodeId: FamiliarSkillNodeId; minRank: number }>;
  costDewBase: number;
  costDewStep: number;
  costFruitBase?: number;
  costFruitStep?: number;
  costShardsBase?: number;
  summary: string;
  famPowerPctPerRank?: number;
  famCritRatePerRank?: number;
  famCritDmgPerRank?: number;
  famCooldownReduceAtMax?: number;
  famBonusLightPerRank?: number;
  famBonusHealPctPerRank?: number;
  heroAtkPctPerRank?: number;
  heroDefPctPerRank?: number;
  heroHpPctPerRank?: number;
  heroSpdPctPerRank?: number;
  heroCritRatePerRank?: number;
  heroCritDmgPerRank?: number;
  heroLightGainPerRank?: number;
}

export interface FamiliarDef {
  id: string;
  name: string;
  title: string;
  element: 'Astral' | 'Ember' | 'Verdant' | 'Gale';
  combatElement: SkillElement;
  atkBonusPct: number;
  defBonusPct: number;
  hpBonusPct: number;
  spdBonusPct: number;
  critBonusPct: number;
  assistName: string;
  assistDesc: string;
  assistCooldownTurns: number;
  assistAtkPct: number;
  assistHealPct?: number;
  assistLightGain?: number;
  assistIsAoe?: boolean;
  assistApplyDebuff?: {
    id: CombatEffectId;
    name: string;
    turns: number;
    value: number;
    color: string;
    desc: string;
  };
  assistSelfBuff?: {
    id: CombatEffectId;
    name: string;
    turns: number;
    value: number;
    color: string;
    desc: string;
  };
  unlockStage: number;
  unlockLabel: string;
  hatchCost: { spiritDew: number; soulFruit: number; gold: number };
  bubbleText: string;
  primaryColor: string;
  accentColor: string;
}

export type EnemyTier =
  | 'regular'
  | 'elite'
  | 'miniboss'
  | 'boss'
  | 'continent_boss'
  | 'overlord';

export type EnemyArchetype =
  | 'thrall'
  | 'corsair'
  | 'siege'
  | 'beast'
  | 'rime'
  | 'general'
  | 'harbinger'
  | 'overlord'
  | 'acolyte'
  | 'cenotaph'
  | 'cantor'
  | 'pontiff'
  | 'golem'
  | 'geomancer'
  | 'sentinel';

export type CombatEffectId =
  | 'aegis'
  | 'frenzy'
  | 'regen'
  | 'thorns'
  | 'chaos_tether'
  | 'poison'
  | 'burn'
  | 'armor_break'
  | 'weaken'
  | 'marked'
  | 'light_lock';

export interface CombatEffect {
  id: CombatEffectId;
  name: string;
  kind: 'buff' | 'debuff';
  turns: number;
  value?: number;
  color: string;
  desc: string;
}

export interface EnemySkillDef {
  id: string;
  name: string;
  element: SkillElement | 'Chaos';
  atkMult: number;
  hits?: number;
  isHeavy?: boolean;
  description?: string;
  selfBuff?: {
    id: CombatEffectId;
    name: string;
    turns: number;
    value?: number;
    color: string;
    desc: string;
  };
  applyDebuff?: {
    id: CombatEffectId;
    name: string;
    turns: number;
    value?: number;
    color: string;
    desc: string;
  };
}

export interface EnemyUniqueMechanic {
  id: string;
  name: string;
  description: string;
  color: string;
}

export interface EnemyKitProfile {
  skills: EnemySkillDef[];
  uniqueMechanic?: EnemyUniqueMechanic;
  buffProcChance: number;
  debuffProcChance: number;
  armorRatio: number;
  shieldElement?: SkillElement | 'Chaos';
  shieldRatio?: number;
  shieldReductionPct?: number;
  archetypeLabel: string;
  description: string;
}

export interface StageDef {
  id: number;
  code: string;
  name: string;
  actLabel?: string;
  chapterTitle?: string;
  levelInChapter?: number;
  chapterTotalLevels?: number;
  chapterKind?: 'settlement' | 'city';
  wavePreset?: 'standard' | 'settlement_end' | 'city_end';
  liberateOnClearId?: string;
  continentId?: string;
  locationId?: string;
  biome: 'meadow' | 'woods' | 'ruins' | 'shrine' | 'spire';
  element?: SkillElement | 'Chaos';
  recommendedCp: number;
  enemyName: string;
  enemyElement?: SkillElement | 'Chaos';
  enemyArchetype?: EnemyArchetype;
  enemyAltName?: string;
  enemyAltElement?: SkillElement | 'Chaos';
  enemyAltArchetype?: EnemyArchetype;
  eliteName?: string;
  eliteElement?: SkillElement | 'Chaos';
  eliteArchetype?: EnemyArchetype;
  eliteAltName?: string;
  eliteAltElement?: SkillElement | 'Chaos';
  eliteAltArchetype?: EnemyArchetype;
  minibossName?: string;
  minibossElement?: SkillElement | 'Chaos';
  minibossArchetype?: EnemyArchetype;
  bossName: string;
  bossElement?: SkillElement | 'Chaos';
  bossTier?: EnemyTier;
  bossArchetype?: EnemyArchetype;
  isGeneralBoss?: boolean;
  enemyTier?: EnemyTier;
  enemyHp: number;
  enemyAtk: number;
  goldReward: number;
  expReward: number;
  shardReward: number;
  sealReward?: number;
  woodReward?: number;
  stoneReward?: number;
  dungeonDifficulty?: DungeonDifficulty;
  legendaryDropChance?: number;
  cathedralFloor?: number;
  minesSubFloor?: number;
  requiredHeroLevel?: number;
  isMultiWaveTrial?: boolean;
  isStoryTrial?: boolean;
  suppressFaction?: 'bandits' | 'darkness';
  mercenaryId?: string;
  isMercenaryAmbush?: boolean;
  mercenaryRewardMult?: number;
}

export interface QuestDef {
  id: string;
  title: string;
  target: number;
  metric: 'kills' | 'enhances' | 'stage' | 'prayers' | 'bosses';
  rewardGold: number;
  rewardShards: number;
  rewardEssence?: number;
  rewardOre?: number;
  rewardSeals?: number;
  rewardExp: number;
}

export interface OutfitAppearance {
  id: string;
  name: string;
  hairColor: string;
  cloakColor: string;
  tunicColor: string;
  accessory: 'blossom' | 'crown' | 'ribbon' | 'feather';
  earStyle: 'fox' | 'human';
}

export interface ComputedStats {
  atk: number;
  def: number;
  maxHp: number;
  spd: number;
  critRate: number;
  critDmg: number;
  lightGainBonus: number;
  combatPower: number;
}

export interface MaterialBag {
  ore: number; // Regular forging & upgrade ore (Lv.1-4, 6-9, etc.)
  refinedOre: number; // Required every 5 gear levels (Lv.5, 10, 15...)
  astralOre: number; // High-grade ore for high-level gear (0 in Prologue)
  wood: number; // Timber gathered from clearing dungeons; upgrades conquered hubs
  stone: number; // Quarry stone gathered from clearing dungeons; upgrades conquered hubs
  seaGlass: number; // Pelagos Rank Material I (Promotions up to Lv.15)
  coralAmber: number; // Pelagos Rank Material II (Promotions Lv.20–25)
  abyssalPearl: number; // Pelagos Rank Material III (Promotions Lv.30)
  ochreShard?: number; // Terravora Rank Material I (Journeyman I–II: Lv.35–40)
  ironrootAmber?: number; // Terravora Rank Material II (Journeyman III–Specialist I: Lv.45–50)
  slagQuartz?: number; // Terravora Rank Material III (Specialist II–III: Lv.55–60)
  basaltCore?: number; // Terravora Rank Material IV (Veteran I–II: Lv.65–70)
  sunforgeRelic?: number; // Terravora Rank Material V (Veteran III: Lv.75 Capstone)
  spiritDew: number; // Familiar leveling & Skill Tree material I
  soulFruit: number; // Familiar hatching & high-tier Skill Tree material II
  emberRoot?: number; // Valenport & southern cliff potion herb
  tideKelp?: number; // Pelagos reef & shoreline potion kelp
  iceDew?: number; // Northern Pelagos frost & glacier potion essence
}

export type TroopUnitId = 'swordsman' | 'ranger' | 'mage' | 'cavalry' | 'assassin';

export type TroopCounts = Record<TroopUnitId, number>;

export type RaidFactionId =
  | 'darkness'
  | 'bandits'
  | 'chaos_control'
  | 'frostbound'
  | 'corsairs';

export interface TrainingBatch {
  id: string;
  unitId: TroopUnitId;
  count: number;
  startedAt: number;
  completesAt: number;
}

export interface TownThreatState {
  townId: string;
  factionId: RaidFactionId;
  status: 'raid' | 'captured';
  power: number;
  startedAt: number;
  expiresAt: number;
  sourceCampId?: string;
  requiredTroops?: number;
}

export type ContractSealId = 'copper_1' | 'copper_2' | 'copper_3';

export interface ActiveMercenaryTracker {
  id: string;
  continentId: string;
  x: number;
  z: number;
  targetNodeId: string;
  mode: 'hunting' | 'patrolling' | 'truce';
  lastMovedAt: number;
  alertLevel?: 0 | 1 | 2;
  lastAlertAt?: number;
}

export type OrderBranchType = 'demon_king' | 'darkness_general' | 'chaos_god' | 'chaos_harbinger';

export type CauldronBuffId = 'ember_stew' | 'ironbark_tonic' | 'starlight_elixir' | 'crimson_draught';

export interface ActiveCauldronBuff {
  id: CauldronBuffId;
  name: string;
  battlesRemaining: number;
  atkPct?: number;
  defPct?: number;
  maxHpPct?: number;
  critRate?: number;
  lightGainPct?: number;
}

export type DailyBountyMetric =
  | 'kills'
  | 'material_clears'
  | 'cathedral_floors'
  | 'mercenaries'
  | 'town_actions';

export interface DailyBountyDef {
  id: string;
  title: string;
  desc: string;
  metric: DailyBountyMetric;
  target: number;
  rewardGold: number;
  rewardEssence: number;
  rewardShards: number;
  rewardRerollTokens: number;
}

export interface LoadoutPreset {
  slotIndex: number;
  name: string;
  heroClass: HeroClassId;
  equippedSkills: string[];
  equippedUltimate: string;
  equippedGearUids: Partial<Record<EquipSlot, string>>;
  savedAt: number;
}

export interface GameState {
  heroName: string;
  heroClass: HeroClassId;
  level: number;
  exp: number;
  rankIndex: number;
  gold: number;
  starShards: number;
  prayerSeals: number;
  skillEssence: number; // Used exclusively for Skill upgrades
  prayersToday: number;
  prayerPity: number;
  prayerFocusClass: HeroClassId;
  energy: number;
  classBadges: Record<HeroClassId, number>;
  materials: MaterialBag;
  slotLevels: Record<EquipSlot, number>;
  equipped: Record<EquipSlot, GearItem | null>;
  inventory: GearItem[];
  equippedSkills: string[]; // up to 3 elemental skills for active class
  equippedUltimate: string; // 1 Pure Light class ultimate
  skillLevels: Record<string, number>;
  skillShards: Record<string, number>;
  skillRarities: Record<string, Rarity>;
  skillStars: Record<string, number>;
  unlockedSkills: string[];
  familiarUnlocked: boolean; // Locked during Prologue; unlocks after Prologue V (Stage 17)
  activeFamiliarId: string | null;
  ownedFamiliars: Record<string, number>;
  familiarSkillTrees?: Record<string, Record<string, number>>;
  outfitId: string;
  currentStage: number;
  highestStage: number;
  currentContinentId: string;
  reclaimedContinents: string[];
  activatedShrines: string[];
  salvagedNodes: Record<string, number>;
  completedContracts: string[];
  clearedOutposts: string[];
  liberatedNodes: string[];
  settlementLevels?: Record<string, number>;
  discoveredLore: string[];
  localeExplored?: Record<string, string[]>;
  smugglerUnlocked: boolean;
  armyReserve?: TroopCounts;
  townGarrisons?: Record<string, TroopCounts>;
  trainingQueue?: TrainingBatch[];
  townThreats?: Record<string, TownThreatState>;
  lastRaidRollAt?: number;
  lastSavedAt?: number;
  combatMode: CombatMode;
  battleSpeed?: BattleSpeed;
  autoBattle: boolean;
  autoAdvance?: boolean;
  soundEnabled: boolean;
  lastIdleCollectAt: number;
  claimedQuests: string[];
  statsTracker: {
    kills: number;
    enhances: number;
    prayers: number;
    bosses: number;
  };
  codexGear?: string[];
  codexEnemies?: string[];
  codexEnemyNames?: string[];
  rankTierVersion?: number;
  cathedralHighestFloor?: number;
  cathedralAutoClimb?: boolean;
  cathedralKeys?: number;
  cathedralLastKeyAt?: number;
  cathedralClaimedGoals?: number[];
  minesHighestSubFloor?: number;
  minesAutoClimb?: boolean;
  minesClaimedGoals?: number[];
  frostspireNormalCleared?: boolean;
  frostspireHardCleared?: boolean;
  frostspireCrests?: number;
  dungeonClears?: Partial<Record<DungeonId, DungeonDifficulty[]>>;
  clearedMaterialDungeons?: number[];
  materialSweepsUsedToday?: number;
  materialSweepsDay?: string;
  raidSuppressionUntil?: Partial<Record<'bandits' | 'darkness', number>>;
  bountyHeat?: number;
  activeMercenaries?: ActiveMercenaryTracker[];
  discoveredMercenaries?: string[];
  defeatedMercenaries?: string[];
  bribedMercenaries?: Record<string, number>;
  mercAmbushGraceUntil?: number;
  trackedMercenaryId?: string | null;
  orderClues?: string[];
  revealedOrderNodes?: string[];
  defeatedOrderNodes?: string[];
  autoGarrisonTopUp?: boolean;
  overflowExp?: number;
  rerollTokens?: number;
  activeCauldronBuff?: ActiveCauldronBuff | null;
  dailyBountiesDay?: string;
  dailyBountyProgress?: Partial<Record<DailyBountyMetric, number>>;
  claimedDailyBounties?: string[];
  loadoutPresets?: Array<LoadoutPreset | null>;
  act1FinaleClaimed?: boolean;
  smugglerPurchases?: Record<string, number>;
  repairedBridges?: string[];
  earthBlessing?: {
    name: string;
    atkPct: number;
    defPct: number;
    battlesRemaining: number;
  } | null;
}


