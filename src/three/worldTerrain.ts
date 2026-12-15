import * as THREE from 'three';
import { ContinentDef, EquipSlot, GearItem, HeroClassId } from '../types/game';
import { CONTINENTS } from '../data/worldMapData';
import { fbm2D, getTerrainHeight, hash2D } from './terrainMath';
import { buildEquippedHero3D, disposeHeroObjectTree } from './heroCharacter3D';
import { buildFireDistrict, PatrolAgent } from './continents/fireDistrict';
import { buildWaterDistrict } from './continents/waterDistrict';
import { buildEarthDistrict } from './continents/earthDistrict';
import { buildAirDistrict } from './continents/airDistrict';

export { getTerrainHeight } from './terrainMath';

export interface BuiltLandmark {
  def: ContinentDef;
  group: THREE.Group;
  beaconMesh: THREE.Mesh;
  floatingParts: THREE.Object3D[];
  bobbingShips: Array<{ obj: THREE.Object3D; baseY: number; phase: number }>;
  rotatingParts: Array<{ obj: THREE.Object3D; speed: number }>;
  shrineBeacons: Record<string, THREE.Mesh>;
  outpostBeacons: Record<string, THREE.Mesh>;
  occupiedBorders: Record<string, THREE.Mesh[]>;
  occupiedEffects: Record<string, THREE.Object3D[]>;
  patrolAgents: PatrolAgent[];
  updateBattleEffects?: (
    elapsed: number,
    prologueDone: boolean,
    allZonesFree: boolean,
    isNodeFree: (nodeId: string) => boolean,
    act1Complete?: boolean
  ) => void;
  hitProxy: THREE.Mesh;
  extraHitProxies: THREE.Mesh[];
  groundY: number;
}

const _tmpColor = new THREE.Color();
const _waterColor = new THREE.Color(0x1f7a8c);
const _valleyMeadow = new THREE.Color(0x568259);
const _sunlitMeadow = new THREE.Color(0x749663);
const _cliffColor = new THREE.Color(0xc2b8a3); // Sun-bleached coastal limestone
const _alpineGranite = new THREE.Color(0x475569);
const _sandColor = new THREE.Color(0xdcc9a7); // Warm limestone coral beach
const _coralTint = new THREE.Color(0xe08e79);
const _shallowAqua = new THREE.Color(0x1c99a8);
const _snowColor = new THREE.Color(0xeef6ff);
const _glacialIce = new THREE.Color(0x67e8f9);
const _scarredEarth = new THREE.Color(0x33202d);
const _reclaimTint = new THREE.Color(0x6da879);

const OCCUPIED_HOTSPOTS: Array<[number, number, number]> = [
  [-106, -16, 14.5], // Reef Trade City
  [64, -26, 15.0], // Solstice Harbor
  [-34, 16, 10.5], // Ashen Fang
  [-84, -10, 10.5], // Dreadreef
  [12, -38, 10.5], // Rimeblight
  [38, 12, 10.5], // Gloomwake
  [-96, 42, 8.0],
  [-114, -44, 8.0],
  [-26, -24, 8.0],
  [-14, 18, 8.5],
  [24, 6, 8.5],
  [-48, 76, 8.0],
  [82, -6, 8.5],
  [46, 38, 8.0],
];

const _earthSandstone = new THREE.Color(0xc48b55);
const _earthOchre = new THREE.Color(0xa65f38);
const _earthJadeMeadow = new THREE.Color(0x528056);
const _earthBasalt = new THREE.Color(0x3b353c);
const _earthAmberGlow = new THREE.Color(0xeab308);

function getTerrainColor(
  x: number,
  z: number,
  h: number,
  slope: number,
  reclaimedIds: string[],
  out: THREE.Color
): void {
  // Continent 2: Terravora Earth Canyon & Monolith Dominion (east of x = 122)
  if (x >= 122) {
    const n = (fbm2D(x * 0.05 + 3.2, z * 0.05 - 1.9, 2) - 0.5) * 0.16;
    const mesaT = THREE.MathUtils.clamp((h - 1.5) / 5.5, 0, 1);
    const jadeMask = THREE.MathUtils.clamp(
      0.5 + 0.5 * Math.sin(x * 0.032 + z * 0.026 + n * 4.0),
      0,
      1
    );
    out.copy(_earthSandstone).lerp(_earthJadeMeadow, jadeMask * 0.62);
    if (h < 0.16) {
      out.lerp(_shallowAqua, 0.68);
    } else if (h < 0.85) {
      out.lerp(_sandColor, 0.72);
    } else if (slope > 0.22) {
      const t = THREE.MathUtils.clamp((slope - 0.22) / 0.36, 0, 1);
      const cliffCol = _tmpColor.copy(_earthOchre).lerp(_earthBasalt, THREE.MathUtils.clamp((x - 240) / 140, 0, 0.75));
      out.lerp(cliffCol, t * 0.9);
    } else if (mesaT > 0.45) {
      out.lerp(_earthOchre, (mesaT - 0.45) * 0.55);
    }
    const dVault = Math.hypot(x - 250, z - 92);
    if (dVault < 22.0) {
      out.lerp(_earthAmberGlow, (1 - dVault / 22.0) * 0.52);
    }
    if (reclaimedIds.includes('earth')) {
      out.lerp(_reclaimTint, 0.14);
    }
    out.offsetHSL(0, 0, n * 0.6);
    return;
  }

  const dWest = Math.hypot(x + 76, z - 18);
  const dCenter = Math.hypot(x + 12, z - 12);
  const dEast = Math.hypot(x - 56, z + 14);

  const wWest = 1 / (dWest * dWest + 1400);
  const wCenter = 1.25 / (dCenter * dCenter + 1600);
  const wEast = 1.15 / (dEast * dEast + 1400);
  const wSum = wWest + wCenter + wEast;

  const cW = _waterColor.clone();
  if (reclaimedIds.includes('water')) cW.lerp(_reclaimTint, 0.25);

  out.setRGB(
    (cW.r * wWest + _valleyMeadow.r * wCenter + _sunlitMeadow.r * wEast) / wSum,
    (cW.g * wWest + _valleyMeadow.g * wCenter + _sunlitMeadow.g * wEast) / wSum,
    (cW.b * wWest + _valleyMeadow.b * wCenter + _sunlitMeadow.b * wEast) / wSum
  );

  const n = (fbm2D(x * 0.055 + 2.4, z * 0.055 - 5.1, 2) - 0.5) * 0.14;
  out.offsetHSL(0, 0, n);

  // Smooth transition line: south/central limestone-turquoise Pelagos vs north frost/glacier frontier (z < -8)
  const northFrost = THREE.MathUtils.clamp((-6 - z) / 22, 0, 1);

  if (h < 0.16) {
    out.lerp(_shallowAqua, 0.78);
    if (northFrost > 0.35) {
      out.lerp(_glacialIce, northFrost * 0.38);
    }
  } else if (h < 0.72) {
    const t = THREE.MathUtils.clamp((0.72 - h) / 1.15, 0, 1);
    const shoreTarget = _tmpColor.copy(_sandColor);
    // Warm coral sand streaks in southern/central shallows
    if (northFrost < 0.3 && Math.sin(x * 0.18 + z * 0.14) > 0.35) {
      shoreTarget.lerp(_coralTint, 0.32);
    }
    if (northFrost > 0.2) {
      shoreTarget.lerp(_snowColor, northFrost * 0.65);
    }
    out.lerp(shoreTarget, t * 0.85);
  }

  // Sun-bleached limestone cliffs in south/central transitioning to cool blue-white granite & ice north
  if (slope > 0.24) {
    const t = THREE.MathUtils.clamp((slope - 0.24) / 0.38, 0, 1);
    const rockTarget = _tmpColor.copy(_cliffColor).lerp(_alpineGranite, northFrost);
    if (northFrost > 0.45 && h > 3.5) {
      rockTarget.lerp(_glacialIce, 0.32 * northFrost);
    }
    out.lerp(rockTarget, t * 0.86);
  }

  // Subtle scarring near occupied hubs; primary crimson/friendly border is rendered live by the shader
  if (!reclaimedIds.includes('water')) {
    for (let i = 0; i < OCCUPIED_HOTSPOTS.length; i++) {
      const [ox, oz, rad] = OCCUPIED_HOTSPOTS[i];
      const dOp = Math.hypot(x - ox, z - oz);
      if (dOp < rad) {
        out.lerp(_scarredEarth, (1 - dOp / rad) * 0.3);
      }
    }
  }

  // Expanded Northern Frost & Glacier Frontier (z < -8)
  if (northFrost > 0.05 && h > 1.2) {
    const elevT = THREE.MathUtils.clamp((h - 1.2) / 5.2, 0, 1);
    const snowCoverage = Math.min(0.94, northFrost * (0.48 + elevT * 0.56));
    out.lerp(_snowColor, snowCoverage);
    if (h > 6.5 || northFrost > 0.72) {
      out.lerp(_glacialIce, THREE.MathUtils.clamp((h - 4.0) / 8.0, 0.14, 0.44) * northFrost);
    }
  }
  const dCath = Math.hypot(x + 68, z + 46);
  if (dCath < 15.5 && h > 2.4) {
    out.lerp(_glacialIce, 0.42);
  }
}

