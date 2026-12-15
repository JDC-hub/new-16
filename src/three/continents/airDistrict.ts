import * as THREE from 'three';
import { ContinentDef, SettlementDef } from '../../types/game';
import { hash2D } from '../terrainMath';
import { DistrictBuildResult, PatrolAgent } from './fireDistrict';

function createSkyGalleon(
  hullMat: THREE.Material,
  sailMat: THREE.Material,
  trimMat: THREE.Material,
  glowMat: THREE.Material,
  scale = 1
): THREE.Group {
  const ship = new THREE.Group();
  ship.scale.setScalar(scale);

  const hull = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.55, 2.9), hullMat);
  hull.position.y = 0.28;
  hull.castShadow = true;

  const bow = new THREE.Mesh(new THREE.ConeGeometry(0.48, 1.15, 4), trimMat);
  bow.rotation.x = Math.PI / 2;
  bow.rotation.z = Math.PI / 4;
  bow.position.set(0, 0.3, 1.8);

  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 2.7, 5), trimMat);
  mast.position.set(0, 1.55, 0.1);

  const sail = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.4, 0.07), sailMat);
  sail.position.set(0, 1.75, 0.18);

  const keelCrystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), glowMat);
  keelCrystal.position.set(0, -0.25, 0);

  // Side outrigger wing-sails
  const wingL = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.08, 0.65), sailMat);
  wingL.position.set(-1.1, 0.45, -0.1);
  wingL.rotation.z = 0.18;
  const wingR = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.08, 0.65), sailMat);
  wingR.position.set(1.1, 0.45, -0.1);
  wingR.rotation.z = -0.18;

  ship.add(hull, bow, mast, sail, keelCrystal, wingL, wingR);
  return ship;
}

function createSkyPatrolDrake(bodyMat: THREE.Material, wingMat: THREE.Material): THREE.Group {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.ConeGeometry(0.32, 1.35, 5), bodyMat);
  body.rotation.x = Math.PI / 2;
  const wingL = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.08, 0.55), wingMat);
  wingL.position.set(-0.75, 0.1, 0);
  wingL.rotation.z = 0.2;
  const wingR = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.08, 0.55), wingMat);
  wingR.position.set(0.75, 0.1, 0);
  wingR.rotation.z = -0.2;
  g.add(body, wingL, wingR);
  return g;
}

/**
 * Builds Continent 3: Aetheris (Air — Shattered Floating Sky Archipelago)
 * Suspended high above the sea and northern Terravora rim at Y = 16..33.
 * Mostly disconnected floating islands with sculpted tapered rock undersides,
 * emerald-and-marble upper sky decks, swirling cloud collars, waterfalls pouring
 * into the sea below, rotating wind-turbine rings, and sky-ships.
 */
