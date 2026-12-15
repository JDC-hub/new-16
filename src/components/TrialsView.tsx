import React, { useState } from 'react';
import {
  ArrowLeft,
  FastForward,
  Flame,
  Hammer,
  Lock,
  ShieldAlert,
  Sparkles,
  Swords,
  Trees,
} from 'lucide-react';
import { ComputedStats, DungeonDifficulty, DungeonId, GameState, StageDef } from '../types/game';
import {
  FROSTCROWN_HARD_STAGE,
  FROSTCROWN_TRIAL_STAGE,
  MAX_MATERIAL_SWEEPS_PER_DAY,
  PELAGOS_BOSS_TRIAL_STAGES,
  STONE_DUNGEON_STAGES,
  TERRAVORA_BOSS_TRIAL_STAGES,
  WOOD_DUNGEON_STAGES,
  getTodayDayKey,
} from '../data/gameData';
import { DUNGEON_CONFIGS } from '../data/dungeonData';
import { getPoiAccessGate } from '../data/worldMapData';
import { formatCompact } from '../utils/format';
import { EnemyTierTag, MonsterSprite } from './GameArt';
import { ResourceSprite } from './ResourceArt';

export type DirectorySection = 'directory' | 'gear' | 'materials' | 'bosses';

interface TrialsViewProps {
  state: GameState;
  stats: ComputedStats;
  highestStage: number;
  section?: DirectorySection;
  onSectionChange?: (section: DirectorySection) => void;
  materialTab?: 'wood' | 'stone';
  onMaterialTabChange?: (tab: 'wood' | 'stone') => void;
  onChallengeBoss: (stage: StageDef) => void;
  onEnterDungeonDifficulty?: (dungeonId: DungeonId, difficulty: DungeonDifficulty) => void;
  onSweepMaterialDungeon?: (stage: StageDef) => void;
  onOpenCathedral: () => void;
  onOpenMines?: () => void;
  onCraftFrostspireLegendary: () => void;
  onOpenWorldMap?: () => void;
  onOpenTerravoraMap?: () => void;
  onChallengeHarbinger?: () => void;
  onChallengeTerravoraHarbinger?: () => void;
}

type DirectoryLogoKind =
  | 'directory'
  | 'gear'
  | 'tower'
  | 'map'
  | 'bosses'
  | 'raids'
  | 'materials'
  | 'finale'
  | 'cathedral'
  | 'mines'
  | 'frostcrown'
  | 'sun_pyramid'
  | 'jade_fault_sanctum'
  | 'obsidian_sunforge_core';

/** Distinct pixel-art logos for each Realm Directory mode and individual dungeon */
const DirectoryLogo: React.FC<{ kind: DirectoryLogoKind; size?: number }> = ({
  kind,
  size = 22,
}) => {
  const common = {
    viewBox: '0 0 24 24',
    width: size,
    height: size,
    shapeRendering: 'crispEdges' as const,
    className: 'pixelated shrink-0',
  };

  switch (kind) {
    case 'directory':
      return (
        <svg {...common}>
          <rect x="4" y="3" width="16" height="15" fill="#1E293B" />
          <rect x="6" y="18" width="12" height="3" fill="#1E293B" />
          <rect x="5" y="4" width="14" height="13" fill="#0F172A" />
          {/* Crossed Blade & Arcane Staff */}
          <rect x="6" y="15" width="3" height="3" fill="#94A3B8" />
          <rect x="8" y="13" width="3" height="3" fill="#E2E8F0" />
          <rect x="10" y="11" width="3" height="3" fill="#F8FAFC" />
          <rect x="12" y="9" width="3" height="3" fill="#F8FAFC" />
          <rect x="14" y="7" width="3" height="3" fill="#38BDF8" />
          <rect x="15" y="15" width="3" height="3" fill="#92400E" />
          <rect x="13" y="13" width="3" height="3" fill="#B45309" />
          <rect x="9" y="9" width="3" height="3" fill="#D97706" />
          <rect x="7" y="6" width="3" height="4" fill="#FDE047" />
          <rect x="6" y="5" width="5" height="2" fill="#FEF08A" />
        </svg>
      );
    case 'gear':
      return (
        <svg {...common}>
          {/* Rift Archway + Twin Crystal Runes */}
          <rect x="4" y="5" width="4" height="16" fill="#475569" />
          <rect x="16" y="5" width="4" height="16" fill="#475569" />
          <rect x="6" y="3" width="12" height="4" fill="#64748B" />
          <rect x="8" y="7" width="8" height="13" fill="#0C4A6E" />
          <rect x="9" y="8" width="6" height="10" fill="#38BDF8" />
          <rect x="11" y="10" width="2" height="6" fill="#E0F2FE" />
          <rect x="3" y="19" width="18" height="2" fill="#F59E0B" />
        </svg>
      );
    case 'tower':
      return (
        <svg {...common}>
          {/* Stepped Spire Turret & Radiant Beacon */}
          <rect x="11" y="2" width="2" height="4" fill="#7DD3FC" />
          <rect x="10" y="3" width="4" height="2" fill="#E0F2FE" />
          <rect x="9" y="6" width="6" height="4" fill="#38BDF8" />
          <rect x="7" y="10" width="10" height="5" fill="#1D4ED8" />
          <rect x="5" y="15" width="14" height="6" fill="#334155" />
          <rect x="10" y="16" width="4" height="5" fill="#0F172A" />
          <rect x="11" y="11" width="2" height="3" fill="#BAE6FD" />
        </svg>
      );
    case 'cathedral':
      return (
        <svg {...common}>
          <rect x="11" y="2" width="2" height="3" fill="#E0F2FE" />
          <rect x="8" y="5" width="8" height="5" fill="#0284C7" />
          <rect x="5" y="10" width="14" height="11" fill="#1E3A5F" />
          <rect x="9" y="11" width="6" height="8" fill="#7DD3FC" />
          <rect x="11" y="12" width="2" height="6" fill="#F0F9FF" />
        </svg>
      );
    case 'mines':
      return (
        <svg {...common}>
          <rect x="4" y="4" width="16" height="3" fill="#78350F" />
          <rect x="5" y="7" width="3" height="14" fill="#5C3A21" />
          <rect x="16" y="7" width="3" height="14" fill="#5C3A21" />
          <rect x="8" y="7" width="8" height="14" fill="#1C1917" />
          <rect x="10" y="8" width="4" height="4" fill="#FDE047" />
          <rect x="9" y="15" width="6" height="5" fill="#D97706" />
        </svg>
      );
    case 'map':
      return (
        <svg {...common}>
          {/* Astrolabe Compass Emblem */}
          <rect x="5" y="4" width="14" height="16" fill="#14532D" />
          <rect x="7" y="6" width="10" height="12" fill="#064E3B" />
          <rect x="11" y="3" width="2" height="18" fill="#FBBF24" />
          <rect x="3" y="11" width="18" height="2" fill="#FBBF24" />
          <rect x="9" y="9" width="6" height="6" fill="#34D399" />
          <rect x="11" y="11" width="2" height="2" fill="#FEF08A" />
        </svg>
      );
    case 'bosses':
      return (
        <svg {...common}>
          {/* Warlord Crown & Crimson Gem */}
          <rect x="4" y="7" width="3" height="9" fill="#F59E0B" />
          <rect x="10" y="4" width="4" height="12" fill="#FBBF24" />
          <rect x="17" y="7" width="3" height="9" fill="#F59E0B" />
          <rect x="4" y="14" width="16" height="5" fill="#D97706" />
          <rect x="6" y="16" width="12" height="2" fill="#FDE047" />
          <rect x="11" y="11" width="2" height="3" fill="#EF4444" />
        </svg>
      );
    case 'raids':
      return (
        <svg {...common}>
          {/* Crimson Siege Banner & Flame */}
          <rect x="4" y="3" width="2" height="18" fill="#CBD5E1" />
          <rect x="6" y="4" width="13" height="11" fill="#DC2626" />
          <rect x="6" y="15" width="5" height="3" fill="#991B1B" />
          <rect x="14" y="15" width="5" height="3" fill="#991B1B" />
          <rect x="11" y="6" width="3" height="6" fill="#FDE047" />
          <rect x="10" y="9" width="5" height="4" fill="#F97316" />
        </svg>
      );
    case 'materials':
      return (
        <svg {...common}>
          {/* Crossed Axe & Pickaxe */}
          <rect x="5" y="16" width="3" height="3" fill="#92400E" />
          <rect x="8" y="13" width="3" height="3" fill="#B45309" />
          <rect x="11" y="10" width="3" height="3" fill="#B45309" />
          <rect x="14" y="6" width="5" height="5" fill="#22C55E" />
          <rect x="16" y="16" width="3" height="3" fill="#78350F" />
          <rect x="13" y="13" width="3" height="3" fill="#92400E" />
          <rect x="5" y="5" width="6" height="3" fill="#94A3B8" />
          <rect x="5" y="8" width="3" height="3" fill="#CBD5E1" />
        </svg>
      );
    case 'finale':
      return (
        <svg {...common}>
          {/* Eclipsed Twin-Star Crest */}
          <rect x="7" y="4" width="10" height="16" fill="#312E81" />
          <rect x="4" y="7" width="16" height="10" fill="#4338CA" />
          <rect x="8" y="8" width="8" height="8" fill="#0F172A" />
          <rect x="10" y="6" width="4" height="12" fill="#38BDF8" />
          <rect x="6" y="10" width="12" height="4" fill="#F59E0B" />
          <rect x="10" y="10" width="4" height="4" fill="#FEF08A" />
        </svg>
      );
    case 'frostcrown':
      return (
        <svg {...common}>
          {/* Frostcrown Ice Spire Emblem */}
          <rect x="11" y="2" width="2" height="4" fill="#E0F2FE" />
          <rect x="9" y="6" width="6" height="5" fill="#38BDF8" />
          <rect x="5" y="8" width="3" height="6" fill="#7DD3FC" />
          <rect x="16" y="8" width="3" height="6" fill="#7DD3FC" />
          <rect x="7" y="11" width="10" height="10" fill="#0284C7" />
          <rect x="10" y="14" width="4" height="7" fill="#0F172A" />
          <rect x="11" y="12" width="2" height="3" fill="#A855F7" />
        </svg>
      );
    case 'sun_pyramid':
      return (
        <svg {...common}>
          {/* Stepped Sun-Stone Pyramid Emblem */}
          <rect x="10" y="3" width="4" height="4" fill="#FEF08A" />
          <rect x="9" y="7" width="6" height="3" fill="#FBBF24" />
          <rect x="7" y="10" width="10" height="4" fill="#F59E0B" />
          <rect x="4" y="14" width="16" height="6" fill="#B45309" />
          <rect x="10" y="15" width="4" height="5" fill="#1C1917" />
        </svg>
      );
    case 'jade_fault_sanctum':
      return (
        <svg {...common}>
          {/* Jade Crystal Fissure Emblem */}
          <rect x="5" y="4" width="14" height="16" fill="#1E293B" />
          <rect x="10" y="3" width="4" height="18" fill="#10B981" />
          <rect x="11" y="5" width="2" height="14" fill="#6EE7B7" />
          <rect x="7" y="8" width="3" height="8" fill="#047857" />
          <rect x="14" y="8" width="3" height="8" fill="#047857" />
          <rect x="9" y="11" width="6" height="2" fill="#A855F7" />
        </svg>
      );
    case 'obsidian_sunforge_core':
      return (
        <svg {...common}>
          {/* Obsidian Crucible & Molten Core Emblem */}
          <rect x="4" y="4" width="4" height="16" fill="#334155" />
          <rect x="16" y="4" width="4" height="16" fill="#334155" />
          <rect x="6" y="16" width="12" height="5" fill="#1E293B" />
          <rect x="8" y="7" width="8" height="9" fill="#E11D48" />
          <rect x="9" y="9" width="6" height="5" fill="#F97316" />
          <rect x="11" y="10" width="2" height="3" fill="#FEF08A" />
        </svg>
      );
  }
};