export interface OceanShaderHandle {
  material: THREE.ShaderMaterial;
  depthTexture: THREE.DataTexture;
  update: (elapsed: number) => void;
  dispose: () => void;
}

/**
 * Generates an RGBA coastal bathymetry & shoreline-distance DataTexture covering [-240..560, -230..330]
 * so the ocean shader can render turquoise lagoons, shallow foam crests, and deep Pelagos/Terravora strait currents.
 */
export function createCoastalDepthTexture(chaosUnlocked: boolean): THREE.DataTexture {
  const w = 320;
  const h = 224;
  const landMask = new Float32Array(w * h);
  const heightArr = new Float32Array(w * h);

  for (let iz = 0; iz < h; iz++) {
    const wz = -230 + (iz / (h - 1)) * 560;
    for (let ix = 0; ix < w; ix++) {
      const wx = -240 + (ix / (w - 1)) * 800;
      const th = getTerrainHeight(wx, wz, chaosUnlocked);
      const idx = iz * w + ix;
      heightArr[idx] = th;
      landMask[idx] = th > 0.14 ? 1 : 0;
    }
  }

  // Fast 2-pass separable chamfer distance-to-shore field (in texel units)
  const dist = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) {
    dist[i] = landMask[i] > 0.5 ? 0 : 999;
  }
  for (let iz = 0; iz < h; iz++) {
    for (let ix = 0; ix < w; ix++) {
      const idx = iz * w + ix;
      if (dist[idx] === 0) continue;
      let d = dist[idx];
      if (ix > 0) d = Math.min(d, dist[idx - 1] + 1);
      if (iz > 0) d = Math.min(d, dist[idx - w] + 1);
      if (ix > 0 && iz > 0) d = Math.min(d, dist[idx - w - 1] + 1.414);
      if (ix + 1 < w && iz > 0) d = Math.min(d, dist[idx - w + 1] + 1.414);
      dist[idx] = d;
    }
  }
  for (let iz = h - 1; iz >= 0; iz--) {
    for (let ix = w - 1; ix >= 0; ix--) {
      const idx = iz * w + ix;
      if (dist[idx] === 0) continue;
      let d = dist[idx];
      if (ix + 1 < w) d = Math.min(d, dist[idx + 1] + 1);
      if (iz + 1 < h) d = Math.min(d, dist[idx + w] + 1);
      if (ix + 1 < w && iz + 1 < h) d = Math.min(d, dist[idx + w + 1] + 1.414);
      if (ix > 0 && iz + 1 < h) d = Math.min(d, dist[idx + w - 1] + 1.414);
      dist[idx] = d;
    }
  }

  const data = new Uint8Array(w * h * 4);
  for (let i = 0; i < w * h; i++) {
    const shoreProximity = Math.max(0, Math.min(1, 1 - dist[i] / 14));
    const depthNorm = Math.max(0, Math.min(1, (heightArr[i] + 5.5) / 6.0));
    const goldenHornT = landMask[i] > 0.5 ? 255 : 0;
    data[i * 4] = Math.round(shoreProximity * 255);
    data[i * 4 + 1] = Math.round(depthNorm * 255);
    data[i * 4 + 2] = goldenHornT;
    data[i * 4 + 3] = 255;
  }

  const tex = new THREE.DataTexture(data, w, h, THREE.RGBAFormat);
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.flipY = false;
  tex.needsUpdate = true;
  return tex;
}

export function createOceanShaderMaterial(chaosUnlocked: boolean): OceanShaderHandle {
  const depthTexture = createCoastalDepthTexture(chaosUnlocked);

  const uniforms = {
    uTime: { value: 0 },
    uDepthTex: { value: depthTexture },
    uSunDir: { value: new THREE.Vector3(-0.55, 0.72, 0.45).normalize() },
    uFogColor: { value: new THREE.Color(0x0b1324) },
  };

  const material = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: true,
    vertexShader: `
      uniform float uTime;
      varying vec3 vWorldPos;
      varying float vWaveH;

      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        float swell = sin(worldPos.x * 0.045 + uTime * 1.15) * cos(worldPos.z * 0.052 - uTime * 0.85) * 0.11;
        float chop = sin((worldPos.x + worldPos.z) * 0.14 + uTime * 2.1) * 0.045;
        worldPos.y += swell + chop;
        vWorldPos = worldPos.xyz;
        vWaveH = swell + chop;
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform sampler2D uDepthTex;
      uniform vec3 uSunDir;
      uniform vec3 uFogColor;
      varying vec3 vWorldPos;
      varying float vWaveH;

      float wavePattern(vec2 p, float t) {
        float w1 = sin(p.x * 0.24 + t * 1.4 + sin(p.y * 0.18 - t * 0.8));
        float w2 = cos(p.y * 0.29 - t * 1.15 + cos(p.x * 0.15 + t * 0.7));
        float w3 = sin((p.x - p.y) * 0.36 + t * 1.9);
        return (w1 + w2 * 0.85 + w3 * 0.5) / 2.35;
      }

      void main() {
        vec2 uv = clamp((vWorldPos.xz - vec2(-240.0, -230.0)) / vec2(800.0, 560.0), 0.002, 0.998);
        vec4 bathy = texture2D(uDepthTex, uv);
        float shore = bathy.r;
        float depthHeight = bathy.g;

        // Stylized dual-layer wave normal
        float eps = 0.45;
        float hC = wavePattern(vWorldPos.xz, uTime);
        float hX = wavePattern(vWorldPos.xz + vec2(eps, 0.0), uTime);
        float hZ = wavePattern(vWorldPos.xz + vec2(0.0, eps), uTime);
        vec3 N = normalize(vec3((hC - hX) * 0.42, 1.0, (hC - hZ) * 0.42));
        vec3 V = normalize(cameraPosition - vWorldPos);

        // Deep pelagic cobalt -> vibrant turquoise shallows + northern frost waters + eastern Aetheris sky-mist sea
        vec3 deepCol = vec3(0.032, 0.115, 0.24);
        vec3 midCol = vec3(0.055, 0.295, 0.48);
        vec3 shallowCol = vec3(0.09, 0.62, 0.72);
        vec3 lagoonTint = vec3(0.16, 0.78, 0.72);
        vec3 coralReefGlow = vec3(0.22, 0.76, 0.74);
        vec3 arcticIceTint = vec3(0.45, 0.86, 0.98);
        vec3 earthShelfTint = vec3(0.14, 0.56, 0.52);

        float pelagosMask = 1.0 - smoothstep(106.0, 140.0, vWorldPos.x);
        float northIce = smoothstep(-6.0, -34.0, vWorldPos.z) * pelagosMask;
        float earthCoastMask = smoothstep(125.0, 165.0, vWorldPos.x) * smoothstep(-25.0, 15.0, vWorldPos.z);
        float midMask = smoothstep(0.05, 0.55, shore + depthHeight * 0.25);
        float shallowMask = smoothstep(0.42, 0.92, shore);
        vec3 waterCol = mix(deepCol, midCol, midMask);
        waterCol = mix(waterCol, shallowCol, shallowMask * 0.88);
        waterCol = mix(waterCol, lagoonTint, smoothstep(0.72, 0.98, shore) * 0.52);
        waterCol = mix(waterCol, coralReefGlow, shallowMask * (1.0 - northIce) * 0.22);
        waterCol = mix(waterCol, earthShelfTint, shallowMask * earthCoastMask * 0.35);
        waterCol = mix(waterCol, arcticIceTint, northIce * (0.28 + shallowMask * 0.36));

        // Stylized wave crest highlights
        float crest = smoothstep(0.32, 0.82, hC + vWaveH * 2.5);
        waterCol += mix(vec3(0.07, 0.19, 0.26), vec3(0.18, 0.30, 0.38), northIce) * crest * (1.0 - shallowMask * 0.35);

        // Fresnel sky glow & crisp sun glints
        float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.4);
        waterCol = mix(waterCol, mix(vec3(0.24, 0.54, 0.75), vec3(0.58, 0.85, 0.98), northIce), fresnel * 0.5);

        vec3 H = normalize(uSunDir + V);
        float spec = pow(max(dot(N, H), 0.0), 96.0);
        float sunShimmer = smoothstep(0.35, 0.95, spec);
        waterCol += vec3(1.0, 0.94, 0.78) * (spec * 0.85 + sunShimmer * 0.45);

        // Animated shoreline & sea-wall surf foam
        float surfBand = smoothstep(0.55, 0.96, shore);
        float surfWave = sin(shore * 28.0 - uTime * 2.6 + hC * 2.2);
        float foamLine = smoothstep(0.42, 0.86, surfWave) * surfBand;
        float tightShoreFoam = smoothstep(0.86, 0.99, shore) * (0.65 + 0.35 * sin(uTime * 3.2 + vWorldPos.x * 0.4));
        float foam = clamp(foamLine * 0.65 + tightShoreFoam, 0.0, 1.0);
        waterCol = mix(waterCol, vec3(0.88, 0.97, 1.0), foam * 0.82);

        // Seamless distance fog matching scene.fog
        float dist = length(cameraPosition - vWorldPos);
        float fogAmt = 1.0 - exp(-pow(dist * 0.00088, 2.0));
        waterCol = mix(waterCol, uFogColor, clamp(fogAmt, 0.0, 1.0));

        float alpha = mix(0.95, 0.84, shallowMask * 0.65);
        gl_FragColor = vec4(waterCol, alpha);
      }
    `,
  });

  return {
    material,
    depthTexture,
    update: (elapsed: number) => {
      uniforms.uTime.value = elapsed;
    },
    dispose: () => {
      material.dispose();
      depthTexture.dispose();
    },
  };
}