export function buildAirDistrict(
  group: THREE.Group,
  def: ContinentDef,
  isReclaimed: boolean
): DistrictBuildResult {
  const floatingParts: THREE.Object3D[] = [];
  const bobbingShips: Array<{ obj: THREE.Object3D; baseY: number; phase: number }> = [];
  const rotatingParts: Array<{ obj: THREE.Object3D; speed: number }> = [];
  const extraHitProxies: THREE.Mesh[] = [];
  const shrineBeacons: Record<string, THREE.Mesh> = {};
  const outpostBeacons: Record<string, THREE.Mesh> = {};
  const occupiedBorders: Record<string, THREE.Mesh[]> = {};
  const occupiedEffects: Record<string, THREE.Object3D[]> = {};
  const patrolAgents: PatrolAgent[] = [];

  const cx = def.position[0];
  const cz = def.position[1];
  const hubElevY = def.settlements?.[0]?.elevationY ?? 24;

  const marbleMat = new THREE.MeshStandardMaterial({
    color: 0xeaf2f8,
    roughness: 0.45,
    metalness: 0.08,
    flatShading: true,
  });
  const grassDeckMat = new THREE.MeshStandardMaterial({
    color: 0x5ca47a,
    roughness: 0.78,
    flatShading: true,
  });
  const cliffRootMat = new THREE.MeshStandardMaterial({
    color: 0x64748b,
    roughness: 0.88,
    flatShading: true,
  });
  const deepRootMat = new THREE.MeshStandardMaterial({
    color: 0x3b485b,
    roughness: 0.9,
    flatShading: true,
  });
  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xf0b84b,
    roughness: 0.3,
    metalness: 0.8,
  });
  const azureRoofMat = new THREE.MeshStandardMaterial({
    color: 0x0284c7,
    roughness: 0.42,
    metalness: 0.25,
    flatShading: true,
  });
  const violetRoofMat = new THREE.MeshStandardMaterial({
    color: 0x6d28d9,
    roughness: 0.45,
    metalness: 0.25,
    flatShading: true,
  });
  const aetherGlowMat = new THREE.MeshStandardMaterial({
    color: 0x7dd3fc,
    emissive: isReclaimed ? 0x34d399 : 0x38bdf8,
    emissiveIntensity: 1.45,
    roughness: 0.2,
  });
  const cloudMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    roughness: 0.95,
    transparent: true,
    opacity: 0.84,
    flatShading: true,
  });
  const waterfallMat = new THREE.MeshStandardMaterial({
    color: 0xbae6fd,
    emissive: 0x38bdf8,
    emissiveIntensity: 0.75,
    transparent: true,
    opacity: 0.68,
    roughness: 0.2,
  });
  const sailMat = new THREE.MeshStandardMaterial({
    color: 0xfef9c3,
    roughness: 0.55,
    side: THREE.DoubleSide,
  });
  const woodMat = new THREE.MeshStandardMaterial({
    color: 0x854d27,
    roughness: 0.75,
    flatShading: true,
  });

  const buildFloatingIslandBody = (
    radius: number,
    depth: number,
    seed: number,
    hasWaterfall: boolean,
    ringAccent = true
  ): THREE.Group => {
    const island = new THREE.Group();

    // Sculpted emerald meadow deck + marble cliff rim
    const grassTop = new THREE.Mesh(
      new THREE.CylinderGeometry(radius * 0.96, radius * 1.0, 1.35, 9),
      grassDeckMat
    );
    grassTop.position.y = -0.65;
    grassTop.castShadow = true;
    grassTop.receiveShadow = true;

    const rimRing = new THREE.Mesh(
      new THREE.CylinderGeometry(radius * 1.03, radius * 0.84, 1.85, 9),
      marbleMat
    );
    rimRing.position.y = -2.1;
    rimRing.castShadow = true;

    // Tapered jagged rock underside + secondary crystal root spikes
    const mainCone = new THREE.Mesh(
      new THREE.ConeGeometry(radius * 0.84, depth, 8),
      cliffRootMat
    );
    mainCone.rotation.x = Math.PI;
    mainCone.position.y = -3.0 - depth * 0.5;
    mainCone.castShadow = true;

    const subSpikes = 4;
    for (let k = 0; k < subSpikes; k++) {
      const ang = (k / subSpikes) * Math.PI * 2 + seed * 0.7;
      const dist = radius * (0.38 + hash2D(seed, k) * 0.22);
      const spLen = depth * (0.45 + hash2D(k, seed) * 0.32);
      const spike = new THREE.Mesh(
        new THREE.ConeGeometry(radius * 0.28, spLen, 5),
        deepRootMat
      );
      spike.rotation.x = Math.PI;
      spike.position.set(
        Math.cos(ang) * dist,
        -2.6 - spLen * 0.5,
        Math.sin(ang) * dist
      );
      island.add(spike);
    }

    // Glowing Aether crystal anchor embedded in the bottom root
    const coreShard = new THREE.Mesh(
      new THREE.OctahedronGeometry(Math.max(0.75, radius * 0.16), 0),
      aetherGlowMat
    );
    coreShard.position.y = -depth - 2.6;

    island.add(grassTop, rimRing, mainCone, coreShard);

    // Drifting cloud puffs around underside rim
    const cloudCount = radius > 8 ? 7 : 4;
    for (let c = 0; c < cloudCount; c++) {
      const a = (c / cloudCount) * Math.PI * 2 + seed;
      const rDist = radius * (0.78 + hash2D(c, seed * 2) * 0.32);
      const puff = new THREE.Mesh(
        new THREE.DodecahedronGeometry(radius * 0.22 + 0.5, 1),
        cloudMat
      );
      puff.scale.set(1.45, 0.52, 1.1);
      puff.position.set(
        Math.cos(a) * rDist,
        -2.2 - hash2D(seed, c + 9) * 2.2,
        Math.sin(a) * rDist
      );
      island.add(puff);
    }

    // Floating wind-updraft halo ring around disconnected islands
    if (ringAccent) {
      const windRing = new THREE.Mesh(
        new THREE.TorusGeometry(radius * 1.18, 0.14, 5, 28),
        aetherGlowMat
      );
      windRing.rotation.x = Math.PI / 2;
      windRing.position.y = -1.6;
      island.add(windRing);
    }

    // Cascading sky waterfall pouring off the island rim into the ocean below
    if (hasWaterfall) {
      const wfAng = seed * 1.3;
      const wfX = Math.cos(wfAng) * radius * 0.92;
      const wfZ = Math.sin(wfAng) * radius * 0.92;
      const fallHeight = 14 + radius * 0.5;
      const stream = new THREE.Mesh(
        new THREE.CylinderGeometry(0.45, 0.72, fallHeight, 6, 1, true),
        waterfallMat
      );
      stream.position.set(wfX, -fallHeight * 0.5 - 0.5, wfZ);
      const mist = new THREE.Mesh(new THREE.DodecahedronGeometry(1.5, 1), cloudMat);
      mist.scale.set(1.4, 0.55, 1.4);
      mist.position.set(wfX, -fallHeight - 0.6, wfZ);
      island.add(stream, mist);
    }

    return island;
  };

  const addIslandHitProxy = (s: SettlementDef, islandGroup: THREE.Group, radius: number, height: number) => {
    const proxy = new THREE.Mesh(
      new THREE.CylinderGeometry(radius, radius, height, 8),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    proxy.position.set(0, height * 0.25, 0);
    proxy.layers.set(1);
    proxy.userData = { continentId: def.id, settlementId: s.id };
    islandGroup.add(proxy);
    extraHitProxies.push(proxy);
  };

  const addIslandBorder = (s: SettlementDef, islandGroup: THREE.Group, radius: number) => {
    if (!s.occupiedByDarkness) return;
    const segs: THREE.Mesh[] = [];
    const segMat = new THREE.MeshStandardMaterial({
      color: 0xf43f5e,
      emissive: 0xf43f5e,
      emissiveIntensity: 1.0,
      transparent: true,
      opacity: 0.85,
      roughness: 0.3,
    });
    const steps = 14;
    for (let i = 0; i < steps; i++) {
      const a0 = (i / steps) * Math.PI * 2;
      const a1 = ((i + 0.7) / steps) * Math.PI * 2;
      const mid = (a0 + a1) * 0.5;
      const arcLen = Math.max(1.0, radius * (a1 - a0));
      const seg = new THREE.Mesh(new THREE.BoxGeometry(arcLen, 0.25, 0.36), segMat);
      seg.position.set(Math.cos(mid) * radius, 0.22, Math.sin(mid) * radius);
      seg.rotation.y = -mid + Math.PI / 2;
      islandGroup.add(seg);
      segs.push(seg);
    }
    occupiedBorders[s.id] = segs;
  };

  // --- 1. Build Each Floating Island (Only Cloudspire <-> Zephyr Haven has a shattered sky-bridge; all others are disconnected!) ---
  def.settlements?.forEach((s, idx) => {
    const dx = s.position[0] - cx;
    const dz = s.position[1] - cz;
    const dy = (s.elevationY ?? hubElevY) - hubElevY;

    if (s.id === 'fallen_aether_crown') {
      // Built as the grounded Fallen Crown impact island below Cloudspire; add clickable beacon + hitProxy only
      const fallenNode = new THREE.Group();
      fallenNode.position.set(dx, dy, dz);
      group.add(fallenNode);
      const relicOrb = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.9, 0),
        new THREE.MeshStandardMaterial({
          color: 0x64748b,
          emissive: 0x38bdf8,
          emissiveIntensity: 0.45,
          roughness: 0.5,
        })
      );
      relicOrb.position.y = 3.4;
      fallenNode.add(relicOrb);
      floatingParts.push(relicOrb);
      addIslandHitProxy(s, fallenNode, 11.5, 10);
      return;
    }

    const radius =
      s.tier === 'capital'
        ? 18.6
        : s.id === 'halcyon_crown'
        ? 13.8
        : s.id === 'zephyr_haven'
        ? 11.4
        : s.tier === 'city'
        ? 9.4
        : s.tier === 'dungeon'
        ? 8.8
        : s.tier === 'lore'
        ? 6.8
        : s.tier === 'outpost'
        ? 5.8
        : s.tier === 'shrine'
        ? 4.0
        : 5.4;
    const depth =
      s.tier === 'capital'
        ? 19.5
        : s.id === 'halcyon_crown'
        ? 15.0
        : s.id === 'zephyr_haven'
        ? 12.6
        : s.tier === 'city' || s.tier === 'dungeon'
        ? 11.0
        : s.tier === 'shrine'
        ? 6.2
        : 8.2;
    const hasWaterfall =
      s.tier === 'capital' || s.tier === 'city' || s.tier === 'dungeon' || idx % 3 === 1;

    const islandGroup = buildFloatingIslandBody(radius, depth, idx + 1.3, hasWaterfall, true);
    islandGroup.position.set(dx, dy, dz);
    group.add(islandGroup);
    bobbingShips.push({ obj: islandGroup, baseY: dy, phase: idx * 0.95 });

    if (s.tier === 'capital') {
      // Cloudspire Citadel: Grand Alabaster Spire + Dual Rotating Brass Wind-Rings + Sky-Cruisers
      const baseCourt = new THREE.Mesh(
        new THREE.CylinderGeometry(6.8, 7.6, 1.5, 8),
        marbleMat
      );
      baseCourt.position.y = 0.75;
      const keep = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 4.2, 5.8, 8), marbleMat);
      keep.position.y = 3.8;
      keep.castShadow = true;
      const spireRoof = new THREE.Mesh(new THREE.ConeGeometry(3.6, 4.4, 8), azureRoofMat);
      spireRoof.position.y = 8.9;
      islandGroup.add(baseCourt, keep, spireRoof);

      const windRingA = new THREE.Mesh(new THREE.TorusGeometry(5.6, 0.2, 6, 30), brassMat);
      windRingA.position.y = 6.2;
      windRingA.rotation.x = Math.PI / 3;
      const windRingB = new THREE.Mesh(new THREE.TorusGeometry(4.4, 0.16, 6, 26), aetherGlowMat);
      windRingB.position.y = 6.2;
      windRingB.rotation.z = Math.PI / 3.5;
      islandGroup.add(windRingA, windRingB);
      rotatingParts.push({ obj: windRingA, speed: 0.72 });
      rotatingParts.push({ obj: windRingB, speed: -0.95 });

      for (let t = 0; t < 4; t++) {
        const a = (t / 4) * Math.PI * 2 + Math.PI / 4;
        const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.8, 4.6, 6), marbleMat);
        pillar.position.set(Math.cos(a) * 7.6, 2.3, Math.sin(a) * 7.6);
        const cap = new THREE.Mesh(new THREE.ConeGeometry(0.85, 1.4, 6), azureRoofMat);
        cap.position.set(Math.cos(a) * 7.6, 5.3, Math.sin(a) * 7.6);
        islandGroup.add(pillar, cap);
      }

      // Docked Sky-Galleon beside Cloudspire
      const cruiser = createSkyGalleon(woodMat, sailMat, brassMat, aetherGlowMat, 1.25);
      cruiser.position.set(-19.8, 1.4, 4.2);
      cruiser.rotation.y = 0.45;
      islandGroup.add(cruiser);
      bobbingShips.push({ obj: cruiser, baseY: 1.4, phase: 1.7 });

      addIslandHitProxy(s, islandGroup, 16.5, 15);
      addIslandBorder(s, islandGroup, 16.8);
    } else if (s.tier === 'city') {
      // Sky-City Harbour / Observatory with winged sails & bronze astrolabe
      const keep = new THREE.Mesh(new THREE.BoxGeometry(3.8, 4.0, 3.8), marbleMat);
      keep.position.y = 2.0;
      keep.castShadow = true;
      const dome = new THREE.Mesh(new THREE.ConeGeometry(2.8, 2.5, 6), azureRoofMat);
      dome.position.y = 5.2;
      islandGroup.add(keep, dome);

      const gyro = new THREE.Mesh(new THREE.TorusGeometry(3.6, 0.14, 6, 24), brassMat);
      gyro.position.y = 4.6;
      gyro.rotation.x = Math.PI / 2.6;
      islandGroup.add(gyro);
      rotatingParts.push({ obj: gyro, speed: 0.85 });

      for (let h = 0; h < 4; h++) {
        const a = (h / 4) * Math.PI * 2 + idx * 0.5;
        const villa = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.7, 1.6), marbleMat);
        villa.position.set(Math.cos(a) * 4.8, 0.9, Math.sin(a) * 4.8);
        villa.rotation.y = -a;
        const vRoof = new THREE.Mesh(new THREE.ConeGeometry(1.3, 1.0, 4), azureRoofMat);
        vRoof.position.set(Math.cos(a) * 4.8, 2.25, Math.sin(a) * 4.8);
        vRoof.rotation.y = -a + Math.PI / 4;
        islandGroup.add(villa, vRoof);
      }

      const skiff = createSkyGalleon(woodMat, sailMat, brassMat, aetherGlowMat, 0.85);
      skiff.position.set(9.4, 0.8, 1.8);
      skiff.rotation.y = -0.6;
      islandGroup.add(skiff);
      bobbingShips.push({ obj: skiff, baseY: 0.8, phase: idx + 0.4 });

      addIslandHitProxy(s, islandGroup, 8.6, 10);
      addIslandBorder(s, islandGroup, 8.1);
    } else if (s.tier === 'dungeon') {
      // Tempest Eyrie: Jagged violet storm spires + tempest ring + lightning crystal
      for (let sp = 0; sp < 6; sp++) {
        const a = (sp / 6) * Math.PI * 2;
        const sh = 3.8 + (sp % 2) * 2.2;
        const crag = new THREE.Mesh(new THREE.ConeGeometry(1.15, sh, 5), violetRoofMat);
        crag.position.set(Math.cos(a) * 4.6, sh * 0.5, Math.sin(a) * 4.6);
        islandGroup.add(crag);
      }
      const stormCore = new THREE.Mesh(new THREE.OctahedronGeometry(1.8, 0), aetherGlowMat);
      stormCore.position.y = 5.4;
      islandGroup.add(stormCore);
      floatingParts.push(stormCore);

      const stormHalo = new THREE.Mesh(new THREE.TorusGeometry(4.1, 0.18, 6, 24), brassMat);
      stormHalo.position.y = 5.2;
      stormHalo.rotation.x = Math.PI / 3.2;
      islandGroup.add(stormHalo);
      rotatingParts.push({ obj: stormHalo, speed: -1.1 });

      addIslandHitProxy(s, islandGroup, 9.0, 11);
      addIslandBorder(s, islandGroup, 8.5);
    } else if (s.tier === 'lore') {
      // Gale Archive: Colonnade marble rotunda + floating turquoise crystal
      const base = new THREE.Mesh(new THREE.CylinderGeometry(4.4, 4.8, 0.7, 8), marbleMat);
      base.position.y = 0.35;
      islandGroup.add(base);
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2;
        const col = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 3.8, 6), marbleMat);
        col.position.set(Math.cos(a) * 3.4, 2.2, Math.sin(a) * 3.4);
        islandGroup.add(col);
      }
      const canopyRing = new THREE.Mesh(new THREE.TorusGeometry(3.4, 0.25, 6, 18), brassMat);
      canopyRing.rotation.x = Math.PI / 2;
      canopyRing.position.y = 4.2;
      const relic = new THREE.Mesh(new THREE.OctahedronGeometry(0.95, 0), aetherGlowMat);
      relic.position.y = 2.6;
      islandGroup.add(canopyRing, relic);
      floatingParts.push(relic);

      addIslandHitProxy(s, islandGroup, 7.2, 9);
    } else if (s.tier === 'outpost') {
      const darkBase = new THREE.Mesh(new THREE.CylinderGeometry(3.8, 4.4, 1.0, 6), deepRootMat);
      darkBase.position.y = 0.5;
      const tower = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.9, 3.8, 6), cliffRootMat);
      tower.position.y = 2.4;
      const opBeacon = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.65, 0),
        new THREE.MeshStandardMaterial({
          color: 0xc026d3,
          emissive: 0x9333ea,
          emissiveIntensity: 1.4,
          roughness: 0.25,
        })
      );
      opBeacon.position.y = 5.4;
      islandGroup.add(darkBase, tower, opBeacon);
      outpostBeacons[s.id] = opBeacon;

      const drake = createSkyPatrolDrake(cliffRootMat, violetRoofMat);
      group.add(drake);
      patrolAgents.push({
        obj: drake,
        centerX: s.position[0],
        centerZ: s.position[1],
        radius: 7.2,
        phase: idx,
        speed: 0.85,
        nodeId: s.id,
        skyY: (s.elevationY ?? 21) + 2.4,
      });

      addIslandHitProxy(s, islandGroup, 6.4, 9);
      addIslandBorder(s, islandGroup, 5.9);
    } else if (s.tier === 'shrine') {
      const ring = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 2.7, 0.6, 6), marbleMat);
      ring.position.y = 0.3;
      const obelisk = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.65, 3.4, 4), cliffRootMat);
      obelisk.position.y = 2.0;
      const beacon = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.58, 0),
        new THREE.MeshStandardMaterial({
          color: 0x38bdf8,
          emissive: 0x38bdf8,
          emissiveIntensity: 1.2,
          roughness: 0.2,
        })
      );
      beacon.position.y = 4.6;
      islandGroup.add(ring, obelisk, beacon);
      shrineBeacons[s.id] = beacon;
      addIslandHitProxy(s, islandGroup, 4.4, 7.5);
    } else {
      // Disconnected Sky-Settlement Hamlet with small cottages & wind-sail vane
      for (let h = 0; h < 3; h++) {
        const a = (h / 3) * Math.PI * 2 + idx * 0.6;
        const cottage = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.35, 1.35), marbleMat);
        cottage.position.set(Math.cos(a) * 2.1, 0.7, Math.sin(a) * 2.1);
        cottage.rotation.y = -a;
        const cRoof = new THREE.Mesh(new THREE.ConeGeometry(1.15, 0.9, 4), azureRoofMat);
        cRoof.position.set(Math.cos(a) * 2.1, 1.8, Math.sin(a) * 2.1);
        cRoof.rotation.y = -a + Math.PI / 4;
        islandGroup.add(cottage, cRoof);
      }
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 3.0, 5), brassMat);
      mast.position.y = 1.5;
      const sail = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.85, 0.08), sailMat);
      sail.position.set(0.65, 2.35, 0);
      islandGroup.add(mast, sail);
      rotatingParts.push({ obj: mast, speed: 0.45 });

      addIslandHitProxy(s, islandGroup, 5.8, 7.5);
      addIslandBorder(s, islandGroup, 5.5);
    }
  });

  // --- 2. One Shattered Ancient Sky-Bridge ONLY between Zephyr Haven [242,-52,Y19] & Cloudspire [318,-74,Y24] ---
  // Leaves a visible gap + floating broken blocks so Aetheris reads unmistakably as mostly disconnected floating islands!
  const pA = new THREE.Vector3(242 - cx, 19 - hubElevY, -52 - cz);
  const pB = new THREE.Vector3(318 - cx, 24 - hubElevY, -74 - cz);
  for (let s = 2; s <= 11; s++) {
    // Deliberate wide open-air chasm around step 6–7 where the bridge collapsed!
    if (s === 6 || s === 7) continue;
    const t = s / 13;
    const bx = THREE.MathUtils.lerp(pA.x, pB.x, t);
    const by = THREE.MathUtils.lerp(pA.y, pB.y, t) + (s === 5 || s === 8 ? -0.45 : 0.15);
    const bz = THREE.MathUtils.lerp(pA.z, pB.z, t);
    const stepStone = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.7, 2.2), marbleMat);
    stepStone.position.set(bx, by, bz);
    stepStone.rotation.y = Math.atan2(pB.x - pA.x, pB.z - pA.z);
    stepStone.rotation.z = s === 5 ? -0.14 : s === 8 ? 0.16 : 0;
    group.add(stepStone);
  }

  // --- 3. Uninhabited Miniature Drifting Rock Islets & Ambient Sky-Cruiser Fleet ---
  for (let m = 0; m < 14; m++) {
    const mx = 195 + hash2D(m * 3.1, 8.7) * 260 - cx;
    const mz = -165 + hash2D(14.2, m * 2.7) * 185 - cz;
    const my = 15 + hash2D(m, 51) * 18 - hubElevY;
    const tooClose = def.settlements?.some(
      (s) => Math.hypot(mx + cx - s.position[0], mz + cz - s.position[1]) < 18
    );
    if (tooClose) continue;
    const mini = buildFloatingIslandBody(1.8 + hash2D(m, 9) * 1.6, 3.8 + hash2D(m, 12) * 2.5, m + 4, false, false);
    mini.position.set(mx, my, mz);
    group.add(mini);
    bobbingShips.push({ obj: mini, baseY: my, phase: m * 1.15 });
  }

  const roamingFleet = createSkyGalleon(woodMat, sailMat, brassMat, aetherGlowMat, 1.0);
  group.add(roamingFleet);
  patrolAgents.push({
    obj: roamingFleet,
    centerX: cx + 10,
    centerZ: cz - 14,
    radius: 36,
    phase: 0.5,
    speed: 0.22,
    skyY: 25.5,
  });

  // --- 4. The Fallen Crown: Big Crashed Sky-Island Grounded in the Ocean Beneath Cloudspire ---
  const fallenGroup = new THREE.Group();
  fallenGroup.position.set(0, -hubElevY, 0);
  group.add(fallenGroup);

  const deadStoneMat = new THREE.MeshStandardMaterial({
    color: 0x475569,
    roughness: 0.92,
    flatShading: true,
  });
  const crackedMarbleMat = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    roughness: 0.78,
    flatShading: true,
  });
  const foamRingMat = new THREE.MeshStandardMaterial({
    color: 0xe0f2fe,
    transparent: true,
    opacity: 0.42,
    roughness: 0.3,
  });

  // Foaming impact crater shelf in the ocean
  const foamRing = new THREE.Mesh(new THREE.RingGeometry(19.5, 24.5, 28), foamRingMat);
  foamRing.rotation.x = -Math.PI / 2;
  foamRing.position.y = 0.16;
  fallenGroup.add(foamRing);

  // Tilted massive crashed island hull that no longer rises
  const fallenHull = new THREE.Group();
  fallenHull.position.set(-4, 1.6, 5);
  fallenHull.rotation.z = 0.16;
  fallenHull.rotation.x = -0.09;
  fallenGroup.add(fallenHull);

  const hullMass = new THREE.Mesh(new THREE.CylinderGeometry(16.5, 19.8, 4.4, 9), deadStoneMat);
  hullMass.position.y = 0.4;
  hullMass.receiveShadow = true;
  hullMass.castShadow = true;
  const upperDeck = new THREE.Mesh(new THREE.CylinderGeometry(13.8, 15.6, 1.8, 9), crackedMarbleMat);
  upperDeck.position.y = 3.1;
  upperDeck.receiveShadow = true;
  fallenHull.add(hullMass, upperDeck);

  // Ruined tilted temple tower + snapped marble colonnades
  const brokenTower = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 3.6, 6.2, 8), crackedMarbleMat);
  brokenTower.position.set(2.2, 6.2, -1.8);
  brokenTower.rotation.z = -0.22;
  fallenHull.add(brokenTower);

  for (let p = 0; p < 7; p++) {
    const ang = (p / 7) * Math.PI * 2;
    const hCol = 2.6 + hash2D(p, 33) * 2.8;
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.55, hCol, 6), crackedMarbleMat);
    col.position.set(Math.cos(ang) * 9.5, 3.8 + hCol * 0.4, Math.sin(ang) * 9.5);
    col.rotation.z = (hash2D(p, 71) - 0.5) * 0.45;
    col.rotation.x = (hash2D(71, p) - 0.5) * 0.35;
    fallenHull.add(col);
  }

  // Darkened dead wind-core crystal embedded in the fallen slab
  const deadCore = new THREE.Mesh(
    new THREE.OctahedronGeometry(2.2, 0),
    new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.16,
      roughness: 0.65,
    })
  );
  deadCore.position.set(-3.5, 4.8, 2.2);
  fallenHull.add(deadCore);

  // Snapped heavy brass anchor chains dangling down from Cloudspire & resting on the crater below
  [
    [-8, 6],
    [7, -5],
    [1, 9],
  ].forEach(([ax, az]) => {
    const upperChain = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 10.5, 5), brassMat);
    upperChain.position.set(ax, hubElevY - 12.5, az);
    upperChain.rotation.z = 0.08;
    const lowerStub = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 3.8, 5), brassMat);
    lowerStub.position.set(ax * 0.85, 3.2, az * 0.85);
    lowerStub.rotation.z = 0.55;
    fallenGroup.add(upperChain, lowerStub);
  });

  return {
    floatingParts,
    bobbingShips,
    rotatingParts,
    extraHitProxies,
    shrineBeacons,
    outpostBeacons,
    occupiedBorders,
    occupiedEffects,
    patrolAgents,
  };
}