/** Crisp pixel-art backdrops matching the staggered Bento directory cards & dungeons */
const PixelCardArt: React.FC<{
  scene:
    | 'frostcrown'
    | 'sun_pyramid'
    | 'jade_fault_sanctum'
    | 'obsidian_sunforge_core'
    | 'portal'
    | 'cathedral'
    | 'mines'
    | 'mapgate'
    | 'terramap'
    | 'coliseum'
    | 'raids'
    | 'materials'
    | 'harbinger'
    | 'bramok';
}> = ({ scene }) => {
  if (scene === 'frostcrown') {
    return (
      <svg viewBox="0 0 160 96" shapeRendering="crispEdges" className="w-full h-full object-cover pixelated">
        {/* Glacial Night Sky & Aurora */}
        <rect width="160" height="96" fill="#0B1629" />
        <rect x="0" y="10" width="160" height="16" fill="#0F2542" />
        <rect x="18" y="12" width="44" height="4" fill="#0EA5E9" opacity="0.35" />
        <rect x="86" y="16" width="54" height="4" fill="#38BDF8" opacity="0.3" />
        <rect x="42" y="8" width="38" height="3" fill="#A855F7" opacity="0.3" />
        {/* Distant Jagged Snow Peaks */}
        <rect x="0" y="54" width="36" height="42" fill="#1E3A5F" />
        <rect x="8" y="42" width="20" height="14" fill="#334155" />
        <rect x="12" y="38" width="10" height="6" fill="#BAE6FD" />
        <rect x="122" y="50" width="38" height="46" fill="#1E3A5F" />
        <rect x="130" y="38" width="22" height="14" fill="#334155" />
        <rect x="136" y="34" width="10" height="6" fill="#BAE6FD" />
        {/* Floating Frostcrown Crown Shards */}
        <rect x="77" y="4" width="6" height="8" fill="#38BDF8" />
        <rect x="79" y="2" width="2" height="10" fill="#E0F2FE" />
        <rect x="65" y="10" width="4" height="7" fill="#7DD3FC" />
        <rect x="91" y="10" width="4" height="7" fill="#7DD3FC" />
        {/* Frostcrown Spire Central Tower */}
        <rect x="74" y="15" width="12" height="16" fill="#0284C7" />
        <rect x="68" y="26" width="24" height="22" fill="#1E3A5F" />
        <rect x="60" y="44" width="40" height="36" fill="#162944" />
        {/* Ice Buttresses & Spire Highlights */}
        <rect x="54" y="52" width="8" height="30" fill="#0EA5E9" opacity="0.55" />
        <rect x="98" y="52" width="8" height="30" fill="#0EA5E9" opacity="0.55" />
        <rect x="76" y="19" width="8" height="10" fill="#BAE6FD" />
        <rect x="74" y="32" width="12" height="10" fill="#38BDF8" />
        <rect x="78" y="34" width="4" height="6" fill="#E0F2FE" />
        {/* Gatehouse Void-Frost Portal */}
        <rect x="70" y="56" width="20" height="26" fill="#0B1220" />
        <rect x="74" y="60" width="12" height="22" fill="#7E22CE" />
        <rect x="77" y="63" width="6" height="16" fill="#38BDF8" />
        {/* Snow Shelf Ground & Snowfall */}
        <rect y="80" width="160" height="16" fill="#0F172A" />
        <rect y="78" width="160" height="4" fill="#7DD3FC" opacity="0.5" />
        <rect x="24" y="24" width="2" height="2" fill="#E0F2FE" />
        <rect x="48" y="32" width="2" height="2" fill="#BAE6FD" />
        <rect x="112" y="22" width="2" height="2" fill="#E0F2FE" />
        <rect x="142" y="28" width="2" height="2" fill="#BAE6FD" />
      </svg>
    );
  }
  if (scene === 'sun_pyramid') {
    return (
      <svg viewBox="0 0 160 96" shapeRendering="crispEdges" className="w-full h-full object-cover pixelated">
        {/* Blazing Desert Sky & Solar Disc */}
        <rect width="160" height="96" fill="#2A170C" />
        <rect y="18" width="160" height="36" fill="#451A03" />
        <rect x="112" y="10" width="22" height="22" fill="#F59E0B" opacity="0.45" />
        <rect x="116" y="14" width="14" height="14" fill="#FDE047" />
        {/* Rolling Dunes */}
        <rect y="68" width="160" height="28" fill="#78350F" />
        <rect x="0" y="74" width="90" height="22" fill="#92400E" />
        {/* Flanking Obelisks */}
        <rect x="18" y="40" width="10" height="34" fill="#B45309" />
        <rect x="20" y="34" width="6" height="6" fill="#FBBF24" />
        <rect x="132" y="40" width="10" height="34" fill="#B45309" />
        <rect x="134" y="34" width="6" height="6" fill="#FBBF24" />
        {/* Stepped Great Sun-Stone Pyramid */}
        <rect x="74" y="16" width="12" height="10" fill="#FEF08A" />
        <rect x="64" y="26" width="32" height="10" fill="#F59E0B" />
        <rect x="52" y="36" width="56" height="12" fill="#D97706" />
        <rect x="40" y="48" width="80" height="14" fill="#B45309" />
        <rect x="28" y="62" width="104" height="16" fill="#92400E" />
        {/* Sun-Stone Trim & Shadowed Tomb Gate */}
        <rect x="64" y="26" width="32" height="2" fill="#FDE047" />
        <rect x="52" y="36" width="56" height="2" fill="#FBBF24" />
        <rect x="40" y="48" width="80" height="2" fill="#F59E0B" />
        <rect x="70" y="58" width="20" height="20" fill="#1C1917" />
        <rect x="74" y="62" width="12" height="16" fill="#F59E0B" opacity="0.35" />
      </svg>
    );
  }
  if (scene === 'jade_fault_sanctum') {
    return (
      <svg viewBox="0 0 160 96" shapeRendering="crispEdges" className="w-full h-full object-cover pixelated">
        {/* Deep Cavern Twilight */}
        <rect width="160" height="96" fill="#081C18" />
        <rect y="48" width="160" height="48" fill="#0D2822" />
        {/* Left & Right Fractured Sanctum Walls */}
        <rect x="18" y="24" width="46" height="56" fill="#1E293B" />
        <rect x="96" y="24" width="46" height="56" fill="#1E293B" />
        <rect x="24" y="18" width="12" height="62" fill="#334155" />
        <rect x="124" y="18" width="12" height="62" fill="#334155" />
        {/* Glowing Jade Crystal Fault Vein & Void Rift */}
        <rect x="64" y="10" width="32" height="72" fill="#064E3B" />
        <rect x="72" y="8" width="16" height="74" fill="#10B981" />
        <rect x="76" y="12" width="8" height="66" fill="#6EE7B7" />
        <rect x="78" y="28" width="4" height="26" fill="#A855F7" />
        {/* Floating Jade Monoliths */}
        <rect x="42" y="14" width="8" height="14" fill="#34D399" />
        <rect x="110" y="16" width="8" height="14" fill="#34D399" />
        {/* Mossy Steps & Fissure Floor */}
        <rect x="12" y="76" width="136" height="20" fill="#111827" />
        <rect x="68" y="76" width="24" height="20" fill="#059669" />
        <rect x="34" y="54" width="18" height="4" fill="#10B981" opacity="0.6" />
        <rect x="108" y="54" width="18" height="4" fill="#10B981" opacity="0.6" />
      </svg>
    );
  }
  if (scene === 'obsidian_sunforge_core') {
    return (
      <svg viewBox="0 0 160 96" shapeRendering="crispEdges" className="w-full h-full object-cover pixelated">
        {/* Volcanic Caldera Sky */}
        <rect width="160" height="96" fill="#1A090D" />
        <rect y="56" width="160" height="40" fill="#2A0F14" />
        {/* Flanking Obsidian Bastion Chimneys */}
        <rect x="16" y="14" width="24" height="68" fill="#1E293B" />
        <rect x="22" y="8" width="12" height="8" fill="#334155" />
        <rect x="120" y="14" width="24" height="68" fill="#1E293B" />
        <rect x="126" y="8" width="12" height="8" fill="#334155" />
        {/* Embers Above Chimneys */}
        <rect x="26" y="3" width="4" height="4" fill="#F97316" />
        <rect x="130" y="3" width="4" height="4" fill="#FDE047" />
        {/* Obsidian Citadel Frame */}
        <rect x="40" y="24" width="80" height="58" fill="#0F172A" />
        <rect x="46" y="20" width="16" height="62" fill="#334155" />
        <rect x="98" y="20" width="16" height="62" fill="#334155" />
        {/* Blazing Molten Solar Crucible Core */}
        <rect x="62" y="28" width="36" height="36" fill="#E11D48" />
        <rect x="66" y="32" width="28" height="28" fill="#F97316" />
        <rect x="72" y="38" width="16" height="16" fill="#FDE047" />
        <rect x="76" y="42" width="8" height="8" fill="#FEF9C3" />
        {/* Lava Channels */}
        <rect x="0" y="82" width="160" height="14" fill="#090D16" />
        <rect x="52" y="76" width="56" height="6" fill="#EF4444" />
        <rect x="64" y="78" width="32" height="4" fill="#FBBF24" />
      </svg>
    );
  }
  if (scene === 'portal') {
    return (
      <svg viewBox="0 0 120 96" shapeRendering="crispEdges" className="w-full h-full object-cover pixelated">
        <rect width="120" height="96" fill="#132238" />
        <rect y="64" width="120" height="32" fill="#1E3A2F" />
        <rect x="0" y="54" width="24" height="16" fill="#0F291E" />
        <rect x="92" y="50" width="28" height="20" fill="#0F291E" />
        {/* Stone Archway */}
        <rect x="34" y="22" width="52" height="52" fill="#334155" />
        <rect x="38" y="18" width="44" height="8" fill="#475569" />
        <rect x="44" y="30" width="32" height="44" fill="#0B1324" />
        {/* Swirling Cyan Portal */}
        <rect x="48" y="34" width="24" height="36" fill="#0284C7" />
        <rect x="52" y="38" width="16" height="28" fill="#38BDF8" />
        <rect x="56" y="44" width="8" height="16" fill="#E0F2FE" />
        {/* Moss & Stone Highlights */}
        <rect x="34" y="22" width="12" height="6" fill="#4ADE80" />
        <rect x="74" y="26" width="12" height="5" fill="#22C55E" />
        <rect x="46" y="72" width="28" height="4" fill="#64748B" />
      </svg>
    );
  }
  if (scene === 'cathedral') {
    return (
      <svg viewBox="0 0 120 96" shapeRendering="crispEdges" className="w-full h-full object-cover pixelated">
        <rect width="120" height="96" fill="#0D192B" />
        <rect x="18" y="12" width="84" height="84" fill="#162944" />
        <rect x="28" y="20" width="64" height="76" fill="#0B1322" />
        {/* Stained Glass Arch & Pillars */}
        <rect x="34" y="24" width="8" height="64" fill="#1E3A5F" />
        <rect x="78" y="24" width="8" height="64" fill="#1E3A5F" />
        <rect x="46" y="18" width="28" height="56" fill="#0284C7" />
        <rect x="50" y="22" width="20" height="48" fill="#7DD3FC" />
        <rect x="56" y="30" width="8" height="34" fill="#E0F2FE" />
        {/* Glowing Steps */}
        <rect x="36" y="76" width="48" height="6" fill="#38BDF8" opacity="0.45" />
        <rect x="26" y="82" width="68" height="14" fill="#1E293B" />
      </svg>
    );
  }
  if (scene === 'mines') {
    return (
      <svg viewBox="0 0 120 96" shapeRendering="crispEdges" className="w-full h-full object-cover pixelated">
        <rect width="120" height="96" fill="#17110C" />
        <rect x="14" y="14" width="92" height="82" fill="#261B12" />
        <rect x="28" y="22" width="64" height="74" fill="#120D09" />
        {/* Timber Beams & Descending Shaft */}
        <rect x="30" y="20" width="8" height="72" fill="#5C3A21" />
        <rect x="82" y="20" width="8" height="72" fill="#5C3A21" />
        <rect x="26" y="16" width="68" height="8" fill="#78350F" />
        {/* Amber Lantern & Glowing Ore Seam */}
        <rect x="56" y="26" width="8" height="10" fill="#FDE047" />
        <rect x="48" y="42" width="24" height="10" fill="#F59E0B" opacity="0.55" />
        <rect x="38" y="64" width="44" height="8" fill="#B45309" opacity="0.65" />
        <rect x="22" y="80" width="76" height="16" fill="#292524" />
      </svg>
    );
  }
  if (scene === 'mapgate') {
    return (
      <svg viewBox="0 0 120 64" shapeRendering="crispEdges" className="w-full h-full object-cover pixelated">
        <rect width="120" height="64" fill="#162A24" />
        <rect y="46" width="120" height="18" fill="#1E3B2B" />
        <rect x="34" y="8" width="52" height="44" fill="#475569" />
        <rect x="40" y="12" width="40" height="36" fill="#1E293B" />
        <rect x="48" y="18" width="24" height="24" fill="#0EA5E9" />
        <rect x="54" y="24" width="12" height="12" fill="#BAE6FD" />
        <rect x="20" y="26" width="16" height="22" fill="#166534" />
        <rect x="84" y="22" width="18" height="26" fill="#15803D" />
      </svg>
    );
  }
  if (scene === 'terramap') {
    return (
      <svg viewBox="0 0 120 64" shapeRendering="crispEdges" className="w-full h-full object-cover pixelated">
        <rect width="120" height="64" fill="#23160E" />
        <rect y="44" width="120" height="20" fill="#4B2E19" />
        <rect x="14" y="18" width="24" height="28" fill="#78350F" />
        <rect x="46" y="12" width="28" height="34" fill="#92400E" />
        <rect x="82" y="20" width="24" height="26" fill="#78350F" />
        <rect x="54" y="18" width="12" height="10" fill="#FBBF24" />
      </svg>
    );
  }
  if (scene === 'coliseum') {
    return (
      <svg viewBox="0 0 120 90" shapeRendering="crispEdges" className="w-full h-full object-cover pixelated">
        <rect width="120" height="90" fill="#2A201A" />
        <rect y="58" width="120" height="32" fill="#574332" />
        <rect x="10" y="24" width="100" height="38" fill="#78614B" />
        {/* Coliseum Arches & Red War Banners */}
        <rect x="22" y="30" width="12" height="26" fill="#1E1712" />
        <rect x="44" y="30" width="12" height="26" fill="#1E1712" />
        <rect x="66" y="30" width="12" height="26" fill="#1E1712" />
        <rect x="88" y="30" width="12" height="26" fill="#1E1712" />
        <rect x="34" y="18" width="8" height="24" fill="#DC2626" />
        <rect x="78" y="18" width="8" height="24" fill="#DC2626" />
        <rect x="54" y="20" width="12" height="10" fill="#FBBF24" />
      </svg>
    );
  }
  if (scene === 'raids') {
    return (
      <svg viewBox="0 0 120 96" shapeRendering="crispEdges" className="w-full h-full object-cover pixelated">
        <rect width="120" height="96" fill="#1E1B33" />
        <rect y="64" width="120" height="32" fill="#2B243F" />
        {/* Citadel Keep */}
        <rect x="14" y="42" width="44" height="36" fill="#475569" />
        <rect x="20" y="32" width="14" height="46" fill="#64748B" />
        {/* Wyvern / Dragon & Fireball */}
        <rect x="72" y="14" width="28" height="10" fill="#B45309" />
        <rect x="64" y="20" width="20" height="8" fill="#D97706" />
        <rect x="86" y="22" width="18" height="6" fill="#92400E" />
        <rect x="26" y="24" width="14" height="14" fill="#A855F7" />
        <rect x="30" y="28" width="6" height="6" fill="#FDE047" />
        <rect x="52" y="22" width="10" height="4" fill="#F97316" />
      </svg>
    );
  }
  if (scene === 'materials') {
    return (
      <svg viewBox="0 0 120 84" shapeRendering="crispEdges" className="w-full h-full object-cover pixelated">
        {/* Left half Timber Woods, Right half Stone Mine */}
        <rect width="60" height="84" fill="#172A1E" />
        <rect x="60" width="60" height="84" fill="#231D18" />
        <rect y="58" width="120" height="26" fill="#3B2F24" />
        {/* Timber Logs & Trees */}
        <rect x="12" y="18" width="18" height="26" fill="#15803D" />
        <rect x="18" y="42" width="6" height="18" fill="#78350F" />
        <rect x="34" y="48" width="18" height="10" fill="#B45309" />
        {/* Stone Quarry & Gold/Crystal Cart */}
        <rect x="68" y="16" width="44" height="44" fill="#44403C" />
        <rect x="74" y="24" width="32" height="36" fill="#1C1917" />
        <rect x="82" y="44" width="16" height="12" fill="#64748B" />
        <rect x="85" y="40" width="10" height="5" fill="#FBBF24" />
      </svg>
    );
  }
  if (scene === 'bramok') {
    return (
      <svg viewBox="0 0 120 96" shapeRendering="crispEdges" className="w-full h-full object-cover pixelated">
        <rect width="120" height="96" fill="#1B120C" />
        <rect y="54" width="120" height="42" fill="#291A10" />
        <rect x="38" y="18" width="44" height="36" fill="#92400E" opacity="0.4" />
        <rect x="48" y="22" width="24" height="34" fill="#D97706" />
        <rect x="54" y="14" width="12" height="10" fill="#FDE047" />
        <rect x="0" y="68" width="120" height="5" fill="#F59E0B" opacity="0.45" />
        <rect x="16" y="78" width="88" height="4" fill="#FBBF24" opacity="0.3" />
      </svg>
    );
  }
  // harbinger
  return (
    <svg viewBox="0 0 120 96" shapeRendering="crispEdges" className="w-full h-full object-cover pixelated">
      <rect width="120" height="96" fill="#18122B" />
      <rect y="48" width="120" height="48" fill="#0F172A" />
      <rect x="44" y="14" width="32" height="32" fill="#0284C7" opacity="0.35" />
      <rect x="52" y="22" width="16" height="28" fill="#38BDF8" />
      <rect x="56" y="14" width="8" height="8" fill="#FEF08A" />
      {/* Wave Crests */}
      <rect x="0" y="64" width="120" height="6" fill="#0EA5E9" opacity="0.5" />
      <rect x="12" y="76" width="96" height="4" fill="#7DD3FC" opacity="0.35" />
    </svg>
  );
};