const PELAGOS_TERRITORY_NODES: Array<{ id: string; x: number; z: number; r: number }> = [
  { id: 'reef_trade_city', x: -106, z: -16, r: 24 },
  { id: 'solstice_harbor', x: 64, z: -26, r: 25 },
  { id: 'frostcrown_spire', x: -16, z: -54, r: 26 },
  { id: 'mistwatch', x: -96, z: 42, r: 17 },
  { id: 'tidehollow', x: -114, z: -44, r: 18 },
  { id: 'frostveil_outpost', x: -26, z: -24, r: 17 },
  { id: 'reedford', x: -14, z: 18, r: 18 },
  { id: 'lumenbrook', x: 24, z: 6, r: 18 },
  { id: 'shellcove', x: -48, z: 76, r: 15 },
  { id: 'saltwind_reach', x: 82, z: -6, r: 18 },
  { id: 'amberfin_pier', x: 46, z: 38, r: 18 },
  { id: 'outpost_ashen_fang', x: -34, z: 16, r: 17 },
  { id: 'outpost_dreadreef', x: -84, z: -10, r: 17 },
  { id: 'outpost_rimeblight', x: 12, z: -38, r: 18 },
  { id: 'outpost_gloomwake', x: 38, z: 12, r: 18 },
  { id: 'megacamp_redhand', x: 10, z: 40, r: 20 },
  { id: 'megacamp_eclipse', x: -44, z: -44, r: 22 },
];

const TERRAVO_TERRITORY_NODES: Array<{ id: string; x: number; z: number; r: number }> = [
  { id: 'sandstone_crossing', x: 164, z: 114, r: 17 },
  { id: 'terracotta_landing', x: 174, z: 166, r: 17 },
  { id: 'canyon_ward', x: 176, z: 48, r: 21 },
  { id: 'ironroot_bastion', x: 192, z: 84, r: 24 },
  { id: 'outpost_gorgewatch', x: 212, z: 34, r: 18 },
  { id: 'ochre_terrace', x: 204, z: 142, r: 18 },
  { id: 'redrock_crossing', x: 288, z: 42, r: 19 },
  { id: 'sun_pyramid', x: 250, z: 92, r: 28 },
  { id: 'jade_fault_sanctum', x: 298, z: 162, r: 22 },
  { id: 'obsidian_sunforge_core', x: 376, z: 58, r: 24 },
  { id: 'outpost_slaghammer', x: 246, z: 26, r: 18 },
  { id: 'mossforge_hollow', x: 268, z: 178, r: 19 },
  { id: 'outpost_mudjaw', x: 306, z: 206, r: 19 },
  { id: 'coppervein_hold', x: 324, z: 68, r: 18 },
  { id: 'amber_quarry', x: 358, z: 92, r: 20 },
  { id: 'granite_spire', x: 336, z: 172, r: 18 },
  { id: 'cragspire_city', x: 328, z: 128, r: 24 },
  { id: 'outpost_ironmaw', x: 402, z: 54, r: 20 },
  { id: 'sunforge_citadel', x: 414, z: 108, r: 25 },
  { id: 'basalt_reach', x: 416, z: 174, r: 20 },
  { id: 'split_mesa_crag', x: 434, z: 62, r: 22 },
  { id: 'terra_ii_2a', x: 154, z: 148, r: 16 },
  { id: 'terra_ii_2b', x: 188, z: 196, r: 16 },
  { id: 'terra_ii_7a', x: 274, z: 62, r: 16 },
  { id: 'terra_ii_15a', x: 246, z: 164, r: 16 },
];

export interface DynamicTerrainHandle {
  mesh: THREE.Mesh;
  updateTerritory: (
    liberatedIds: string[],
    clearedOutposts: string[],
    reclaimedIds: string[],
    elapsed: number,
    settlementLevels?: Record<string, number>,
    extraClearedIds?: string[],
    capturedIds?: string[],
    capturedLinks?: Array<{ townId: string; campId: string }>,
    suppressedCampIds?: string[]
  ) => void;
}