export const TrialsView: React.FC<TrialsViewProps> = ({
  state,
  stats,
  highestStage,
  section: controlledSection,
  onSectionChange,
  materialTab: controlledMaterialTab,
  onMaterialTabChange,
  onChallengeBoss,
  onEnterDungeonDifficulty,
  onSweepMaterialDungeon,
  onOpenCathedral,
  onOpenMines,
  onCraftFrostspireLegendary,
  onOpenWorldMap,
  onOpenTerravoraMap,
  onChallengeHarbinger,
  onChallengeTerravoraHarbinger,
}) => {
  const [forkMode, setForkMode] = useState<
    null | 'tower' | 'bosses' | 'raids' | 'map' | 'finale'
  >(null);
  const [bossActTab, setBossActTab] = useState<'act1' | 'act2'>(() =>
    state.currentContinentId === 'earth' ? 'act2' : 'act1'
  );
  const [localSection, setLocalSection] = useState<DirectorySection>('directory');
  const [localMaterialTab, setLocalMaterialTab] = useState<'wood' | 'stone'>('wood');
  const section = controlledSection ?? localSection;
  const setSection = (next: DirectorySection) => {
    setLocalSection(next);
    if (next === 'directory') {
      setForkMode(null);
    }
    onSectionChange?.(next);
  };
  const materialTab = controlledMaterialTab ?? localMaterialTab;
  const setMaterialTab = (next: 'wood' | 'stone') => {
    setLocalMaterialTab(next);
    onMaterialTabChange?.(next);
  };

  const cathedralFloor = state.cathedralHighestFloor ?? 0;
  const minesDepth = state.minesHighestSubFloor ?? 0;
  const terravoraUnlocked = state.reclaimedContinents.includes('water');
  const minesUnlocked =
    terravoraUnlocked &&
    (state.reclaimedContinents.includes('earth') ||
      state.liberatedNodes.includes('canyon_ward_2') ||
      state.liberatedNodes.includes('canyon_ward'));
  const crests = state.frostspireCrests ?? 0;
  const normalCleared = Boolean(
    state.frostspireNormalCleared || state.liberatedNodes.includes('frostcrown_spire')
  );
  const woodStock = state.materials.wood ?? 0;
  const stoneStock = state.materials.stone ?? 0;

  const bossTrialsList = PELAGOS_BOSS_TRIAL_STAGES;
  const terraBossTrialsList = TERRAVORA_BOSS_TRIAL_STAGES;

  if (section === 'directory') {
    if (forkMode !== null) {
      const forkMeta: Record<
        Exclude<typeof forkMode, null>,
        { title: string; subtitle: string; accent: string; logo: DirectoryLogoKind }
      > = {
        tower: {
          title: 'Tower Ascent',
          subtitle: 'Choose Cathedral (Act I) or The Deep Mines (Act II)',
          accent: 'text-sky-300',
          logo: 'tower',
        },
        bosses: {
          title: 'Boss Trials',
          subtitle: 'Choose Pelagos Bosses (Act I) or Terravora Bosses (Act II)',
          accent: 'text-amber-300',
          logo: 'bosses',
        },
        raids: {
          title: 'Realm Raids',
          subtitle: 'Choose Pelagos Camps & HQs or Terravora Outposts & Strongholds',
          accent: 'text-rose-300',
          logo: 'raids',
        },
        map: {
          title: 'Map Exploration',
          subtitle: 'Choose Pelagos World or Terravora Campaign',
          accent: 'text-emerald-300',
          logo: 'map',
        },
        finale: {
          title: 'Realm Finale',
          subtitle: 'Choose Pelagos Finale (Thalassa) or Terravora Finale (Bramok)',
          accent: 'text-indigo-300',
          logo: 'finale',
        },
      };
      const meta = forkMeta[forkMode];

      return (
        <div className="flex flex-col gap-3">
          <div className="rounded-2xl bg-[#10141C] border-2 border-[#0B0E14] pixel-panel text-white p-3.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                onClick={() => setForkMode(null)}
                className="px-2.5 py-1.5 rounded-xl bg-[#1C2333] hover:bg-[#273147] border border-slate-700 text-xs font-bold flex items-center gap-1 shrink-0"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Directory</span>
              </button>
              <div className="w-8 h-8 rounded-lg bg-[#1A2130] border border-slate-700 flex items-center justify-center shrink-0">
                <DirectoryLogo kind={meta.logo} size={20} />
              </div>
              <div className="min-w-0">
                <h2 className={`text-sm sm:text-base font-extrabold font-pixel truncate ${meta.accent}`}>
                  {meta.title}
                </h2>
                <p className="text-[11px] text-slate-400 truncate">{meta.subtitle}</p>
              </div>
            </div>
          </div>

          {forkMode === 'tower' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={onOpenCathedral}
                className="group relative h-[210px] sm:h-[240px] rounded-2xl overflow-hidden border-2 border-[#0B0E14] hover:border-sky-400 pixel-panel text-left transition-all"
              >
                <PixelCardArt scene="cathedral" />
                <div className="absolute inset-0 bg-gradient-to-b from-[#070B14]/85 via-transparent to-[#070B14]/85" />
                <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2">
                  <div>
                    <div className="text-[10px] font-mono-num text-sky-300 font-bold">
                      Act I · Pelagos
                    </div>
                    <div className="text-sm sm:text-base font-extrabold font-pixel text-white drop-shadow mt-0.5">
                      Glass-Tide Cathedral
                    </div>
                    <div className="text-[11px] font-mono-num text-sky-200 font-bold mt-0.5">
                      Floor {cathedralFloor}/100
                    </div>
                  </div>
                  <span className="w-8 h-8 rounded-lg bg-[#0B1220]/90 border border-sky-400/60 flex items-center justify-center shrink-0">
                    <DirectoryLogo kind="cathedral" size={20} />
                  </span>
                </div>
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono-num text-emerald-200 font-bold">
                  <span>Ascending Tower</span>
                  <span>∞ Tries · Single-Clear</span>
                </div>
              </button>

              <button
                type="button"
                disabled={!minesUnlocked || !onOpenMines}
                onClick={() => onOpenMines?.()}
                className="group relative h-[210px] sm:h-[240px] rounded-2xl overflow-hidden border-2 border-[#0B0E14] hover:border-amber-400 pixel-panel text-left transition-all disabled:opacity-60"
              >
                <PixelCardArt scene="mines" />
                <div className="absolute inset-0 bg-gradient-to-b from-[#0C0906]/85 via-transparent to-[#0C0906]/85" />
                <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2">
                  <div>
                    <div className="text-[10px] font-mono-num text-amber-300 font-bold">
                      Act II · Terravora
                    </div>
                    <div className="text-sm sm:text-base font-extrabold font-pixel text-amber-100 drop-shadow mt-0.5">
                      The Deep Mines
                    </div>
                    <div className="text-[11px] font-mono-num text-amber-200 font-bold mt-0.5">
                      {minesUnlocked
                        ? `Sub-${minesDepth}/100`
                        : terravoraUnlocked
                        ? 'Clear II-3 Canyon Ward'
                        : 'Clear Pelagos to Unlock'}
                    </div>
                  </div>
                  <span className="w-8 h-8 rounded-lg bg-[#1A120B]/90 border border-amber-400/60 flex items-center justify-center shrink-0">
                    {minesUnlocked ? (
                      <DirectoryLogo kind="mines" size={20} />
                    ) : (
                      <Lock className="w-4 h-4 text-slate-400" />
                    )}
                  </span>
                </div>
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono-num text-amber-200 font-bold">
                  <span>10 Strata</span>
                  <span>∞ Tries · Single-Clear</span>
                </div>
              </button>
            </div>
          )}

          {forkMode === 'bosses' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setBossActTab('act1');
                  setSection('bosses');
                }}
                className="group relative h-[210px] sm:h-[240px] rounded-2xl overflow-hidden border-2 border-[#0B0E14] hover:border-amber-400 pixel-panel text-left transition-all"
              >
                <PixelCardArt scene="coliseum" />
                <div className="absolute inset-0 bg-gradient-to-b from-[#070B14]/85 via-transparent to-[#070B14]/85" />
                <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2">
                  <div>
                    <div className="text-[10px] font-mono-num text-sky-300 font-bold">
                      Act I · Pelagos
                    </div>
                    <div className="text-sm sm:text-base font-extrabold font-pixel text-white drop-shadow mt-0.5">
                      Pelagos Bosses
                    </div>
                    <div className="text-[11px] font-mono-num text-amber-200 font-bold mt-0.5">
                      {bossTrialsList.length} Chapter Rematches
                    </div>
                  </div>
                  <span className="w-8 h-8 rounded-lg bg-[#0B1220]/90 border border-amber-400/60 flex items-center justify-center shrink-0">
                    <DirectoryLogo kind="bosses" size={20} />
                  </span>
                </div>
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono-num text-amber-200 font-bold">
                  <span>Vorn · Vaelor · Pyra</span>
                  <span>Seals &amp; Shards</span>
                </div>
              </button>

              <button
                type="button"
                disabled={!terravoraUnlocked}
                onClick={() => {
                  setBossActTab('act2');
                  setSection('bosses');
                }}
                className="group relative h-[210px] sm:h-[240px] rounded-2xl overflow-hidden border-2 border-[#0B0E14] hover:border-amber-400 pixel-panel text-left transition-all disabled:opacity-60"
              >
                <PixelCardArt scene="coliseum" />
                <div className="absolute inset-0 bg-gradient-to-b from-[#170C07]/85 via-transparent to-[#0C0906]/85" />
                <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2">
                  <div>
                    <div className="text-[10px] font-mono-num text-amber-300 font-bold">
                      Act II · Terravora
                    </div>
                    <div className="text-sm sm:text-base font-extrabold font-pixel text-amber-100 drop-shadow mt-0.5">
                      Terravora Bosses
                    </div>
                    <div className="text-[11px] font-mono-num text-amber-200 font-bold mt-0.5">
                      {terravoraUnlocked
                        ? `${terraBossTrialsList.length} Stronghold Trials`
                        : 'Clear Pelagos to Unlock'}
                    </div>
                  </div>
                  <span className="w-8 h-8 rounded-lg bg-[#1A120B]/90 border border-amber-400/60 flex items-center justify-center shrink-0">
                    {terravoraUnlocked ? (
                      <DirectoryLogo kind="bosses" size={20} />
                    ) : (
                      <Lock className="w-4 h-4 text-slate-400" />
                    )}
                  </span>
                </div>
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono-num text-amber-200 font-bold">
                  <span>Golg · Crag · Tharok · Vex</span>
                  <span>52k–338k CP</span>
                </div>
              </button>
            </div>
          )}

          {forkMode === 'raids' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => (onOpenWorldMap ? onOpenWorldMap() : setSection('bosses'))}
                className="group relative h-[210px] sm:h-[240px] rounded-2xl overflow-hidden border-2 border-[#0B0E14] hover:border-rose-400 pixel-panel text-left transition-all"
              >
                <PixelCardArt scene="raids" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070B14]/90 via-transparent to-[#070B14]/55" />
                <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2">
                  <span className="text-[10px] font-mono-num text-sky-300 font-bold">
                    Act I · Pelagos
                  </span>
                  <span className="w-8 h-8 rounded-lg bg-[#0B1220]/90 border border-rose-400/60 flex items-center justify-center">
                    <DirectoryLogo kind="raids" size={20} />
                  </span>
                </div>
                <div className="absolute bottom-3 left-3 right-3">
                  <div className="text-sm sm:text-base font-extrabold font-pixel text-white drop-shadow">
                    Pelagos Camps &amp; HQs
                  </div>
                  <div className="text-[11px] font-mono-num text-rose-200 font-bold mt-0.5">
                    Suppress coastal bandit &amp; eclipse strongholds
                  </div>
                </div>
              </button>

              <button
                type="button"
                disabled={!terravoraUnlocked}
                onClick={() =>
                  onOpenTerravoraMap ? onOpenTerravoraMap() : onOpenWorldMap?.()
                }
                className="group relative h-[210px] sm:h-[240px] rounded-2xl overflow-hidden border-2 border-[#0B0E14] hover:border-amber-400 pixel-panel text-left transition-all disabled:opacity-60"
              >
                <PixelCardArt scene="raids" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C0906]/90 via-transparent to-[#1B100A]/55" />
                <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2">
                  <span className="text-[10px] font-mono-num text-amber-300 font-bold">
                    Act II · Terravora
                  </span>
                  <span className="w-8 h-8 rounded-lg bg-[#1A120B]/90 border border-amber-400/60 flex items-center justify-center">
                    {terravoraUnlocked ? (
                      <DirectoryLogo kind="raids" size={20} />
                    ) : (
                      <Lock className="w-4 h-4 text-slate-400" />
                    )}
                  </span>
                </div>
                <div className="absolute bottom-3 left-3 right-3">
                  <div className="text-sm sm:text-base font-extrabold font-pixel text-amber-100 drop-shadow">
                    Terravora Camps &amp; Bastions
                  </div>
                  <div className="text-[11px] font-mono-num text-amber-200 font-bold mt-0.5">
                    {terravoraUnlocked
                      ? 'Gorgewatch, Slaghammer, Mudjaw & Ironmaw'
                      : 'Clear Pelagos to Unlock'}
                  </div>
                </div>
              </button>
            </div>
          )}

          {forkMode === 'map' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => (onOpenWorldMap ? onOpenWorldMap() : setSection('bosses'))}
                className="group relative h-[210px] sm:h-[240px] rounded-2xl overflow-hidden border-2 border-[#0B0E14] hover:border-emerald-400 pixel-panel text-left transition-all"
              >
                <PixelCardArt scene="mapgate" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070B14]/90 via-[#070B14]/25 to-transparent" />
                <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2">
                  <span className="text-[10px] font-mono-num text-sky-300 font-bold">
                    Act I · Pelagos
                  </span>
                  <span className="w-8 h-8 rounded-lg bg-[#0B1220]/90 border border-emerald-400/60 flex items-center justify-center">
                    <DirectoryLogo kind="map" size={20} />
                  </span>
                </div>
                <div className="absolute bottom-3 left-3 right-3">
                  <div className="text-sm sm:text-base font-extrabold font-pixel text-white drop-shadow">
                    Pelagos World
                  </div>
                  <div className="text-[11px] font-mono-num text-emerald-200 font-bold mt-0.5">
                    Western Archipelago &amp; Harbor Contracts
                  </div>
                </div>
              </button>

              <button
                type="button"
                disabled={!terravoraUnlocked}
                onClick={() =>
                  onOpenTerravoraMap ? onOpenTerravoraMap() : onOpenWorldMap?.()
                }
                className="group relative h-[210px] sm:h-[240px] rounded-2xl overflow-hidden border-2 border-[#0B0E14] hover:border-amber-400 pixel-panel text-left transition-all disabled:opacity-60"
              >
                <PixelCardArt scene="terramap" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C0906]/90 via-[#0C0906]/25 to-transparent" />
                <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2">
                  <span className="text-[10px] font-mono-num text-amber-300 font-bold">
                    Act II · Terravora
                  </span>
                  <span className="w-8 h-8 rounded-lg bg-[#1A120B]/90 border border-amber-400/60 flex items-center justify-center">
                    {terravoraUnlocked ? (
                      <DirectoryLogo kind="map" size={20} />
                    ) : (
                      <Lock className="w-4 h-4 text-slate-400" />
                    )}
                  </span>
                </div>
                <div className="absolute bottom-3 left-3 right-3">
                  <div className="text-sm sm:text-base font-extrabold font-pixel text-amber-100 drop-shadow">
                    Terravora Campaign
                  </div>
                  <div className="text-[11px] font-mono-num text-amber-200 font-bold mt-0.5">
                    {terravoraUnlocked
                      ? 'Eastern Earth Dominion (II-1–II-25)'
                      : 'Clear Pelagos to Unlock'}
                  </div>
                </div>
              </button>
            </div>
          )}

          {forkMode === 'finale' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() =>
                  onChallengeHarbinger ? onChallengeHarbinger() : setSection('bosses')
                }
                className="group relative h-[210px] sm:h-[240px] rounded-2xl overflow-hidden border-2 border-[#0B0E14] hover:border-indigo-400 pixel-panel text-left transition-all"
              >
                <PixelCardArt scene="harbinger" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070B14]/90 via-transparent to-[#070B14]/55" />
                <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2">
                  <span className="text-[10px] font-mono-num text-sky-300 font-bold">
                    Act I · Pelagos Finale
                  </span>
                  <span className="w-8 h-8 rounded-lg bg-[#0B1220]/90 border border-indigo-400/60 flex items-center justify-center">
                    <DirectoryLogo kind="finale" size={20} />
                  </span>
                </div>
                <div className="absolute bottom-3 left-3 right-3">
                  <div className="text-sm sm:text-base font-extrabold font-pixel text-white drop-shadow">
                    Thalassa · Finale
                  </div>
                  <div className="text-[11px] font-mono-num text-sky-200 font-bold mt-0.5">
                    Harbinger of the Abyssal Tide · 40k CP
                  </div>
                </div>
              </button>

              <button
                type="button"
                disabled={!terravoraUnlocked || !onChallengeTerravoraHarbinger}
                onClick={() => onChallengeTerravoraHarbinger?.()}
                className="group relative h-[210px] sm:h-[240px] rounded-2xl overflow-hidden border-2 border-[#0B0E14] hover:border-amber-400 pixel-panel text-left transition-all disabled:opacity-60"
              >
                <PixelCardArt scene="bramok" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C0906]/90 via-transparent to-[#0C0906]/55" />
                <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2">
                  <span className="text-[10px] font-mono-num text-amber-300 font-bold">
                    Act II · Terravora Finale · II-25
                  </span>
                  <span className="w-8 h-8 rounded-lg bg-[#1A120B]/90 border border-amber-400/60 flex items-center justify-center">
                    {terravoraUnlocked ? (
                      <DirectoryLogo kind="finale" size={20} />
                    ) : (
                      <Lock className="w-4 h-4 text-slate-400" />
                    )}
                  </span>
                </div>
                <div className="absolute bottom-3 left-3 right-3">
                  <div className="text-sm sm:text-base font-extrabold font-pixel text-amber-100 drop-shadow">
                    Bramok · Finale
                  </div>
                  <div className="text-[11px] font-mono-num text-amber-200 font-bold mt-0.5">
                    {terravoraUnlocked
                      ? 'Titan of the Split Mesa · 350k CP'
                      : 'Clear Pelagos to Unlock'}
                  </div>
                </div>
              </button>
            </div>
          )}
        </div>
      );
    }

    return (
      <div className="flex flex-col gap-3">
        {/* Compact Header Strip */}
        <div className="rounded-2xl bg-[#10141C] border-2 border-[#0B0E14] pixel-panel px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-[#172030] border border-amber-400/40 flex items-center justify-center shrink-0">
              <DirectoryLogo kind="directory" size={22} />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm sm:text-base font-extrabold font-pixel text-white truncate">
                Battle &amp; Realm Directory
              </h2>
            </div>
          </div>
          <div className="flex items-center gap-2.5 text-[11px] font-mono-num shrink-0">
            <span className="inline-flex items-center gap-1 text-amber-300 font-bold">
              <ResourceSprite kind="wood" size={14} />
              {woodStock}
            </span>
            <span className="inline-flex items-center gap-1 text-slate-200 font-bold">
              <ResourceSprite kind="stone" size={14} />
              {stoneStock}
            </span>
          </div>
        </div>

        {/* Unified Directory Bento Grid */}
        <div className="grid grid-cols-2 gap-3 items-stretch">
          {/* LEFT COLUMN */}
          <div className="flex flex-col gap-3">
            {/* 1. Gear Dungeons (Frostcrown Spire + Sun Pyramid + Jade Sanctum + Sunforge Core) */}
            <button
              type="button"
              onClick={() => setSection('gear')}
              className="group relative h-[180px] sm:h-[208px] rounded-2xl overflow-hidden border-2 border-[#0B0E14] hover:border-cyan-400 pixel-panel text-left transition-all"
            >
              <PixelCardArt scene="frostcrown" />
              <div className="absolute inset-0 bg-gradient-to-b from-[#070B14]/85 via-transparent to-[#070B14]/85" />
              <div className="absolute top-2.5 left-2.5 right-2.5 flex items-start justify-between gap-2">
                <div>
                  <div className="text-xs sm:text-sm font-extrabold font-pixel text-white drop-shadow">
                    Gear Dungeons
                  </div>
                  <div className="text-[10px] font-mono-num text-cyan-200 font-bold mt-0.5">
                    Frostcrown Spire · 4 Realms
                  </div>
                </div>
                <span className="w-8 h-8 rounded-lg bg-[#0B1220]/90 border border-cyan-400/60 flex items-center justify-center shrink-0">
                  <DirectoryLogo kind="gear" size={20} />
                </span>
              </div>
              <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between text-[10px] font-mono-num text-amber-200 font-bold">
                <span>Pyramid · Sanctum · Forge</span>
                <span>{crests}/10 Crests</span>
              </div>
            </button>

            {/* 2. Map Exploration (Pelagos & Terravora) */}
            <button
              type="button"
              onClick={() => setForkMode('map')}
              className="group relative h-[112px] sm:h-[126px] rounded-2xl overflow-hidden border-2 border-[#0B0E14] hover:border-emerald-400 pixel-panel text-left transition-all"
            >
              <PixelCardArt scene="mapgate" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070B14]/90 via-[#070B14]/25 to-transparent" />
              <div className="absolute top-2.5 right-2.5 w-8 h-8 rounded-lg bg-[#0B1220]/90 border border-emerald-400/60 flex items-center justify-center">
                <DirectoryLogo kind="map" size={20} />
              </div>
              <div className="absolute bottom-2.5 left-2.5 right-2.5">
                <div className="text-xs sm:text-sm font-extrabold font-pixel text-white drop-shadow">
                  Map Exploration
                </div>
                <div className="text-[10px] font-mono-num text-emerald-200 font-bold">
                  Pelagos · Terravora
                </div>
              </div>
            </button>

            {/* 3. Boss Trials (Pelagos & Terravora) */}
            <button
              type="button"
              onClick={() => setForkMode('bosses')}
              className="group relative h-[146px] sm:h-[164px] rounded-2xl overflow-hidden border-2 border-[#0B0E14] hover:border-amber-400 pixel-panel text-left transition-all"
            >
              <PixelCardArt scene="coliseum" />
              <div className="absolute inset-0 bg-gradient-to-b from-[#070B14]/85 via-transparent to-[#070B14]/75" />
              <div className="absolute top-2.5 left-2.5 right-2.5 flex items-start justify-between gap-2">
                <div>
                  <div className="text-xs sm:text-sm font-extrabold font-pixel text-white drop-shadow">
                    Boss Trials
                  </div>
                  <div className="text-[10px] font-mono-num text-amber-200 font-bold mt-0.5">
                    {bossTrialsList.length} Pelagos · {terraBossTrialsList.length} Terravora
                  </div>
                </div>
                <span className="w-8 h-8 rounded-lg bg-[#0B1220]/90 border border-amber-400/60 flex items-center justify-center shrink-0">
                  <DirectoryLogo kind="bosses" size={20} />
                </span>
              </div>
            </button>

            {/* 4. Material Realms (Wood & Stone) */}
            <button
              type="button"
              onClick={() => setSection('materials')}
              className="group relative h-[142px] sm:h-[162px] rounded-2xl overflow-hidden border-2 border-[#0B0E14] hover:border-amber-300 pixel-panel text-left transition-all"
            >
              <PixelCardArt scene="materials" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070B14]/90 via-[#070B14]/25 to-transparent" />
              <div className="absolute top-2.5 right-2.5 w-8 h-8 rounded-lg bg-[#0B1220]/90 border border-amber-500/60 flex items-center justify-center">
                <DirectoryLogo kind="materials" size={20} />
              </div>
              <div className="absolute bottom-2.5 left-2.5 right-2.5">
                <div className="flex items-center gap-2 text-[10px] font-mono-num font-bold text-amber-200 mb-0.5">
                  <span className="inline-flex items-center gap-1">
                    <ResourceSprite kind="wood" size={12} />
                    {woodStock}
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-200">
                    <ResourceSprite kind="stone" size={12} />
                    {stoneStock}
                  </span>
                </div>
                <div className="text-xs sm:text-sm font-extrabold font-pixel text-white drop-shadow">
                  Material Realms
                </div>
              </div>
            </button>
          </div>

          {/* RIGHT COLUMN */}
          <div className="flex flex-col gap-3">
            {/* 1. Tower Ascent (Cathedral & Deep Mines) */}
            <button
              type="button"
              onClick={() => setForkMode('tower')}
              className="group relative h-[180px] sm:h-[208px] rounded-2xl overflow-hidden border-2 border-[#0B0E14] hover:border-sky-400 pixel-panel text-left transition-all"
            >
              <PixelCardArt scene="cathedral" />
              <div className="absolute inset-0 bg-gradient-to-b from-[#070B14]/85 via-transparent to-[#070B14]/85" />
              <div className="absolute top-2.5 left-2.5 right-2.5 flex items-start justify-between gap-2">
                <div>
                  <div className="text-xs sm:text-sm font-extrabold font-pixel text-white drop-shadow">
                    Tower Ascent
                  </div>
                  <div className="text-[10px] font-mono-num text-sky-200 font-bold mt-0.5">
                    Cathedral {cathedralFloor}/100 · Mines {minesDepth}/100
                  </div>
                </div>
                <span className="w-8 h-8 rounded-lg bg-[#0B1220]/90 border border-sky-400/60 flex items-center justify-center shrink-0">
                  <DirectoryLogo kind="tower" size={20} />
                </span>
              </div>
              <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between text-[10px] font-mono-num text-emerald-200 font-bold">
                <span>Cathedral · Deep Mines</span>
                <span>∞ Tries</span>
              </div>
            </button>

            {/* 2. Realm Raids (Pelagos & Terravora) */}
            <button
              type="button"
              onClick={() => setForkMode('raids')}
              className="group relative h-[196px] sm:h-[220px] rounded-2xl overflow-hidden border-2 border-[#0B0E14] hover:border-rose-400 pixel-panel text-left transition-all"
            >
              <PixelCardArt scene="raids" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070B14]/90 via-transparent to-[#070B14]/45" />
              <div className="absolute top-2.5 right-2.5 w-8 h-8 rounded-lg bg-[#0B1220]/90 border border-rose-400/60 flex items-center justify-center">
                <DirectoryLogo kind="raids" size={20} />
              </div>
              <div className="absolute bottom-2.5 left-2.5 right-2.5">
                <div className="text-xs sm:text-sm font-extrabold font-pixel text-white drop-shadow">
                  Realm Raids
                </div>
                <div className="text-[10px] font-mono-num text-rose-200 font-bold">
                  Pelagos &amp; Terravora Camps
                </div>
              </div>
            </button>

            {/* 3. Finale (Thalassa & Bramok) */}
            <button
              type="button"
              onClick={() => setForkMode('finale')}
              className="group relative flex-1 min-h-[180px] rounded-2xl overflow-hidden border-2 border-[#0B0E14] hover:border-indigo-400 pixel-panel text-left transition-all"
            >
              <PixelCardArt scene="harbinger" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070B14]/90 via-transparent to-[#070B14]/45" />
              <div className="absolute top-2.5 right-2.5 w-8 h-8 rounded-lg bg-[#0B1220]/90 border border-indigo-400/60 flex items-center justify-center">
                <DirectoryLogo kind="finale" size={20} />
              </div>
              <div className="absolute bottom-2.5 left-2.5 right-2.5">
                <div className="text-[10px] font-mono-num text-sky-300 font-bold">
                  Act I &amp; II Harbingers
                </div>
                <div className="text-xs sm:text-sm font-extrabold font-pixel text-white drop-shadow">
                  Realm Finale
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* =====================================================================
   * SUB-VIEW 1: GEAR DUNGEONS (All 4 Separate Dungeons with Pixel Art)
   * ===================================================================== */
  if (section === 'gear') {
    const frostNormalUnlocked = highestStage >= 22 || normalCleared;
    const frostHardUnlocked = normalCleared;
    const frostCfg = DUNGEON_CONFIGS.frostcrown;

    const terravoraDungeonSpecs: Array<{
      id: Exclude<DungeonId, 'frostcrown'>;
      label: string;
      lootDesc: string;
      border: string;
      badgeColor: string;
      accentText: string;
    }> = [
      {
        id: 'sun_pyramid',
        label: 'Dungeon 1 · Terravora',
        lootDesc: 'T2 Rare, Epic & Legendary Set 1',
        border: 'border-amber-500/60',
        badgeColor: 'text-amber-300',
        accentText: 'text-amber-200',
      },
      {
        id: 'jade_fault_sanctum',
        label: 'Dungeon 2 · Terravora',
        lootDesc: 'T2 Rare, Epic & Mythic Set 1',
        border: 'border-emerald-500/60',
        badgeColor: 'text-emerald-300',
        accentText: 'text-emerald-200',
      },
      {
        id: 'obsidian_sunforge_core',
        label: 'Dungeon 3 · Terravora',
        lootDesc: 'T2 Rare, Epic & Mythic Set 2 · Insane S-Rank = 100% Mythic',
        border: 'border-rose-500/70',
        badgeColor: 'text-rose-300',
        accentText: 'text-rose-200',
      },
    ];

    return (
      <div className="flex flex-col gap-3">
        <div className="rounded-2xl bg-[#10141C] border-2 border-[#0B0E14] pixel-panel text-white p-3.5 flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setSection('directory')}
              className="px-2.5 py-1.5 rounded-xl bg-[#1C2333] hover:bg-[#273147] border border-slate-700 text-xs font-bold flex items-center gap-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Directory</span>
            </button>
            <div className="w-8 h-8 rounded-lg bg-[#0B1220] border border-cyan-400/50 flex items-center justify-center shrink-0">
              <DirectoryLogo kind="gear" size={20} />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-extrabold font-pixel text-cyan-300">
                Gear Dungeons
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono-num text-orange-200 font-bold">
              Crests: {crests}/10
            </span>
            <button
              type="button"
              disabled={crests < 10}
              onClick={onCraftFrostspireLegendary}
              className={`px-3 py-1.5 rounded-lg text-[11px] font-extrabold border transition flex items-center gap-1 ${
                crests >= 10
                  ? 'bg-orange-500 hover:bg-orange-400 text-slate-950 border-orange-300'
                  : 'bg-slate-800/80 text-slate-500 border-slate-700 cursor-not-allowed'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Forge Legendary</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
          {/* 1. Frostcrown Spire (Normal & Hard) */}
          <div className="rounded-2xl bg-[#1B202C] border-2 border-cyan-500/60 pixel-panel overflow-hidden flex flex-col justify-between">
            <div className="relative h-[136px] sm:h-[148px] overflow-hidden border-b border-slate-800">
              <PixelCardArt scene="frostcrown" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0C121E]/95 via-[#0C121E]/30 to-[#0C121E]/55" />
              <div className="absolute top-2.5 left-3 right-3 flex items-center justify-between gap-2">
                <span className="text-[10px] font-mono-num font-bold text-cyan-300">
                  Act I · Pelagos · {frostCfg.totalStages} Nodes
                </span>
                <span className="w-8 h-8 rounded-lg bg-[#0B1220]/90 border border-cyan-400/60 flex items-center justify-center shrink-0">
                  <DirectoryLogo kind="frostcrown" size={20} />
                </span>
              </div>
              <div className="absolute bottom-2.5 left-3 right-3 flex items-end justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-sm sm:text-base font-extrabold font-pixel text-white drop-shadow truncate">
                    {frostCfg.title}
                  </div>
                  <div className="text-[11px] font-bold text-cyan-200 truncate">
                    Boss: {frostCfg.bossNameByDifficulty.normal}
                  </div>
                </div>
                <div className="w-12 h-12 rounded-xl bg-[#0B1220]/90 border border-cyan-400/50 flex items-center justify-center shrink-0">
                  <MonsterSprite
                    biome={FROSTCROWN_TRIAL_STAGE.biome}
                    isBoss
                    tier="boss"
                    archetype={FROSTCROWN_TRIAL_STAGE.bossArchetype}
                    element={FROSTCROWN_TRIAL_STAGE.bossElement}
                    size={42}
                  />
                </div>
              </div>
            </div>

            <div className="p-3.5 flex flex-col gap-3 flex-1 justify-between">
              <div className="flex items-center justify-between gap-2 text-[11px] flex-wrap">
                <span className="font-bold text-cyan-200">
                  T1 Rare, Epic &amp; Legendary
                </span>
                <span className="text-[10px] font-mono-num text-slate-400">
                  D–S Rating · ❄ +1–3 Crests
                </span>
              </div>

              <div className="flex items-center gap-2 flex-wrap pt-2 border-t border-slate-800">
                <button
                  type="button"
                  disabled={!frostNormalUnlocked}
                  onClick={() => onChallengeBoss(FROSTCROWN_TRIAL_STAGE)}
                  className="pixel-btn flex-1 min-w-[120px] px-3 py-2 rounded-xl bg-cyan-400 border-2 border-[#0B0E14] text-[#0B0E14] text-xs font-extrabold flex items-center justify-center gap-1.5 disabled:opacity-35"
                >
                  {frostNormalUnlocked ? (
                    <Swords className="w-3.5 h-3.5" />
                  ) : (
                    <Lock className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {frostNormalUnlocked
                      ? `Normal · ${formatCompact(FROSTCROWN_TRIAL_STAGE.recommendedCp)}`
                      : 'Normal · Stg 22'}
                  </span>
                </button>
                <button
                  type="button"
                  disabled={!frostHardUnlocked}
                  onClick={() => onChallengeBoss(FROSTCROWN_HARD_STAGE)}
                  className="pixel-btn flex-1 min-w-[120px] px-3 py-2 rounded-xl bg-fuchsia-500 border-2 border-[#0B0E14] text-white text-xs font-extrabold flex items-center justify-center gap-1.5 disabled:opacity-35"
                >
                  {frostHardUnlocked ? (
                    <Flame className="w-3.5 h-3.5" />
                  ) : (
                    <Lock className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {frostHardUnlocked
                      ? `Hard · ${formatCompact(FROSTCROWN_HARD_STAGE.recommendedCp)}`
                      : 'Hard · Clear Normal'}
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* 2–4. Terravora Individual Dungeons (Separate Cards — NO "Terravora Dungeons" grouping) */}
          {terravoraDungeonSpecs.map((item) => {
            const cfg = DUNGEON_CONFIGS[item.id];
            const gate = getPoiAccessGate(item.id, state);
            const clears =
              state.dungeonClears?.[item.id] ??
              (state.liberatedNodes.includes(item.id) ? ['normal'] : []);
            const normalDone =
              clears.includes('normal') ||
              clears.includes('hard') ||
              clears.includes('insane') ||
              state.liberatedNodes.includes(item.id);
            const hardDone = clears.includes('hard') || clears.includes('insane');

            return (
              <div
                key={item.id}
                className={`rounded-2xl bg-[#1B202C] border-2 ${item.border} pixel-panel overflow-hidden flex flex-col justify-between`}
              >
                <div className="relative h-[136px] sm:h-[148px] overflow-hidden border-b border-slate-800">
                  <PixelCardArt scene={item.id} />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C0B10]/95 via-[#0C0B10]/25 to-[#0C0B10]/55" />
                  <div className="absolute top-2.5 left-3 right-3 flex items-center justify-between gap-2">
                    <span className={`text-[10px] font-mono-num font-bold ${item.badgeColor}`}>
                      {item.label} · {cfg.totalStages} Nodes
                    </span>
                    <div className="flex items-center gap-1.5">
                      {!gate.unlocked && (
                        <span className="px-2 py-0.5 rounded-md bg-[#16101B]/90 border border-amber-500/45 text-amber-200 text-[10px] font-bold flex items-center gap-1">
                          <Lock className="w-3 h-3 text-amber-300" />
                          <span>{gate.requirementLabel}</span>
                        </span>
                      )}
                      <span className="w-8 h-8 rounded-lg bg-[#0B0E14]/90 border border-slate-600/80 flex items-center justify-center shrink-0">
                        <DirectoryLogo kind={item.id} size={20} />
                      </span>
                    </div>
                  </div>
                  <div className="absolute bottom-2.5 left-3 right-3 flex items-end justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-sm sm:text-base font-extrabold font-pixel text-white drop-shadow truncate">
                        {cfg.title}
                      </div>
                      <div className={`text-[11px] font-bold truncate ${item.accentText}`}>
                        Boss: {cfg.bossNameByDifficulty.normal}
                      </div>
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-[#0B0E14]/90 border border-slate-600/80 flex items-center justify-center shrink-0">
                      <MonsterSprite
                        biome={cfg.biome}
                        isBoss
                        tier="boss"
                        archetype={cfg.bossArchetype}
                        element={cfg.defaultElement}
                        size={42}
                      />
                    </div>
                  </div>
                </div>

                <div className="p-3.5 flex flex-col gap-3 flex-1 justify-between">
                  <div className="flex items-center justify-between gap-2 text-[11px] flex-wrap">
                    <span className={`font-bold ${item.badgeColor}`}>{item.lootDesc}</span>
                  </div>

                  <div className="flex items-center gap-2 flex-wrap pt-2 border-t border-slate-800">
                    <button
                      type="button"
                      disabled={!gate.unlocked || !onEnterDungeonDifficulty}
                      onClick={() => onEnterDungeonDifficulty?.(item.id, 'normal')}
                      className="pixel-btn flex-1 min-w-[105px] px-3 py-2 rounded-xl bg-amber-400 border-2 border-[#0B0E14] text-[#0B0E14] text-xs font-extrabold flex items-center justify-center gap-1 disabled:opacity-35"
                    >
                      <Swords className="w-3.5 h-3.5" />
                      <span>Normal · {formatCompact(cfg.cpByDifficulty.normal ?? 80000)}</span>
                    </button>
                    <button
                      type="button"
                      disabled={!gate.unlocked || !normalDone || !onEnterDungeonDifficulty}
                      onClick={() => onEnterDungeonDifficulty?.(item.id, 'hard')}
                      className="pixel-btn flex-1 min-w-[105px] px-3 py-2 rounded-xl bg-fuchsia-500 border-2 border-[#0B0E14] text-white text-xs font-extrabold flex items-center justify-center gap-1 disabled:opacity-35"
                    >
                      <Flame className="w-3.5 h-3.5" />
                      <span>Hard · {formatCompact(cfg.cpByDifficulty.hard ?? 135000)}</span>
                    </button>
                    {cfg.supportsInsane && cfg.cpByDifficulty.insane && (
                      <button
                        type="button"
                        disabled={!gate.unlocked || !hardDone || !onEnterDungeonDifficulty}
                        onClick={() => onEnterDungeonDifficulty?.(item.id, 'insane')}
                        title="Guaranteed Mythic Set 2 on S-Rank"
                        className="pixel-btn flex-1 min-w-[125px] px-3 py-2 rounded-xl bg-rose-600 border-2 border-[#0B0E14] text-white text-xs font-extrabold flex items-center justify-center gap-1 disabled:opacity-35"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-amber-200" />
                        <span>Insane · {formatCompact(cfg.cpByDifficulty.insane)}</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  /* =====================================================================
   * SUB-VIEW 2: MATERIAL REALMS (Separated Wood & Stone Dungeons)
   * ===================================================================== */
  if (section === 'materials') {
    const activeStages = materialTab === 'wood' ? WOOD_DUNGEON_STAGES : STONE_DUNGEON_STAGES;
    const isWood = materialTab === 'wood';
    const todayKey = getTodayDayKey();
    const usedSweeps =
      state.materialSweepsDay === todayKey ? state.materialSweepsUsedToday ?? 0 : 0;
    const sweepsLeft = Math.max(0, MAX_MATERIAL_SWEEPS_PER_DAY - usedSweeps);
    const clearedList = state.clearedMaterialDungeons ?? [];

    return (
      <div className="flex flex-col gap-3">
        <div className="rounded-2xl bg-[#10141C] border-2 border-[#0B0E14] pixel-panel text-white p-3.5 flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setSection('directory')}
              className="px-2.5 py-1.5 rounded-xl bg-[#1C2333] hover:bg-[#273147] border border-slate-700 text-xs font-bold flex items-center gap-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Directory</span>
            </button>
            <div className="w-8 h-8 rounded-lg bg-[#1A1610] border border-amber-400/50 flex items-center justify-center shrink-0">
              <DirectoryLogo kind="materials" size={20} />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-extrabold font-pixel text-amber-300">
                Material Realms
              </h2>
            </div>
            <span className="px-2.5 py-1 rounded-lg bg-[#0B0E14] border border-emerald-500/40 text-[11px] font-mono-num font-bold text-emerald-300 flex items-center gap-1">
              <FastForward className="w-3 h-3" />
              Sweeps {sweepsLeft}/{MAX_MATERIAL_SWEEPS_PER_DAY}
            </span>
          </div>

          {/* Wood vs Stone Switch */}
          <div className="flex items-center gap-1 p-1 rounded-xl bg-[#0B0E14] border border-slate-800">
            <button
              type="button"
              onClick={() => setMaterialTab('wood')}
              className={`px-3 py-1.5 rounded-lg text-xs font-extrabold flex items-center gap-1.5 transition-colors ${
                isWood
                  ? 'bg-amber-500 text-[#0B0E14]'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Trees className="w-3.5 h-3.5" />
              <span>Wood Realms</span>
            </button>
            <button
              type="button"
              onClick={() => setMaterialTab('stone')}
              className={`px-3 py-1.5 rounded-lg text-xs font-extrabold flex items-center gap-1.5 transition-colors ${
                !isWood
                  ? 'bg-slate-200 text-[#0B0E14]'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Hammer className="w-3.5 h-3.5" />
              <span>Stone Realms</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {activeStages.map((stage, idx) => {
            const unlockReq = isWood
              ? idx === 0
                ? 1
                : idx === 1
                ? 16
                : 32
              : idx === 0
              ? 6
              : idx === 1
              ? 20
              : 36;
            const unlocked = highestStage >= unlockReq;
            const isClearedOnce = clearedList.includes(stage.id);
            const canSweep = Boolean(
              onSweepMaterialDungeon && unlocked && isClearedOnce && sweepsLeft > 0
            );
            const cpReady = stats.combatPower >= stage.recommendedCp * 0.8;

            return (
              <div
                key={stage.id}
                className={`rounded-2xl bg-[#1B202C] border-2 pixel-panel p-4 flex flex-col justify-between gap-3 ${
                  isWood ? 'border-amber-600/50' : 'border-slate-500/50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-xl bg-[#121620] border border-slate-700 flex items-center justify-center shrink-0">
                    <MonsterSprite
                      biome={stage.biome}
                      isBoss
                      tier="boss"
                      archetype={stage.bossArchetype}
                      element={stage.bossElement ?? stage.element}
                      size={50}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-bold text-slate-400">
                      {stage.code}
                    </div>
                    <div className="text-xs sm:text-sm font-extrabold font-pixel text-white truncate">
                      {stage.name}
                    </div>
                    <div className="text-[11px] font-mono-num text-slate-400 mt-0.5">
                      CP{' '}
                      <span className={cpReady ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}>
                        {formatCompact(stage.recommendedCp)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-slate-800 text-[11px] font-mono-num flex-wrap">
                  <div className="flex items-center gap-2.5">
                    {isWood ? (
                      <span className="inline-flex items-center gap-1 text-amber-300 font-bold">
                        <ResourceSprite kind="wood" size={14} />
                        <span>+{stage.woodReward ?? 0}</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-slate-200 font-bold">
                        <ResourceSprite kind="stone" size={14} />
                        <span>+{stage.stoneReward ?? 0}</span>
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1 text-amber-200">
                      <ResourceSprite kind="gold" size={14} />
                      <span>{formatCompact(Math.round(stage.goldReward * 1.4))}</span>
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {unlocked && onSweepMaterialDungeon && (
                      <button
                        type="button"
                        disabled={!canSweep}
                        onClick={() => onSweepMaterialDungeon(stage)}
                        title={
                          !isClearedOnce
                            ? 'Clear manually once to unlock Sweep'
                            : sweepsLeft <= 0
                            ? 'Daily sweep limit reached (3/day)'
                            : `Skip battle & claim rewards (${sweepsLeft}/${MAX_MATERIAL_SWEEPS_PER_DAY} left today)`
                        }
                        className="pixel-btn flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-sky-400 border-2 border-[#0B0E14] text-[#0B0E14] text-[11px] font-extrabold disabled:opacity-35"
                      >
                        <FastForward className="w-3 h-3" />
                        <span>{isClearedOnce ? 'Sweep' : '1st Clear'}</span>
                      </button>
                    )}

                    <button
                      type="button"
                      disabled={!unlocked}
                      onClick={() => onChallengeBoss(stage)}
                      className="pixel-btn flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#B9D86A] border-2 border-[#0B0E14] text-[#0B0E14] text-xs font-extrabold disabled:opacity-35"
                    >
                      {unlocked ? <Swords className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                      <span>{unlocked ? 'Enter' : `Stg ${unlockReq}`}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  /* =====================================================================
   * SUB-VIEW 3: BOSS TRIALS (Pelagos & Terravora Chapter Rematches)
   * ===================================================================== */
  const activeBossList = bossActTab === 'act1' ? bossTrialsList : terraBossTrialsList;

  return (
    <div className="flex flex-col gap-3">
      <div className="rounded-2xl bg-[#10141C] border-2 border-[#0B0E14] pixel-panel text-white p-3.5 flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setSection('directory')}
            className="px-2.5 py-1.5 rounded-xl bg-[#1C2333] hover:bg-[#273147] border border-slate-700 text-xs font-bold flex items-center gap-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Directory</span>
          </button>
          <div className="w-8 h-8 rounded-lg bg-[#1A1610] border border-amber-400/50 flex items-center justify-center shrink-0">
            <DirectoryLogo kind="bosses" size={20} />
          </div>
          <div>
            <h2 className="text-sm sm:text-base font-extrabold font-pixel text-amber-300">
              {bossActTab === 'act1' ? 'Pelagos Boss Trials' : 'Terravora Boss Trials'}
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center rounded-xl bg-[#0B0E14] border border-slate-700 p-0.5 text-[11px] font-bold">
            <button
              type="button"
              onClick={() => setBossActTab('act1')}
              className={`px-2.5 py-1 rounded-lg transition ${
                bossActTab === 'act1'
                  ? 'bg-sky-400 text-[#0B0E14] font-extrabold'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Act I · Pelagos
            </button>
            <button
              type="button"
              onClick={() => setBossActTab('act2')}
              className={`px-2.5 py-1 rounded-lg transition ${
                bossActTab === 'act2'
                  ? 'bg-amber-400 text-[#0B0E14] font-extrabold'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Act II · Terravora
            </button>
          </div>
        </div>
      </div>

      {bossActTab === 'act2' && !terravoraUnlocked && (
        <div className="rounded-2xl bg-[#19140E] border border-amber-500/40 px-4 py-3 text-xs text-amber-200 font-semibold">
          Defeat Harbinger Thalassa in Act I · Pelagos to unlock Terravora Boss Trials.
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {activeBossList.map((stage, idx) => {
          const unlocked =
            bossActTab === 'act1'
              ? stage.id <= highestStage + 2
              : terravoraUnlocked &&
                (idx === 0 ||
                  state.reclaimedContinents.includes('earth') ||
                  (stage.locationId ? state.liberatedNodes.includes(stage.locationId) : false) ||
                  (stage.locationId ? state.clearedOutposts.includes(stage.locationId) : false));
          const cpReady = stats.combatPower >= stage.recommendedCp * 0.8;
          const bossTier = stage.bossTier ?? 'miniboss';

          return (
            <div
              key={stage.id}
              className="rounded-2xl bg-[#1B202C] border-2 border-[#0B0E14] pixel-panel p-4 flex flex-col justify-between gap-3"
            >
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-xl bg-[#121620] border border-slate-700 flex items-center justify-center shrink-0">
                  <MonsterSprite
                    biome={stage.biome}
                    isBoss
                    tier={bossTier}
                    archetype={stage.bossArchetype}
                    element={stage.bossElement ?? stage.element}
                    size={50}
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-[11px] font-mono-num font-bold text-amber-300">
                      #{idx + 1}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-400">
                      {stage.chapterTitle ?? `Trial ${stage.code}`} · {stage.name}
                    </span>
                    <EnemyTierTag tier={bossTier} compact />
                  </div>
                  <div className="text-xs sm:text-sm font-extrabold font-pixel text-white truncate mt-0.5">
                    {stage.bossName}
                  </div>
                  <div className="text-[11px] font-mono-num mt-0.5 text-slate-400">
                    CP{' '}
                    <span className={cpReady ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}>
                      {formatCompact(stage.recommendedCp)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2.5 border-t border-slate-800 text-[11px] font-mono-num text-slate-300">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex items-center gap-1 text-amber-300 font-bold">
                    <ResourceSprite kind="gold" size={14} />
                    <span>{formatCompact(Math.round(stage.goldReward * 1.8))}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-orange-300 font-bold">
                    <ResourceSprite kind="starShards" size={14} />
                    <span>{Math.max(1, Math.round(stage.shardReward * 1.2))}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-sky-300 font-bold">
                    <ResourceSprite kind="prayerSeals" size={14} />
                    <span>25%</span>
                  </span>
                </div>
                <button
                  type="button"
                  disabled={!unlocked}
                  onClick={() => onChallengeBoss(stage)}
                  className="pixel-btn flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#B9D86A] border-2 border-[#0B0E14] text-[#0B0E14] text-xs font-extrabold disabled:opacity-35"
                >
                  <Swords className="w-3.5 h-3.5" />
                  <span>{unlocked ? 'Challenge' : 'Locked'}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