export function buildContinuousTerrainMesh(
  reclaimedIds: string[],
  chaosUnlocked: boolean
): DynamicTerrainHandle {
  const width = 800;
  const depth = 560;
  const segX = 320;
  const segZ = 224;

  const geo = new THREE.PlaneGeometry(width, depth, segX, segZ);
  geo.rotateX(-Math.PI / 2);
  geo.translate(160, 0, 50);

  const pos = geo.attributes.position;
  const count = pos.count;
  const heights = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const h = getTerrainHeight(x, z, chaosUnlocked);
    heights[i] = h;
    pos.setY(i, h);
  }

  geo.computeVertexNormals();
  const normals = geo.attributes.normal;
  const colors = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const h = heights[i];
    const ny = normals.getY(i);
    const slope = 1 - Math.max(0, ny);
    getTerrainColor(x, z, h, slope, reclaimedIds, _tmpColor);
    colors[i * 3] = _tmpColor.r;
    colors[i * 3 + 1] = _tmpColor.g;
    colors[i * 3 + 2] = _tmpColor.b;
  }

  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const uniforms = {
    uTime: { value: 0 },
    uAllClear: { value: 0 },
    uEarthAllClear: { value: 0 },
    uEarthActive: { value: 0 },
    uFriendly: { value: Array.from({ length: 44 }, () => new THREE.Vector4(0, 0, 10, 0)) },
    uEnemy: { value: Array.from({ length: 44 }, () => new THREE.Vector4(0, 0, 10, 0)) },
    uCaptureLinks: { value: Array.from({ length: 4 }, () => new THREE.Vector4(0, 0, 0, 0)) },
    uCaptureLinkActive: { value: [0, 0, 0, 0] },
  };

  const mat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.88,
    metalness: 0.06,
    flatShading: true,
  });

  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uniforms.uTime;
    shader.uniforms.uAllClear = uniforms.uAllClear;
    shader.uniforms.uEarthAllClear = uniforms.uEarthAllClear;
    shader.uniforms.uEarthActive = uniforms.uEarthActive;
    shader.uniforms.uFriendly = uniforms.uFriendly;
    shader.uniforms.uEnemy = uniforms.uEnemy;
    shader.uniforms.uCaptureLinks = uniforms.uCaptureLinks;
    shader.uniforms.uCaptureLinkActive = uniforms.uCaptureLinkActive;

    shader.vertexShader =
      'varying vec3 vWorldPos;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        vWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`
      );

    shader.fragmentShader =
      `varying vec3 vWorldPos;
      uniform float uTime;
      uniform float uAllClear;
      uniform float uEarthAllClear;
      uniform float uEarthActive;
      uniform vec4 uFriendly[44];
      uniform vec4 uEnemy[44];
      uniform vec4 uCaptureLinks[4];
      uniform float uCaptureLinkActive[4];

      float sminPoly(float a, float b, float k) {
        float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
        return mix(b, a, h) - k * h * (1.0 - h);
      }

      float sdSegment2D(vec2 p, vec2 a, vec2 b) {
        vec2 pa = p - a, ba = b - a;
        float h = clamp(dot(pa, ba) / max(0.0001, dot(ba, ba)), 0.0, 1.0);
        return length(pa - ba * h);
      }

      void computeFrontlineRange(vec2 p, int startIdx, int endIdx, int useCaptures, out float diff, out float hasEnemy) {
        float fDist = 999.0;
        float eDist = 999.0;
        hasEnemy = 0.0;
        for (int i = 0; i < 44; i++) {
          if (i < startIdx || i >= endIdx) continue;
          if (uFriendly[i].w > 0.5) {
            fDist = sminPoly(fDist, length(p - uFriendly[i].xy) - uFriendly[i].z, 8.5);
          }
          if (uEnemy[i].w > 0.5) {
            hasEnemy = 1.0;
            eDist = sminPoly(eDist, length(p - uEnemy[i].xy) - uEnemy[i].z, 8.5);
          }
        }
        if (useCaptures > 0) {
          for (int j = 0; j < 4; j++) {
            if (uCaptureLinkActive[j] > 0.5) {
              hasEnemy = 1.0;
              float segDist = sdSegment2D(p, uCaptureLinks[j].xy, uCaptureLinks[j].zw) - 9.5;
              eDist = sminPoly(eDist, segDist, 7.5);
              fDist = max(fDist, -(segDist - 3.0));
            }
          }
        }
        float wobble = sin(p.x * 0.075 + p.y * 0.04) * 2.1 + cos(p.y * 0.085 - p.x * 0.05) * 1.6;
        diff = (fDist - eDist) + wobble;
      }
      \n` +
      shader.fragmentShader
        .replace(
          '#include <color_fragment>',
          `#include <color_fragment>
          float pDiff;
          float pHasEnemy;
          computeFrontlineRange(vWorldPos.xz, 0, 18, 1, pDiff, pHasEnemy);
          float pelagosMask = 1.0 - smoothstep(108.0, 128.0, vWorldPos.x);
          float pOnLand = smoothstep(0.05, 0.55, vWorldPos.y) * pelagosMask;
          float pEnemyZone = pHasEnemy * (1.0 - uAllClear) * smoothstep(-1.5, 1.5, pDiff) * pOnLand;
          float pFriendlyZone = (1.0 - pEnemyZone) * pOnLand;

          float earthMask = smoothstep(132.0, 152.0, vWorldPos.x) * uEarthActive;
          float tDiff;
          float tHasEnemy;
          computeFrontlineRange(vWorldPos.xz, 18, 44, 0, tDiff, tHasEnemy);
          float tOnLand = smoothstep(0.05, 0.55, vWorldPos.y) * earthMask;
          float tEnemyZone = tHasEnemy * (1.0 - uEarthAllClear) * smoothstep(-1.5, 1.5, tDiff) * tOnLand;
          float tFriendlyZone = (1.0 - tEnemyZone) * tOnLand;

          float enemyZone = clamp(pEnemyZone + tEnemyZone, 0.0, 1.0);
          float friendlyZone = clamp(pFriendlyZone + tFriendlyZone, 0.0, 1.0);
          float contour = smoothstep(0.84, 0.98, abs(sin(vWorldPos.y * 4.2))) * 0.14;
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.16, 0.36, 0.44), friendlyZone * 0.2);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.54, 0.11, 0.20) + vec3(contour * 0.22, 0.0, contour * 0.08), enemyZone * 0.52);
          `
        )
        .replace(
          '#include <emissivemap_fragment>',
          `#include <emissivemap_fragment>
          float epDiff;
          float epHasEnemy;
          computeFrontlineRange(vWorldPos.xz, 0, 18, 1, epDiff, epHasEnemy);
          float ePelagosMask = 1.0 - smoothstep(108.0, 128.0, vWorldPos.x);
          float epOnLand = smoothstep(0.05, 0.55, vWorldPos.y) * ePelagosMask;
          float pActiveFront = epHasEnemy * (1.0 - uAllClear) * epOnLand;

          float etDiff;
          float etHasEnemy;
          computeFrontlineRange(vWorldPos.xz, 18, 44, 0, etDiff, etHasEnemy);
          float eEarthMask = smoothstep(132.0, 152.0, vWorldPos.x) * uEarthActive;
          float etOnLand = smoothstep(0.05, 0.55, vWorldPos.y) * eEarthMask;
          float tActiveFront = etHasEnemy * (1.0 - uEarthAllClear) * etOnLand;

          float seamDiff = vWorldPos.x < 130.0 ? epDiff : etDiff;
          float activeFront = clamp(pActiveFront + tActiveFront, 0.0, 1.0);
          float seamCore = smoothstep(2.1, 0.0, abs(seamDiff)) * activeFront;
          float seamHalo = smoothstep(5.4, 0.0, abs(seamDiff)) * activeFront;
          float pulse = 0.85 + 0.25 * sin(uTime * 3.0 + vWorldPos.x * 0.12 - vWorldPos.z * 0.12);
          float coastRim = smoothstep(0.02, 0.35, vWorldPos.y) * smoothstep(1.15, 0.35, vWorldPos.y);
          float isEnemyCoastP = smoothstep(-0.8, 0.8, epDiff) * epHasEnemy * (1.0 - uAllClear) * ePelagosMask;
          float isEnemyCoastE = smoothstep(-0.8, 0.8, etDiff) * etHasEnemy * (1.0 - uEarthAllClear) * eEarthMask;
          float isEnemyCoast = clamp(isEnemyCoastP + isEnemyCoastE, 0.0, 1.0);
          vec3 baseCoastTint = vWorldPos.x < 130.0 ? vec3(0.16, 0.56, 0.74) : vec3(0.86, 0.56, 0.20);
          vec3 coastColor = mix(baseCoastTint, vec3(0.90, 0.18, 0.32), isEnemyCoast);
          totalEmissiveRadiance += coastColor * coastRim * 0.26;
          totalEmissiveRadiance += vec3(0.98, 0.32, 0.40) * seamHalo * 0.42;
          totalEmissiveRadiance += vec3(1.0, 0.94, 0.80) * seamCore * pulse * 1.15;
          `
        );
  };

  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  mesh.castShadow = true;

  const updateTerritory = (
    liberatedIds: string[],
    clearedOutposts: string[],
    reclaimedList: string[],
    elapsed: number,
    settlementLevels: Record<string, number> = {},
    extraClearedIds: string[] = [],
    capturedIds: string[] = [],
    capturedLinks: Array<{ townId: string; campId: string }> = [],
    suppressedCampIds: string[] = []
  ) => {
    uniforms.uTime.value = elapsed;
    const allReclaimed = reclaimedList.includes('water');
    const prologueDone = allReclaimed || liberatedIds.includes('valenport_prologue');
    const coveCleared = allReclaimed || liberatedIds.includes('smugglers_cove');
    const linkedCampIds = new Set(capturedLinks.map((l) => l.campId));

    let freeCount = 0;
    for (let i = 0; i < PELAGOS_TERRITORY_NODES.length; i++) {
      const node = PELAGOS_TERRITORY_NODES[i];
      const isMegacamp = node.id.startsWith('megacamp_');
      if (
        !isMegacamp &&
        !capturedIds.includes(node.id) &&
        !linkedCampIds.has(node.id) &&
        (allReclaimed || liberatedIds.includes(node.id) || clearedOutposts.includes(node.id))
      ) {
        freeCount++;
      }
    }

    const totalCleared =
      freeCount + (prologueDone ? 1 : 0) + (coveCleared ? 1 : 0) + extraClearedIds.length;
    const enemyShrink = Math.min(7.5, totalCleared * 0.45);
    const friendlyBoost = Math.min(5.5, totalCleared * 0.35);

    let enemyCount = 0;
    for (let i = 0; i < PELAGOS_TERRITORY_NODES.length; i++) {
      const node = PELAGOS_TERRITORY_NODES[i];
      const isMegacamp = node.id.startsWith('megacamp_');
      const isSuppressed = suppressedCampIds.includes(node.id);
      const isCaptured = capturedIds.includes(node.id);
      const isLinkingCamp = linkedCampIds.has(node.id);
      const isMegaCleared =
        isMegacamp &&
        allReclaimed &&
        (clearedOutposts.includes(node.id) || liberatedIds.includes(node.id));
      const isFree =
        (!isMegacamp || isMegaCleared) &&
        !isCaptured &&
        !isLinkingCamp &&
        (isMegacamp
          ? isMegaCleared
          : allReclaimed ||
            liberatedIds.includes(node.id) ||
            clearedOutposts.includes(node.id));
      if (isFree) {
        const hubLv = Math.max(1, Math.min(5, settlementLevels[node.id] ?? 1));
        uniforms.uFriendly.value[i + 1].set(
          node.x,
          node.z,
          node.r + 4.5 + (hubLv - 1) * 1.6 + friendlyBoost,
          1
        );
        uniforms.uEnemy.value[i].set(0, 0, 0, 0);
      } else {
        uniforms.uFriendly.value[i + 1].set(0, 0, 0, 0);
        const r = isMegacamp
          ? isSuppressed
            ? Math.max(8.5, node.r * 0.48)
            : node.r
          : isCaptured || isLinkingCamp
          ? Math.max(15.5, node.r)
          : Math.max(8.0, node.r - enemyShrink);
        uniforms.uEnemy.value[i].set(node.x, node.z, r, 1);
        enemyCount++;
      }
    }

    for (let j = 0; j < 4; j++) {
      const link = capturedLinks[j];
      const townNode = link ? PELAGOS_TERRITORY_NODES.find((n) => n.id === link.townId) : null;
      const campNode = link ? PELAGOS_TERRITORY_NODES.find((n) => n.id === link.campId) : null;
      if (townNode && campNode) {
        uniforms.uCaptureLinks.value[j].set(townNode.x, townNode.z, campNode.x, campNode.z);
        uniforms.uCaptureLinkActive.value[j] = 1;
        enemyCount++;
      } else {
        uniforms.uCaptureLinks.value[j].set(0, 0, 0, 0);
        uniforms.uCaptureLinkActive.value[j] = 0;
      }
    }

    // Valenport Standing Capital Sanctuary expands noticeably on Prologue defense, upgrades, and any cleared location
    const valenportCaptured = capturedIds.includes('valenport');
    const valenportLv = Math.max(1, Math.min(5, settlementLevels['valenport'] ?? 1));
    const valenportRadius = valenportCaptured
      ? 10.0
      : 20.5 +
        (prologueDone ? 5.0 : 0) +
        (valenportLv - 1) * 1.8 +
        Math.min(9.5, totalCleared * 0.55);
    uniforms.uFriendly.value[0].set(-58, 48, valenportRadius, 1);

    if (coveCleared) {
      uniforms.uEnemy.value[17].set(0, 0, 0, 0);
    } else {
      uniforms.uEnemy.value[17].set(-124, 62, Math.max(7.5, 13.5 - enemyShrink * 0.6), 1);
      enemyCount++;
    }
    uniforms.uAllClear.value = enemyCount === 0 ? 1 : 0;

    // --- Continent 2: Terravora (Earth) Dynamic Enemy Borders & Frontline (indices 18..35) ---
    const earthUnlocked = allReclaimed;
    const earthReclaimed = reclaimedList.includes('earth');
    uniforms.uEarthActive.value = earthUnlocked ? 1 : 0;

    let earthClearedCount = 0;
    TERRAVO_TERRITORY_NODES.forEach((node) => {
      if (
        earthReclaimed ||
        liberatedIds.includes(node.id) ||
        clearedOutposts.includes(node.id)
      ) {
        earthClearedCount++;
      }
    });

    // Western Amberfin Strait Landing foothold (slot 18) expands as Terravora nodes liberate
    uniforms.uFriendly.value[18].set(
      154,
      102,
      earthUnlocked ? 13.5 + earthClearedCount * 1.15 : 0,
      earthUnlocked ? 1 : 0
    );
    uniforms.uEnemy.value[18].set(0, 0, 0, 0);

    let earthEnemyCount = 0;
    const earthShrink = Math.min(7.0, earthClearedCount * 0.5);
    const earthBoost = Math.min(6.0, earthClearedCount * 0.4);
    for (let i = 0; i < TERRAVO_TERRITORY_NODES.length; i++) {
      const slot = 19 + i;
      if (slot >= 44) break;
      const node = TERRAVO_TERRITORY_NODES[i];
      const isFree =
        earthReclaimed ||
        liberatedIds.includes(node.id) ||
        clearedOutposts.includes(node.id);
      if (!earthUnlocked) {
        uniforms.uFriendly.value[slot].set(0, 0, 0, 0);
        uniforms.uEnemy.value[slot].set(0, 0, 0, 0);
      } else if (isFree) {
        const hubLv = Math.max(1, Math.min(5, settlementLevels[node.id] ?? 1));
        uniforms.uFriendly.value[slot].set(
          node.x,
          node.z,
          node.r + 3.5 + (hubLv - 1) * 1.4 + earthBoost,
          1
        );
        uniforms.uEnemy.value[slot].set(0, 0, 0, 0);
      } else {
        uniforms.uFriendly.value[slot].set(0, 0, 0, 0);
        uniforms.uEnemy.value[slot].set(node.x, node.z, Math.max(9.0, node.r - earthShrink), 1);
        earthEnemyCount++;
      }
    }
    for (let k = 19 + TERRAVO_TERRITORY_NODES.length; k < 44; k++) {
      uniforms.uFriendly.value[k].set(0, 0, 0, 0);
      uniforms.uEnemy.value[k].set(0, 0, 0, 0);
    }
    uniforms.uEarthAllClear.value = earthReclaimed || (earthUnlocked && earthEnemyCount === 0) ? 1 : 0;
  };

  updateTerritory([], [], reclaimedIds, 0, {}, [], [], [], []);

  return { mesh, updateTerritory };
}

export interface StoryAdvanceHandle {
  group: THREE.Group;
  setRoute: (
    waypoints: Array<[number, number]>,
    isPrologue: boolean,
    isComplete: boolean,
    accentHex?: number
  ) => void;
  update: (elapsed: number) => void;
  dispose: () => void;
}

export function buildStoryAdvanceLine(chaosUnlocked: boolean): StoryAdvanceHandle {
  const group = new THREE.Group();

  const uniforms = {
    uTime: { value: 0 },
    uLength: { value: 16.0 },
    uColorBase: { value: new THREE.Color(0x38bdf8) },
    uColorCore: { value: new THREE.Color(0xfef9c3) },
  };

  const ribbonMat = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform float uLength;
      uniform vec3 uColorBase;
      uniform vec3 uColorCore;
      varying vec2 vUv;

      void main() {
        float edge = sin(vUv.y * 3.14159265);
        edge = pow(max(0.0, edge), 0.72);

        float chevCoord = vUv.x * uLength - uTime * 1.85 - abs(vUv.y - 0.5) * 1.35;
        float chev = fract(chevCoord);
        float dash = smoothstep(0.12, 0.42, chev) * smoothstep(0.95, 0.62, chev);

        float head = fract(uTime * 0.44);
        float dHead = abs(vUv.x - head);
        float comet = smoothstep(0.13, 0.0, dHead);

        float tipGlow = smoothstep(0.84, 1.0, vUv.x) * (0.5 + 0.3 * sin(uTime * 4.0));
        float intensity = (0.24 + 0.68 * dash + 0.95 * comet + tipGlow) * edge;

        vec3 col = mix(uColorBase, uColorCore, clamp(0.32 + 0.45 * dash + 0.75 * comet, 0.0, 1.0));
        gl_FragColor = vec4(col, clamp(intensity, 0.0, 0.96));
      }
    `,
  });

  const ribbonGeo = new THREE.BufferGeometry();
  const ribbonMesh = new THREE.Mesh(ribbonGeo, ribbonMat);
  ribbonMesh.renderOrder = 4;
  group.add(ribbonMesh);

  // Target spearhead beacon at the end of the moving story line
  const targetMarker = new THREE.Group();
  const diamondMat = new THREE.MeshBasicMaterial({
    color: 0xfef08a,
    transparent: true,
    opacity: 0.95,
  });
  const diamond = new THREE.Mesh(new THREE.OctahedronGeometry(0.95, 0), diamondMat);
  diamond.position.y = 4.2;

  const ringMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.8,
    depthWrite: false,
  });
  const targetRing = new THREE.Mesh(new THREE.RingGeometry(2.5, 3.15, 4), ringMat);
  targetRing.rotation.x = -Math.PI / 2;
  targetRing.rotation.z = Math.PI / 4;
  targetRing.position.y = 0.65;

  targetMarker.add(diamond, targetRing);
  group.add(targetMarker);

  const setRoute = (
    waypoints: Array<[number, number]>,
    isPrologue: boolean,
    isComplete: boolean,
    accentHex = 0x38bdf8
  ) => {
    if (waypoints.length < 2) {
      group.visible = false;
      return;
    }
    group.visible = true;

    if (isPrologue) {
      uniforms.uColorBase.value.setHex(0xf43f5e);
      uniforms.uColorCore.value.setHex(0xfef08a);
      diamondMat.color.setHex(0xfef08a);
      ringMat.color.setHex(0xf43f5e);
    } else if (isComplete) {
      uniforms.uColorBase.value.setHex(0x34d399);
      uniforms.uColorCore.value.setHex(0xfef9c3);
      diamondMat.color.setHex(0x34d399);
      ringMat.color.setHex(0x34d399);
    } else {
      uniforms.uColorBase.value.setHex(accentHex);
      uniforms.uColorCore.value.setHex(0xfef9c3);
      diamondMat.color.setHex(0xfef08a);
      ringMat.color.setHex(accentHex);
    }

    const ctrlPts = waypoints.map(([wx, wz]) => {
      const ty = getTerrainHeight(wx, wz, chaosUnlocked);
      return new THREE.Vector3(wx, Math.max(0.5, ty) + 0.9, wz);
    });

    const curve = new THREE.CatmullRomCurve3(ctrlPts, false, 'catmullrom', 0.45);
    const totalLen = Math.max(24, curve.getLength());
    uniforms.uLength.value = Math.max(8, totalLen * 0.16);
    const segments = Math.min(240, Math.max(96, Math.round(totalLen * 0.65)));
    const halfWidth = 1.05;
    const positions = new Float32Array((segments + 1) * 2 * 3);
    const uvs = new Float32Array((segments + 1) * 2 * 2);
    const indices: number[] = [];

    const pt = new THREE.Vector3();
    const tan = new THREE.Vector3();
    const side = new THREE.Vector3();
    const up = new THREE.Vector3(0, 1, 0);

    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      curve.getPointAt(t, pt);
      curve.getTangentAt(t, tan).normalize();
      side.crossVectors(tan, up).normalize();

      const ty = getTerrainHeight(pt.x, pt.z, chaosUnlocked);
      const yPos = Math.max(0.75, ty + 0.72, pt.y * 0.35 + (ty + 0.72) * 0.65);

      const leftIdx = i * 2;
      const rightIdx = i * 2 + 1;

      positions[leftIdx * 3] = pt.x - side.x * halfWidth;
      positions[leftIdx * 3 + 1] = yPos;
      positions[leftIdx * 3 + 2] = pt.z - side.z * halfWidth;

      positions[rightIdx * 3] = pt.x + side.x * halfWidth;
      positions[rightIdx * 3 + 1] = yPos;
      positions[rightIdx * 3 + 2] = pt.z + side.z * halfWidth;

      uvs[leftIdx * 2] = t;
      uvs[leftIdx * 2 + 1] = 0;
      uvs[rightIdx * 2] = t;
      uvs[rightIdx * 2 + 1] = 1;

      if (i < segments) {
        const a = leftIdx;
        const b = rightIdx;
        const c = leftIdx + 2;
        const d = rightIdx + 2;
        indices.push(a, b, c, b, d, c);
      }
    }

    ribbonGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    ribbonGeo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    ribbonGeo.setIndex(indices);
    ribbonGeo.computeBoundingSphere();

    const lastWp = waypoints[waypoints.length - 1];
    const endY = Math.max(0.5, getTerrainHeight(lastWp[0], lastWp[1], chaosUnlocked));
    targetMarker.position.set(lastWp[0], endY, lastWp[1]);
  };

  const update = (elapsed: number) => {
    uniforms.uTime.value = elapsed;
    diamond.rotation.y = elapsed * 2.2;
    diamond.position.y = 4.5 + Math.sin(elapsed * 3.2) * 0.45;
    const s = 1 + Math.sin(elapsed * 3.6) * 0.14;
    targetRing.scale.set(s, s, 1);
  };

  const dispose = () => {
    ribbonGeo.dispose();
    ribbonMat.dispose();
    diamond.geometry.dispose();
    diamondMat.dispose();
    targetRing.geometry.dispose();
    ringMat.dispose();
  };

  return { group, setRoute, update, dispose };
}

export function createRouteCurve(
  a: ContinentDef,
  b: ContinentDef,
  chaosUnlocked: boolean
): THREE.CatmullRomCurve3 {
  const startY =
    a.id === 'air'
      ? (a.settlements?.[0]?.elevationY ?? 24) + 0.5
      : Math.max(0.85, getTerrainHeight(a.position[0], a.position[1], chaosUnlocked) + 0.2);
  const endY =
    b.id === 'air'
      ? (b.settlements?.[0]?.elevationY ?? 24) + 0.5
      : Math.max(0.85, getTerrainHeight(b.position[0], b.position[1], chaosUnlocked) + 0.2);

  const mx1 = a.position[0] + (b.position[0] - a.position[0]) * 0.35;
  const mz1 = a.position[1] + (b.position[1] - a.position[1]) * 0.35;
  const mx2 = a.position[0] + (b.position[0] - a.position[0]) * 0.68;
  const mz2 = a.position[1] + (b.position[1] - a.position[1]) * 0.68;

  const midBoost = a.id === 'air' || b.id === 'air' ? 5.5 : 1.6;
  const y1 = Math.max(
    startY + (endY - startY) * 0.35,
    getTerrainHeight(mx1, mz1, chaosUnlocked) + midBoost
  );
  const y2 = Math.max(
    startY + (endY - startY) * 0.68,
    getTerrainHeight(mx2, mz2, chaosUnlocked) + midBoost
  );

  const pts = [
    new THREE.Vector3(a.position[0], startY, a.position[1]),
    new THREE.Vector3(mx1, y1, mz1),
    new THREE.Vector3(mx2, y2, mz2),
    new THREE.Vector3(b.position[0], endY, b.position[1]),
  ];
  return new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.5);
}

/**
 * Builds Pelagos's Grand East-West Caravan Highway linking Reef Trade City (NW) ->
 * Valenport (Capital) -> Reedford (Bridge) -> Lumenbrook -> Solstice Harbor (NE).
 */
export function buildRoadAndBridgeNetwork(chaosUnlocked: boolean): THREE.Group {
  const group = new THREE.Group();

  const roadMat = new THREE.MeshStandardMaterial({
    color: 0x9b907e,
    roughness: 0.88,
    metalness: 0.05,
    flatShading: true,
  });
  const bridgeStoneMat = new THREE.MeshStandardMaterial({
    color: 0xc8bfae,
    roughness: 0.72,
    metalness: 0.08,
    flatShading: true,
  });
  const parapetMat = new THREE.MeshStandardMaterial({
    color: 0xe6dfd3,
    roughness: 0.58,
    metalness: 0.06,
    flatShading: true,
  });
  const lanternMat = new THREE.MeshStandardMaterial({
    color: 0xfef08a,
    emissive: 0xfbbf24,
    emissiveIntensity: 0.95,
    roughness: 0.3,
  });

  const slabGeo = new THREE.BoxGeometry(1.18, 0.18, 1.38);
  const bridgePlankGeo = new THREE.BoxGeometry(1.75, 0.32, 1.55);
  const parapetGeo = new THREE.BoxGeometry(0.18, 0.36, 1.55);
  const archRibGeo = new THREE.TorusGeometry(0.85, 0.22, 5, 10, Math.PI);
  const pierGeo = new THREE.BoxGeometry(0.68, 3.0, 0.72);
  const postGeo = new THREE.BoxGeometry(0.2, 0.8, 0.2);
  const lanternGeo = new THREE.OctahedronGeometry(0.2, 0);

  const highways: Array<Array<[number, number]>> = [
    // Grand Southern Caravan Highway: Valenport -> Reedford -> Lumenbrook -> Solstice Harbor
    [
      [-58, 48],
      [-46, 32],
      [-34, 24],
      [-22, 20],
      [-14, 18],
      [-6, 16.5],
      [2, 13],
      [24, 6],
      [44, -6],
      [56, -18],
      [64, -26],
    ],
    // Western Trade Highway: Valenport -> Coral Shrine -> Reef Trade City
    [
      [-58, 48],
      [-70, 32],
      [-80, 14],
      [-92, -4],
      [-106, -16],
    ],
  ];

  highways.forEach((waypoints) => {
    const pts = waypoints.map(([wx, wz]) => {
      const ty = getTerrainHeight(wx, wz, chaosUnlocked);
      return new THREE.Vector3(wx, ty < 0.35 ? 1.15 : ty + 0.14, wz);
    });
    const curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.5);
    const len = curve.getLength();
    const count = Math.max(55, Math.floor(len * 0.82));

    for (let i = 7; i <= count - 7; i++) {
      const t = i / count;
      const pt = curve.getPointAt(t);
      const tangent = curve.getTangentAt(t);
      const yaw = Math.atan2(tangent.x, tangent.z);
      const groundY = getTerrainHeight(pt.x, pt.z, chaosUnlocked);

      if (groundY < 0.34) {
        const deckY = Math.max(1.18, pt.y + 0.2);
        const deck = new THREE.Mesh(bridgePlankGeo, bridgeStoneMat);
        deck.position.set(pt.x, deckY, pt.z);
        deck.rotation.y = yaw;
        deck.castShadow = true;
        deck.receiveShadow = true;

        const sideX = Math.cos(yaw) * 0.78;
        const sideZ = -Math.sin(yaw) * 0.78;
        const paraL = new THREE.Mesh(parapetGeo, parapetMat);
        paraL.position.set(pt.x + sideX, deckY + 0.28, pt.z + sideZ);
        paraL.rotation.y = yaw;
        const paraR = new THREE.Mesh(parapetGeo, parapetMat);
        paraR.position.set(pt.x - sideX, deckY + 0.28, pt.z - sideZ);
        paraR.rotation.y = yaw;
        group.add(deck, paraL, paraR);

        if (i % 2 === 0) {
          const arch = new THREE.Mesh(archRibGeo, bridgeStoneMat);
          arch.position.set(pt.x, deckY - 0.88, pt.z);
          arch.rotation.y = yaw + Math.PI / 2;
          group.add(arch);
        }

        if (i % 3 === 0) {
          const pier = new THREE.Mesh(pierGeo, bridgeStoneMat);
          pier.position.set(pt.x, deckY - 1.5, pt.z);
          pier.rotation.y = yaw;
          group.add(pier);

          const post = new THREE.Mesh(postGeo, parapetMat);
          post.position.set(pt.x + sideX, deckY + 0.52, pt.z + sideZ);
          const gem = new THREE.Mesh(lanternGeo, lanternMat);
          gem.position.set(pt.x + sideX, deckY + 0.98, pt.z + sideZ);
          group.add(post, gem);
        }
      } else {
        const slab = new THREE.Mesh(slabGeo, roadMat);
        const tiltX = Math.atan2(-tangent.y, Math.hypot(tangent.x, tangent.z));
        slab.position.set(pt.x, groundY + 0.09, pt.z);
        slab.rotation.set(tiltX * 0.6, yaw, 0);
        slab.receiveShadow = true;
        group.add(slab);
      }
    }
  });

  // Roadside Merchant Waystation Camps
  [
    [4, 13],
    [-74, 24],
    [45, -7],
  ].forEach(([campX, campZ]) => {
    const campY = getTerrainHeight(campX, campZ, chaosUnlocked);
    if (campY > 0.7) {
      const camp = new THREE.Group();
      camp.position.set(campX, campY, campZ);
      const stoneFloor = new THREE.Mesh(
        new THREE.CylinderGeometry(2.5, 2.9, 0.28, 7),
        bridgeStoneMat
      );
      stoneFloor.position.y = 0.1;
      const tent = new THREE.Mesh(
        new THREE.ConeGeometry(1.25, 1.55, 4),
        new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.8, flatShading: true })
      );
      tent.position.set(-0.8, 0.8, -0.5);
      tent.rotation.y = 0.4;
      const campfire = new THREE.Mesh(new THREE.OctahedronGeometry(0.3, 0), lanternMat);
      campfire.position.set(0.9, 0.42, 0.6);
      camp.add(stoneFloor, tent, campfire);
      group.add(camp);
    }
  });

  return group;
}

export function buildBiomeProps(chaosUnlocked: boolean): THREE.Group {
  const group = new THREE.Group();
  const pineTransforms: Array<{ pos: THREE.Vector3; scale: number; col: number }> = [];
  const cypressTransforms: Array<{ pos: THREE.Vector3; scale: number; col: number }> = [];
  const rockTransforms: Array<{ pos: THREE.Vector3; scale: number; rot: number; col: number }> = [];

  const protectedSites = [
    ...CONTINENTS.flatMap((c) =>
      (c.settlements ?? []).map((s) => ({
        x: s.position[0],
        z: s.position[1],
        r:
          s.id === 'ironroot_bastion'
            ? 22
            : s.tier === 'dungeon'
            ? 20
            : s.tier === 'lore'
            ? 14
            : s.tier === 'capital' || s.tier === 'city'
            ? 13
            : 7,
      }))
    ),
    // Pelagos Frozen Alpine Lakes & Freshwater Lakes stay clear of scattered trees/rocks
    { x: -4, z: -36, r: 10.5 },
    { x: -92, z: -36, r: 9.8 },
    { x: 34, z: -40, r: 9.2 },
    { x: -2, z: -2, r: 11.5 },
    { x: -58, z: 4, r: 10.5 },
    { x: 52, z: 16, r: 9.2 },
    // Reserved Terravora Dungeon 2 (Caldera) & Dungeon 3 (Sinkhole) basins stay completely uncluttered
    { x: 360, z: 40, r: 22 },
    { x: 368, z: 188, r: 22 },
  ];

  for (let i = 0; i < 4000; i++) {
    const rx = -165 + hash2D(i * 1.37, 4.1) * 615;
    const rz = -95 + hash2D(9.2, i * 2.13) * 335;
    const h = getTerrainHeight(rx, rz, chaosUnlocked);
    if (h < 0.72 || h > 9.6) continue;

    let blocked = false;
    for (let k = 0; k < protectedSites.length; k++) {
      const site = protectedSites[k];
      if (Math.hypot(rx - site.x, rz - site.z) < site.r) {
        blocked = true;
        break;
      }
    }
    if (blocked) continue;

    const kindHash = hash2D(i * 3.1, i * 0.7);
    if (rx >= 128) {
      // Terravora (Earth) vegetation & canyon rocks
      if (kindHash < 0.52) {
        const col = hash2D(i, 43) > 0.45 ? 0x4d7c4f : 0xb47b3c;
        cypressTransforms.push({
          pos: new THREE.Vector3(rx, h, rz),
          scale: 1.0 + hash2D(i, 5) * 0.9,
          col,
        });
      } else {
        rockTransforms.push({
          pos: new THREE.Vector3(rx, h, rz),
          scale: 0.85 + hash2D(i, 13) * 1.35,
          rot: hash2D(i, 19) * Math.PI * 2,
          col: hash2D(i, 37) > 0.4 ? 0xb47249 : 0x57534e,
        });
      }
      continue;
    }

    if (kindHash < 0.42 && rz > -8) {
      // Mediterranean / Italian Slender Cypresses along sunlit limestone southern/coastal hills
      const col = hash2D(i, 23) > 0.5 ? 0x3b7a57 : 0x4b8f64;
      cypressTransforms.push({
        pos: new THREE.Vector3(rx, h, rz),
        scale: 0.95 + hash2D(i, 5) * 0.85,
        col,
      });
    } else if (kindHash < 0.74) {
      // Snow-dusted northern pines & frosty spruces north of z < -8
      const col =
        rz < -18
          ? hash2D(i, 29) > 0.35
            ? 0xdbeafe
            : 0x7dd3fc
          : rz < -8
          ? hash2D(i, 31) > 0.45
            ? 0xbae6fd
            : 0x38756a
          : rx < -20
          ? 0x3b7d58
          : 0x4b8f60;
      pineTransforms.push({
        pos: new THREE.Vector3(rx, h, rz),
        scale: 0.95 + hash2D(i, 7) * 0.95,
        col,
      });
    } else {
      rockTransforms.push({
        pos: new THREE.Vector3(rx, h, rz),
        scale: 0.7 + hash2D(i, 13) * 1.1,
        rot: hash2D(i, 19) * Math.PI * 2,
        col: rz < -14 ? 0x93c5fd : rz < -8 ? 0x64748b : 0xc2b8a3,
      });
    }
  }

  const dummy = new THREE.Object3D();
  const cTmp = new THREE.Color();

  if (pineTransforms.length > 0) {
    const trunkGeo = new THREE.CylinderGeometry(0.15, 0.22, 0.95, 5);
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x4a3525, roughness: 0.9 });
    const trunkInst = new THREE.InstancedMesh(trunkGeo, trunkMat, pineTransforms.length);

    const canopyGeo = new THREE.ConeGeometry(0.85, 2.1, 6);
    const canopyMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.85,
      flatShading: true,
    });
    const canopyInst = new THREE.InstancedMesh(canopyGeo, canopyMat, pineTransforms.length);
    canopyInst.castShadow = true;

    pineTransforms.forEach((t, idx) => {
      dummy.position.set(t.pos.x, t.pos.y + 0.45 * t.scale, t.pos.z);
      dummy.scale.setScalar(t.scale);
      dummy.rotation.set(0, idx * 0.7, 0);
      dummy.updateMatrix();
      trunkInst.setMatrixAt(idx, dummy.matrix);

      dummy.position.set(t.pos.x, t.pos.y + 1.55 * t.scale, t.pos.z);
      dummy.updateMatrix();
      canopyInst.setMatrixAt(idx, dummy.matrix);
      cTmp.setHex(t.col);
      canopyInst.setColorAt(idx, cTmp);
    });

    trunkInst.computeBoundingSphere();
    canopyInst.computeBoundingSphere();
    group.add(trunkInst, canopyInst);
  }

  if (cypressTransforms.length > 0) {
    const cTrunkGeo = new THREE.CylinderGeometry(0.11, 0.16, 0.75, 5);
    const cTrunkMat = new THREE.MeshStandardMaterial({ color: 0x4b3628, roughness: 0.9 });
    const cTrunkInst = new THREE.InstancedMesh(cTrunkGeo, cTrunkMat, cypressTransforms.length);

    const cFoliageGeo = new THREE.ConeGeometry(0.42, 2.95, 7);
    const cFoliageMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.82,
      flatShading: true,
    });
    const cFoliageInst = new THREE.InstancedMesh(cFoliageGeo, cFoliageMat, cypressTransforms.length);
    cFoliageInst.castShadow = true;

    cypressTransforms.forEach((t, idx) => {
      dummy.position.set(t.pos.x, t.pos.y + 0.35 * t.scale, t.pos.z);
      dummy.scale.setScalar(t.scale);
      dummy.rotation.set(0, idx * 1.1, 0);
      dummy.updateMatrix();
      cTrunkInst.setMatrixAt(idx, dummy.matrix);

      dummy.position.set(t.pos.x, t.pos.y + 1.85 * t.scale, t.pos.z);
      dummy.updateMatrix();
      cFoliageInst.setMatrixAt(idx, dummy.matrix);
      cTmp.setHex(t.col);
      cFoliageInst.setColorAt(idx, cTmp);
    });

    cTrunkInst.computeBoundingSphere();
    cFoliageInst.computeBoundingSphere();
    group.add(cTrunkInst, cFoliageInst);
  }

  if (rockTransforms.length > 0) {
    const rockGeo = new THREE.DodecahedronGeometry(0.65, 0);
    const rockMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.9,
      flatShading: true,
    });
    const rockInst = new THREE.InstancedMesh(rockGeo, rockMat, rockTransforms.length);
    rockInst.castShadow = true;

    rockTransforms.forEach((r, idx) => {
      dummy.position.set(r.pos.x, r.pos.y + 0.2 * r.scale, r.pos.z);
      dummy.scale.set(r.scale * 1.25, r.scale * 0.78, r.scale);
      dummy.rotation.set(0.2, r.rot, 0.1);
      dummy.updateMatrix();
      rockInst.setMatrixAt(idx, dummy.matrix);
      cTmp.setHex(r.col);
      rockInst.setColorAt(idx, cTmp);
    });

    rockInst.computeBoundingSphere();
    group.add(rockInst);
  }

  return group;
}

export function buildContinentLandmark(
  def: ContinentDef,
  isReclaimed: boolean,
  chaosUnlocked: boolean
): BuiltLandmark {
  const groundY =
    def.id === 'air'
      ? def.settlements?.[0]?.elevationY ?? 24
      : getTerrainHeight(def.position[0], def.position[1], chaosUnlocked);
  const group = new THREE.Group();
  group.position.set(def.position[0], groundY, def.position[1]);

  let floatingParts: THREE.Object3D[] = [];
  let bobbingShips: Array<{ obj: THREE.Object3D; baseY: number; phase: number }> = [];
  let rotatingParts: Array<{ obj: THREE.Object3D; speed: number }> = [];
  let extraHitProxies: THREE.Mesh[] = [];
  let shrineBeacons: Record<string, THREE.Mesh> = {};
  let outpostBeacons: Record<string, THREE.Mesh> = {};
  let occupiedBorders: Record<string, THREE.Mesh[]> = {};
  let occupiedEffects: Record<string, THREE.Object3D[]> = {};
  let patrolAgents: PatrolAgent[] = [];
  let updateBattleEffects:
    | ((
        elapsed: number,
        prologueDone: boolean,
        allZonesFree: boolean,
        isNodeFree: (nodeId: string) => boolean,
        act1Complete?: boolean
      ) => void)
    | undefined;

  const stoneMat = new THREE.MeshStandardMaterial({
    color: def.secondaryColor,
    roughness: 0.85,
    metalness: 0.12,
    flatShading: true,
  });
  const darkMetalMat = new THREE.MeshStandardMaterial({
    color: 0x1c2231,
    roughness: 0.45,
    metalness: 0.75,
  });

  if (def.id === 'fire') {
    const res = buildFireDistrict(group, def, isReclaimed, chaosUnlocked);
    floatingParts = res.floatingParts;
    rotatingParts = res.rotatingParts ?? [];
  } else if (def.id === 'water') {
    const res = buildWaterDistrict(group, def, isReclaimed, chaosUnlocked);
    floatingParts = res.floatingParts;
    bobbingShips = res.bobbingShips ?? [];
    rotatingParts = res.rotatingParts ?? [];
    extraHitProxies = res.extraHitProxies ?? [];
    shrineBeacons = res.shrineBeacons ?? {};
    outpostBeacons = res.outpostBeacons ?? {};
    occupiedBorders = res.occupiedBorders ?? {};
    occupiedEffects = res.occupiedEffects ?? {};
    patrolAgents = res.patrolAgents ?? [];
    updateBattleEffects = res.updateBattleEffects;
  } else if (def.id === 'earth') {
    const res = buildEarthDistrict(group, def, isReclaimed, chaosUnlocked);
    floatingParts = res.floatingParts;
    rotatingParts = res.rotatingParts ?? [];
    extraHitProxies = res.extraHitProxies ?? [];
    shrineBeacons = res.shrineBeacons ?? {};
    outpostBeacons = res.outpostBeacons ?? {};
    occupiedBorders = res.occupiedBorders ?? {};
    occupiedEffects = res.occupiedEffects ?? {};
    patrolAgents = res.patrolAgents ?? [];
  } else if (def.id === 'air') {
    const res = buildAirDistrict(group, def, isReclaimed);
    floatingParts = res.floatingParts;
    bobbingShips = res.bobbingShips ?? [];
    rotatingParts = res.rotatingParts ?? [];
    extraHitProxies = res.extraHitProxies ?? [];
    shrineBeacons = res.shrineBeacons ?? {};
    outpostBeacons = res.outpostBeacons ?? {};
    occupiedBorders = res.occupiedBorders ?? {};
    occupiedEffects = res.occupiedEffects ?? {};
    patrolAgents = res.patrolAgents ?? [];
  }

  const beaconHeight =
    def.id === 'fire' ? 6.2 : def.id === 'air' ? 12.2 : def.id === 'earth' ? 11.4 : 10.6;
  const basePedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.62, 0.68, 6), darkMetalMat);
  basePedestal.position.set(0, 0.45, 0);
  const spireTip = new THREE.Mesh(new THREE.ConeGeometry(0.32, 1.45, 4), stoneMat);
  spireTip.position.set(0, 1.5, 0);
  if (def.id !== 'water' && def.id !== 'earth' && def.id !== 'air') {
    group.add(basePedestal, spireTip);
  }

  const beaconMesh = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.56, 0),
    new THREE.MeshStandardMaterial({
      color: isReclaimed ? 0xb9d86a : def.glowColor,
      emissive: isReclaimed ? 0xb9d86a : def.glowColor,
      emissiveIntensity: isReclaimed ? 1.45 : 0.9,
      roughness: 0.2,
      metalness: 0.5,
    })
  );
  beaconMesh.position.set(0, beaconHeight, 0);
  group.add(beaconMesh);
  floatingParts.push(beaconMesh);

  const hitProxy = new THREE.Mesh(
    new THREE.CylinderGeometry(12.5, 12.5, 11, 10),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  hitProxy.position.y = 3.2;
  hitProxy.layers.set(1);
  hitProxy.userData.continentId = def.id;
  group.add(hitProxy);

  return {
    def,
    group,
    beaconMesh,
    floatingParts,
    bobbingShips,
    rotatingParts,
    shrineBeacons,
    outpostBeacons,
    occupiedBorders,
    occupiedEffects,
    patrolAgents,
    updateBattleEffects,
    hitProxy,
    extraHitProxies,
    groundY,
  };
}

const EMPTY_WORLD_EQUIPPED: Record<EquipSlot, GearItem | null> = {
  weapon: null,
  offhand: null,
  helm: null,
  armor: null,
  boots: null,
};

export function buildHeroPawn(
  heroClass: HeroClassId,
  outfitId = 'blossom_noble',
  equipped: Record<EquipSlot, GearItem | null> = EMPTY_WORLD_EQUIPPED,
  maxAnisotropy = 4
): THREE.Group {
  const pawn = new THREE.Group();
  pawn.scale.setScalar(1.38);

  const rig = buildEquippedHero3D(
    {
      heroClass,
      outfitId,
      equipped,
    },
    maxAnisotropy
  );
  pawn.add(rig.root);

  // Cute sculpted Spirit Familiar companion floating beside hero
  const petGroup = new THREE.Group();
  petGroup.position.set(-0.76, 0.72, 0.18);
  const petMat = new THREE.MeshStandardMaterial({
    color: 0xa78bfa,
    emissive: 0x7c3aed,
    emissiveIntensity: 0.42,
    roughness: 0.35,
  });
  const petBody = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10), petMat);
  const petEarL = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.14, 5), petMat);
  petEarL.position.set(-0.1, 0.18, 0);
  petEarL.rotation.z = 0.25;
  const petEarR = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.14, 5), petMat);
  petEarR.position.set(0.1, 0.18, 0);
  petEarR.rotation.z = -0.25;
  petGroup.add(petBody, petEarL, petEarR);
  pawn.add(petGroup);

  pawn.userData.heroTextures = rig.textures;
  return pawn;
}

export function disposeHeroPawn(pawn: THREE.Group): void {
  const textures = (pawn.userData.heroTextures as THREE.Texture[] | undefined) ?? [];
  disposeHeroObjectTree(pawn, textures);
}
