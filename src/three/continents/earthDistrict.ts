import * as THREE from 'three';
import { ContinentDef, SettlementDef } from '../../types/game';
import { getTerrainHeight, hash2D } from '../terrainMath';
import { DistrictBuildResult, PatrolAgent } from './fireDistrict';

function createStoneBanner(
  poleMat: THREE.Material,
  flagMat: THREE.Material,
  gemMat: THREE.Material,
  scale = 1
): THREE.Group {
  const g = new THREE.Group();
  g.scale.setScalar(scale);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 2.7, 5), poleMat);
  pole.position.y = 1.35;
  const flag = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.72, 0.08), flagMat);
  flag.position.set(0.46, 2.2, 0);
  const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), gemMat);
  gem.position.y = 2.9;
  g.add(pole, flag, gem);
  return g;
}

function createEarthPatrolUnit(kind: 'brute' | 'construct'): THREE.Group {
  const unit = new THREE.Group();
  const rockMat = new THREE.MeshStandardMaterial({
    color: kind === 'construct' ? 0x44403c : 0x57534e,
    roughness: 0.85,
    flatShading: true,
  });
  const amberMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    emissive: 0xd97706,
    emissiveIntensity: 1.35,
    roughness: 0.25,
  });
  const body = new THREE.Mesh(new THREE.DodecahedronGeometry(0.62, 0), rockMat);
  body.position.y = 0.85;
  body.scale.set(1.15, 1.25, 0.9);
  body.castShadow = true;
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.45, 0.5), rockMat);
  head.position.y = 1.68;
  const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.26, 0), amberMat);
  core.position.set(0, 1.0, 0.46);
  unit.add(body, head, core);
  return unit;
}

/**
 * Builds Continent 2: Terravora (Earth — Canyon & Monolith Dominion)
 * Stepped sandstone-and-basalt citadels, Stonevein Gorge aqueducts, Deepcore Vault amber chasm,
 * Obsidian Roots Pillar Temple, quarry derricks, hexagonal basalt pillars & crimson/emerald borders.
 */
export function buildEarthDistrict(
  group: THREE.Group,
  def: ContinentDef,
  isReclaimed: boolean,
  chaosUnlocked: boolean
): DistrictBuildResult {
  const floatingParts: THREE.Object3D[] = [];
  const rotatingParts: Array<{ obj: THREE.Object3D; speed: number }> = [];
  const extraHitProxies: THREE.Mesh[] = [];
  const shrineBeacons: Record<string, THREE.Mesh> = {};
  const outpostBeacons: Record<string, THREE.Mesh> = {};
  const occupiedBorders: Record<string, THREE.Mesh[]> = {};
  const occupiedEffects: Record<string, THREE.Object3D[]> = {};
  const patrolAgents: PatrolAgent[] = [];

  const cx = def.position[0];
  const cz = def.position[1];
  const hubY = getTerrainHeight(cx, cz, chaosUnlocked);

  const sandstoneMat = new THREE.MeshStandardMaterial({
    color: 0xd6b07c,
    roughness: 0.84,
    flatShading: true,
  });
  const ochreWallMat = new THREE.MeshStandardMaterial({
    color: 0xb67a48,
    roughness: 0.82,
    flatShading: true,
  });
  const basaltMat = new THREE.MeshStandardMaterial({
    color: 0x3a3438,
    roughness: 0.88,
    metalness: 0.14,
    flatShading: true,
  });
  const jadeMat = new THREE.MeshStandardMaterial({
    color: 0x2f7d5b,
    roughness: 0.72,
    flatShading: true,
  });
  const jadeCrystalMat = new THREE.MeshStandardMaterial({
    color: 0x34d399,
    emissive: 0x059669,
    emissiveIntensity: 0.9,
    roughness: 0.25,
    metalness: 0.2,
    flatShading: true,
  });
  const bronzeMat = new THREE.MeshStandardMaterial({
    color: 0xb98236,
    roughness: 0.36,
    metalness: 0.74,
  });
  const amberGlowMat = new THREE.MeshStandardMaterial({
    color: 0xfcd34d,
    emissive: isReclaimed ? 0xf59e0b : 0xd97706,
    emissiveIntensity: 1.35,
    roughness: 0.25,
  });
  const emeraldGlowMat = new THREE.MeshStandardMaterial({
    color: 0x34d399,
    emissive: 0x10b981,
    emissiveIntensity: 1.3,
    roughness: 0.25,
  });
  const darkMetalMat = new THREE.MeshStandardMaterial({
    color: 0x1c1917,
    roughness: 0.5,
    metalness: 0.65,
  });
  const crimsonFlagMat = new THREE.MeshStandardMaterial({
    color: 0xbe123c,
    emissive: 0x881337,
    emissiveIntensity: 0.45,
    roughness: 0.55,
  });
  const emeraldFlagMat = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    emissive: 0x059669,
    emissiveIntensity: 0.45,
    roughness: 0.5,
  });

  const addProxy = (s: SettlementDef, radius: number, height: number) => {
    const sy = Math.max(0.35, getTerrainHeight(s.position[0], s.position[1], chaosUnlocked));
    const proxy = new THREE.Mesh(
      new THREE.CylinderGeometry(radius, radius, height, 8),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    proxy.position.set(s.position[0] - cx, sy - hubY + height * 0.4, s.position[1] - cz);
    proxy.layers.set(1);
    proxy.userData = { continentId: def.id, settlementId: s.id };
    group.add(proxy);
    extraHitProxies.push(proxy);
  };

  const addOccupiedBorder = (s: SettlementDef, radius: number) => {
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
    const steps = 16;
    for (let i = 0; i < steps; i++) {
      const a0 = (i / steps) * Math.PI * 2;
      const a1 = ((i + 0.72) / steps) * Math.PI * 2;
      const mid = (a0 + a1) * 0.5;
      const wx = s.position[0] + Math.cos(mid) * radius;
      const wz = s.position[1] + Math.sin(mid) * radius;
      const wy = Math.max(0.35, getTerrainHeight(wx, wz, chaosUnlocked));
      const arcLen = Math.max(1.2, radius * (a1 - a0));
      const seg = new THREE.Mesh(new THREE.BoxGeometry(arcLen, 0.28, 0.42), segMat);
      seg.position.set(wx - cx, wy - hubY + 0.25, wz - cz);
      seg.rotation.y = -mid + Math.PI / 2;
      group.add(seg);
      segs.push(seg);
    }
    occupiedBorders[s.id] = segs;
  };

  // --- 1. Monumental Canyon Aqueduct Viaduct across Stonevein Gorge (south of Iron Bastion's Outer Wall) ---
  const viaductPts = [
    new THREE.Vector3(168 - cx, 0, 110 - cz),
    new THREE.Vector3(212 - cx, 0, 106 - cz),
    new THREE.Vector3(250 - cx, 0, 96 - cz),
    new THREE.Vector3(294 - cx, 0, 88 - cz),
    new THREE.Vector3(336 - cx, 0, 86 - cz),
  ];
  viaductPts.forEach((p, idx) => {
    const wy = getTerrainHeight(p.x + cx, p.z + cz, chaosUnlocked);
    p.y = Math.max(2.6, wy) - hubY + 0.6;
    if (idx > 0 && idx < viaductPts.length - 1) {
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(2.1, 6.2, 2.1), basaltMat);
      pillar.position.set(p.x, p.y - 2.9, p.z);
      pillar.castShadow = true;
      group.add(pillar);
    }
  });
  const viaductCurve = new THREE.CatmullRomCurve3(viaductPts);
  const viaductSteps = 44;
  const vSlabGeo = new THREE.BoxGeometry(2.6, 0.55, 3.8);
  const vArchGeo = new THREE.TorusGeometry(1.4, 0.28, 5, 10, Math.PI);
  for (let i = 0; i <= viaductSteps; i++) {
    const t = i / viaductSteps;
    const pt = viaductCurve.getPointAt(t);
    const tan = viaductCurve.getTangentAt(t);
    const yaw = Math.atan2(tan.x, tan.z);
    const slab = new THREE.Mesh(vSlabGeo, sandstoneMat);
    slab.position.copy(pt);
    slab.rotation.y = yaw;
    slab.castShadow = true;
    slab.receiveShadow = true;
    group.add(slab);
    if (i % 3 === 1) {
      const arch = new THREE.Mesh(vArchGeo, ochreWallMat);
      arch.position.set(pt.x, pt.y - 1.25, pt.z);
      arch.rotation.y = yaw + Math.PI / 2;
      group.add(arch);
    }
  }

  // --- 2. Build Each Earth Settlement Landmark ---
  def.settlements?.forEach((s, idx) => {
    const sx = s.position[0] - cx;
    const sz = s.position[1] - cz;
    const groundH = Math.max(0.4, getTerrainHeight(s.position[0], s.position[1], chaosUnlocked));
    const sy = groundH - hubY;

    const nodeGroup = new THREE.Group();
    nodeGroup.position.set(sx, sy, sz);
    group.add(nodeGroup);

    if (s.tier === 'capital') {
      // Iron Bastion: Monumental Ba Sing Se-style Concentric Walled Earth Kingdom Metropolis
      const basePlinth = new THREE.Mesh(
        new THREE.CylinderGeometry(19.6, 21.0, 1.1, 24),
        basaltMat
      );
      basePlinth.position.y = 0.55;
      basePlinth.receiveShadow = true;
      nodeGroup.add(basePlinth);

      // Colossal Great Outer Wall (16 massive angled bastions + battlements + 4 Grand Gatehouses)
      const outerR = 18.6;
      const outerSegs = 16;
      for (let w = 0; w < outerSegs; w++) {
        const ang = (w / outerSegs) * Math.PI * 2;
        const nextAng = ((w + 1) / outerSegs) * Math.PI * 2;
        const midAng = (ang + nextAng) * 0.5;
        const segLen = 2 * outerR * Math.sin(Math.PI / outerSegs) + 0.55;
        const isGate = w % 4 === 0;

        if (isGate) {
          // Monumental Great Gatehouse spanning the wall segment
          const gateGroup = new THREE.Group();
          gateGroup.position.set(Math.cos(midAng) * outerR, 1.1, Math.sin(midAng) * outerR);
          gateGroup.rotation.y = -midAng + Math.PI / 2;
          const leftPylon = new THREE.Mesh(new THREE.BoxGeometry(2.1, 5.4, 2.7), basaltMat);
          leftPylon.position.set(-2.1, 2.7, 0);
          leftPylon.castShadow = true;
          const rightPylon = new THREE.Mesh(new THREE.BoxGeometry(2.1, 5.4, 2.7), basaltMat);
          rightPylon.position.set(2.1, 2.7, 0);
          rightPylon.castShadow = true;
          const lintel = new THREE.Mesh(new THREE.BoxGeometry(6.6, 1.85, 2.8), sandstoneMat);
          lintel.position.set(0, 4.9, 0);
          lintel.castShadow = true;
          const gateRoof = new THREE.Mesh(new THREE.ConeGeometry(3.2, 1.9, 4), jadeMat);
          gateRoof.position.set(0, 6.7, 0);
          gateRoof.rotation.y = Math.PI / 4;
          const crest = new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 0), amberGlowMat);
          crest.position.set(0, 5.0, 1.5);
          gateGroup.add(leftPylon, rightPylon, lintel, gateRoof, crest);
          nodeGroup.add(gateGroup);
        } else {
          const wallSeg = new THREE.Mesh(
            new THREE.BoxGeometry(segLen, 4.3, 2.15),
            w % 2 === 0 ? sandstoneMat : ochreWallMat
          );
          wallSeg.position.set(Math.cos(midAng) * outerR, 3.25, Math.sin(midAng) * outerR);
          wallSeg.rotation.y = -midAng + Math.PI / 2;
          wallSeg.castShadow = true;
          wallSeg.receiveShadow = true;
          const parapet = new THREE.Mesh(
            new THREE.BoxGeometry(segLen + 0.15, 0.5, 2.45),
            basaltMat
          );
          parapet.position.set(Math.cos(midAng) * outerR, 5.55, Math.sin(midAng) * outerR);
          parapet.rotation.y = -midAng + Math.PI / 2;
          nodeGroup.add(wallSeg, parapet);
        }

        // Heavy trapezoidal wall watchtower at each vertex
        if (w % 2 === 0) {
          const wt = new THREE.Mesh(new THREE.BoxGeometry(2.3, 6.1, 2.3), basaltMat);
          wt.position.set(Math.cos(ang) * outerR, 4.0, Math.sin(ang) * outerR);
          wt.rotation.y = -ang;
          wt.castShadow = true;
          const wtCap = new THREE.Mesh(new THREE.ConeGeometry(1.75, 1.35, 4), jadeMat);
          wtCap.position.set(Math.cos(ang) * outerR, 7.65, Math.sin(ang) * outerR);
          wtCap.rotation.y = -ang + Math.PI / 4;
          nodeGroup.add(wt, wtCap);
        }
      }

      // Outer Agrarian Ring (emerald terraced fields & outer ring villas)
      const agrarianRing = new THREE.Mesh(
        new THREE.RingGeometry(12.8, 17.3, 24),
        jadeMat
      );
      agrarianRing.rotation.x = -Math.PI / 2;
      agrarianRing.position.y = 1.15;
      agrarianRing.receiveShadow = true;
      nodeGroup.add(agrarianRing);

      for (let f = 0; f < 10; f++) {
        const fa = (f / 10) * Math.PI * 2 + 0.2;
        const fr = 15.0 + (f % 2) * 0.9;
        const villa = new THREE.Mesh(new THREE.BoxGeometry(1.85, 1.45, 1.6), ochreWallMat);
        villa.position.set(Math.cos(fa) * fr, 1.85, Math.sin(fa) * fr);
        villa.rotation.y = -fa;
        villa.castShadow = true;
        const vRoof = new THREE.Mesh(new THREE.ConeGeometry(1.35, 0.85, 4), bronzeMat);
        vRoof.position.set(Math.cos(fa) * fr, 2.95, Math.sin(fa) * fr);
        vRoof.rotation.y = -fa + Math.PI / 4;
        nodeGroup.add(villa, vRoof);
      }

      // Middle Wall (separating Agrarian Ring from Artisan & Upper Rings)
      const midR = 12.1;
      const midSegs = 12;
      for (let m = 0; m < midSegs; m++) {
        const ang = (m / midSegs) * Math.PI * 2;
        const nextAng = ((m + 1) / midSegs) * Math.PI * 2;
        const midAng = (ang + nextAng) * 0.5;
        const segLen = 2 * midR * Math.sin(Math.PI / midSegs) + 0.35;
        const mWall = new THREE.Mesh(
          new THREE.BoxGeometry(segLen, 3.2, 1.45),
          m % 3 === 0 ? basaltMat : sandstoneMat
        );
        mWall.position.set(Math.cos(midAng) * midR, 2.75, Math.sin(midAng) * midR);
        mWall.rotation.y = -midAng + Math.PI / 2;
        mWall.castShadow = true;
        nodeGroup.add(mWall);
      }

      // Artisan & Upper Courtyard Ring buildings
      for (let a = 0; a < 8; a++) {
        const aa = (a / 8) * Math.PI * 2 + 0.35;
        const ar = 9.2;
        const hall = new THREE.Mesh(new THREE.BoxGeometry(2.1, 2.3, 1.7), sandstoneMat);
        hall.position.set(Math.cos(aa) * ar, 2.35, Math.sin(aa) * ar);
        hall.rotation.y = -aa;
        hall.castShadow = true;
        const hRoof = new THREE.Mesh(new THREE.ConeGeometry(1.55, 1.0, 4), jadeMat);
        hRoof.position.set(Math.cos(aa) * ar, 3.95, Math.sin(aa) * ar);
        hRoof.rotation.y = -aa + Math.PI / 4;
        nodeGroup.add(hall, hRoof);
      }

      // Inner Citadel Wall & Stepped Royal Earth Palace
      for (let tierIdx = 0; tierIdx < 3; tierIdx++) {
        const w = 10.6 - tierIdx * 2.4;
        const h = 2.05;
        const step = new THREE.Mesh(
          new THREE.CylinderGeometry(w * 0.66, w * 0.76, h, 8),
          tierIdx === 0 ? basaltMat : tierIdx === 1 ? ochreWallMat : sandstoneMat
        );
        step.position.y = 1.1 + h * 0.5 + tierIdx * 1.9;
        step.castShadow = true;
        step.receiveShadow = true;
        nodeGroup.add(step);
      }
      const palaceRoof = new THREE.Mesh(new THREE.ConeGeometry(4.2, 2.8, 8), jadeMat);
      palaceRoof.position.y = 8.15;
      palaceRoof.castShadow = true;
      const dome = new THREE.Mesh(
        new THREE.SphereGeometry(2.1, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55),
        bronzeMat
      );
      dome.position.y = 8.95;
      dome.castShadow = true;
      nodeGroup.add(palaceRoof, dome);

      const coreCrystal = new THREE.Mesh(new THREE.OctahedronGeometry(1.05, 0), amberGlowMat);
      coreCrystal.position.y = 12.2;
      nodeGroup.add(coreCrystal);
      floatingParts.push(coreCrystal);

      const astrolabeRing = new THREE.Mesh(new THREE.TorusGeometry(4.5, 0.2, 6, 28), bronzeMat);
      astrolabeRing.position.y = 11.2;
      astrolabeRing.rotation.x = Math.PI / 3;
      nodeGroup.add(astrolabeRing);
      rotatingParts.push({ obj: astrolabeRing, speed: 0.65 });

      for (let c = 0; c < 4; c++) {
        const a = (c / 4) * Math.PI * 2 + Math.PI / 4;
        const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 1.05, 7.2, 6), sandstoneMat);
        tower.position.set(Math.cos(a) * 6.8, 4.4, Math.sin(a) * 6.8);
        tower.castShadow = true;
        const cap = new THREE.Mesh(new THREE.ConeGeometry(1.05, 1.6, 6), jadeMat);
        cap.position.set(Math.cos(a) * 6.8, 8.7, Math.sin(a) * 6.8);
        nodeGroup.add(tower, cap);
      }

      addProxy(s, 19.8, 16);
      addOccupiedBorder(s, 20.8);
    } else if (s.tier === 'city') {
      // Stepped Mesas, Guard Walls, Guild Halls & Quarry Cranes
      const plinth = new THREE.Mesh(new THREE.CylinderGeometry(7.2, 8.2, 1.4, 8), basaltMat);
      plinth.position.y = 0.7;
      plinth.receiveShadow = true;
      nodeGroup.add(plinth);

      const keep = new THREE.Mesh(new THREE.BoxGeometry(4.4, 4.8, 4.4), sandstoneMat);
      keep.position.y = 3.2;
      keep.castShadow = true;
      const keepRoof = new THREE.Mesh(new THREE.ConeGeometry(3.4, 2.2, 4), ochreWallMat);
      keepRoof.position.y = 6.7;
      keepRoof.rotation.y = Math.PI / 4;
      nodeGroup.add(keep, keepRoof);

      for (let b = 0; b < 5; b++) {
        const ang = (b / 5) * Math.PI * 2 + idx * 0.4;
        const house = new THREE.Mesh(new THREE.BoxGeometry(2.1, 2.2, 1.8), ochreWallMat);
        house.position.set(Math.cos(ang) * 4.9, 2.1, Math.sin(ang) * 4.9);
        house.rotation.y = -ang;
        house.castShadow = true;
        const roof = new THREE.Mesh(new THREE.ConeGeometry(1.55, 1.05, 4), bronzeMat);
        roof.position.set(Math.cos(ang) * 4.9, 3.65, Math.sin(ang) * 4.9);
        roof.rotation.y = -ang + Math.PI / 4;
        nodeGroup.add(house, roof);
      }

      const occFlag = createStoneBanner(darkMetalMat, crimsonFlagMat, amberGlowMat, 1.15);
      occFlag.position.set(0, 7.6, 0);
      nodeGroup.add(occFlag);
      occupiedEffects[s.id] = [occFlag];

      const agent = createEarthPatrolUnit('construct');
      group.add(agent);
      patrolAgents.push({
        obj: agent,
        centerX: s.position[0],
        centerZ: s.position[1],
        radius: 6.2,
        phase: idx * 1.1,
        speed: 0.48,
        nodeId: s.id,
      });

      addProxy(s, 8.8, 10);
      addOccupiedBorder(s, 9.6);
    } else if (s.tier === 'dungeon') {
      if (s.id === 'jade_fault_sanctum') {
        // Dungeon 2: Sunken Emerald Crystal Fault Sanctum
        const basin = new THREE.Mesh(new THREE.CylinderGeometry(11.5, 13.0, 1.2, 8), basaltMat);
        basin.position.y = 0.6;
        basin.receiveShadow = true;
        const innerRing = new THREE.Mesh(new THREE.CylinderGeometry(7.8, 8.6, 1.4, 8), jadeCrystalMat);
        innerRing.position.y = 0.72;
        nodeGroup.add(basin, innerRing);

        for (let c = 0; c < 6; c++) {
          const ang = (c / 6) * Math.PI * 2;
          const spire = new THREE.Mesh(new THREE.ConeGeometry(1.5, 8.8 + (c % 2) * 2.4, 5), jadeCrystalMat);
          spire.position.set(Math.cos(ang) * 7.6, 4.6, Math.sin(ang) * 7.6);
          spire.rotation.z = Math.cos(ang) * 0.16;
          spire.rotation.x = Math.sin(ang) * 0.16;
          spire.castShadow = true;
          nodeGroup.add(spire);
        }

        const coreCrystal = new THREE.Mesh(new THREE.OctahedronGeometry(2.4, 0), jadeCrystalMat);
        coreCrystal.position.y = 9.5;
        nodeGroup.add(coreCrystal);
        floatingParts.push(coreCrystal);

        const crystalHalo = new THREE.Mesh(new THREE.TorusGeometry(4.8, 0.24, 6, 24), bronzeMat);
        crystalHalo.position.y = 9.4;
        crystalHalo.rotation.x = Math.PI / 2.4;
        nodeGroup.add(crystalHalo);
        rotatingParts.push({ obj: crystalHalo, speed: 0.85 });

        addProxy(s, 11.5, 13);
        addOccupiedBorder(s, 13.2);
      } else if (s.id === 'obsidian_sunforge_core') {
        // Dungeon 3: Volcanic Obsidian Sunforge Core Caldera
        const calderaBase = new THREE.Mesh(new THREE.CylinderGeometry(11.8, 14.5, 4.2, 10), basaltMat);
        calderaBase.position.y = 2.1;
        calderaBase.castShadow = true;
        calderaBase.receiveShadow = true;
        const magmaPool = new THREE.Mesh(new THREE.CylinderGeometry(7.4, 7.4, 4.35, 10), amberGlowMat);
        magmaPool.position.y = 2.15;
        nodeGroup.add(calderaBase, magmaPool);

        for (let p = 0; p < 4; p++) {
          const ang = (p / 4) * Math.PI * 2 + Math.PI / 4;
          const anvilTower = new THREE.Mesh(new THREE.BoxGeometry(2.6, 9.6, 2.6), darkMetalMat);
          anvilTower.position.set(Math.cos(ang) * 9.6, 5.2, Math.sin(ang) * 9.6);
          anvilTower.rotation.y = ang;
          anvilTower.castShadow = true;
          const cap = new THREE.Mesh(new THREE.ConeGeometry(1.8, 2.4, 4), bronzeMat);
          cap.position.set(Math.cos(ang) * 9.6, 11.1, Math.sin(ang) * 9.6);
          nodeGroup.add(anvilTower, cap);
        }

        const sunForgeOrb = new THREE.Mesh(new THREE.OctahedronGeometry(2.6, 0), amberGlowMat);
        sunForgeOrb.position.y = 12.2;
        nodeGroup.add(sunForgeOrb);
        floatingParts.push(sunForgeOrb);

        const eclipseRing = new THREE.Mesh(new THREE.TorusGeometry(5.6, 0.34, 8, 28), bronzeMat);
        eclipseRing.position.y = 12.2;
        eclipseRing.rotation.x = Math.PI / 2.8;
        nodeGroup.add(eclipseRing);
        rotatingParts.push({ obj: eclipseRing, speed: -0.95 });

        addProxy(s, 13.0, 15);
        addOccupiedBorder(s, 14.8);
      } else {
        // Very Big Central Great Sun-Stone Pyramid (Dungeon 1 of Terravora)
        const plaza = new THREE.Mesh(new THREE.BoxGeometry(29.0, 1.1, 29.0), basaltMat);
        plaza.position.y = 0.55;
        plaza.receiveShadow = true;
        nodeGroup.add(plaza);

        // 5 stepped monumental pyramid tiers with golden bronze trim bands
        const tierSizes = [25.0, 20.0, 15.2, 10.6, 6.2];
        tierSizes.forEach((sz, tIdx) => {
          const tierH = 2.65;
          const baseY = 1.1 + tIdx * 2.55;
          const tierBlock = new THREE.Mesh(
            new THREE.BoxGeometry(sz, tierH, sz),
            tIdx % 2 === 0 ? sandstoneMat : ochreWallMat
          );
          tierBlock.position.y = baseY + tierH * 0.5;
          tierBlock.castShadow = true;
          tierBlock.receiveShadow = true;
          nodeGroup.add(tierBlock);

          const trimBand = new THREE.Mesh(
            new THREE.BoxGeometry(sz + 0.35, 0.35, sz + 0.35),
            bronzeMat
          );
          trimBand.position.y = baseY + tierH + 0.12;
          nodeGroup.add(trimBand);
        });

        // Gleaming gilded pyramidion apex + floating solar crystal
        const apex = new THREE.Mesh(new THREE.ConeGeometry(4.3, 4.8, 4), bronzeMat);
        apex.position.y = 16.2;
        apex.rotation.y = Math.PI / 4;
        apex.castShadow = true;
        nodeGroup.add(apex);

        const sunCore = new THREE.Mesh(new THREE.OctahedronGeometry(1.75, 0), amberGlowMat);
        sunCore.position.y = 20.6;
        nodeGroup.add(sunCore);
        floatingParts.push(sunCore);

        const haloRing = new THREE.Mesh(new THREE.TorusGeometry(4.4, 0.22, 6, 26), bronzeMat);
        haloRing.position.y = 20.2;
        haloRing.rotation.x = Math.PI / 2.6;
        nodeGroup.add(haloRing);
        rotatingParts.push({ obj: haloRing, speed: 0.72 });

        // 4 monumental corner obelisks & western causeway guardian statues
        for (let c = 0; c < 4; c++) {
          const a = (c / 4) * Math.PI * 2 + Math.PI / 4;
          const ob = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.95, 7.6, 4), basaltMat);
          ob.position.set(Math.cos(a) * 16.5, 4.2, Math.sin(a) * 16.5);
          ob.rotation.y = Math.PI / 4;
          const tip = new THREE.Mesh(new THREE.OctahedronGeometry(0.62, 0), amberGlowMat);
          tip.position.set(Math.cos(a) * 16.5, 8.6, Math.sin(a) * 16.5);
          nodeGroup.add(ob, tip);
        }

        // Twin Obelisk Causeway leading west toward Ironroot Bastion & Stonevein Gorge
        for (let step = 0; step < 3; step++) {
          const xOff = -17.5 - step * 3.8;
          const paver = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.45, 5.2), sandstoneMat);
          paver.position.set(xOff, 0.25, 0);
          nodeGroup.add(paver);
          [-3.4, 3.4].forEach((zOff) => {
            const roadOb = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.48, 3.4, 4), basaltMat);
            roadOb.position.set(xOff, 1.8, zOff);
            roadOb.rotation.y = Math.PI / 4;
            const roadTip = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), amberGlowMat);
            roadTip.position.set(xOff, 3.8, zOff);
            nodeGroup.add(roadOb, roadTip);
          });
        }

        // Grand Western Entrance Portal & twin Guardian Sphinx monoliths
        const gateArch = new THREE.Mesh(new THREE.BoxGeometry(2.6, 4.4, 5.2), basaltMat);
        gateArch.position.set(-12.8, 3.0, 0);
        const gateGlow = new THREE.Mesh(new THREE.BoxGeometry(0.4, 3.2, 3.0), amberGlowMat);
        gateGlow.position.set(-14.0, 2.6, 0);
        nodeGroup.add(gateArch, gateGlow);

        [-3.8, 3.8].forEach((zOff) => {
          const sphinx = new THREE.Mesh(new THREE.BoxGeometry(3.4, 2.2, 1.7), sandstoneMat);
          sphinx.position.set(-15.8, 1.8, zOff);
          const sHead = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.8, 1.4), bronzeMat);
          sHead.position.set(-16.6, 3.2, zOff);
          nodeGroup.add(sphinx, sHead);
        });

        addProxy(s, 14.5, 19);
        addOccupiedBorder(s, 16.2);
      }
    } else if (s.tier === 'tower') {
      // The Deep Mines: Quarry Pit Ring, Timber-Iron Pithead Hoist, Ore Carts & Shaft Lanterns
      const collar = new THREE.Mesh(new THREE.CylinderGeometry(8.2, 9.2, 1.2, 8), basaltMat);
      collar.position.y = 0.6;
      collar.receiveShadow = true;
      const deepHole = new THREE.Mesh(new THREE.CylinderGeometry(5.6, 5.0, 1.35, 8), darkMetalMat);
      deepHole.position.y = 0.68;
      nodeGroup.add(collar, deepHole);

      // Towering 4-post Pithead Derrick Frame
      for (let p = 0; p < 4; p++) {
        const px = p < 2 ? -2.2 : 2.2;
        const pz = p % 2 === 0 ? -2.2 : 2.2;
        const beam = new THREE.Mesh(new THREE.BoxGeometry(0.55, 9.6, 0.55), ochreWallMat);
        beam.position.set(px * 0.72, 5.1, pz * 0.72);
        beam.rotation.z = px > 0 ? 0.14 : -0.14;
        beam.rotation.x = pz > 0 ? -0.14 : 0.14;
        beam.castShadow = true;
        nodeGroup.add(beam);
      }
      const hoistDeck = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.7, 4.2), bronzeMat);
      hoistDeck.position.y = 9.4;
      const hoistWheel = new THREE.Mesh(new THREE.TorusGeometry(1.85, 0.22, 6, 16), bronzeMat);
      hoistWheel.position.set(0, 11.2, 0);
      nodeGroup.add(hoistDeck, hoistWheel);
      rotatingParts.push({ obj: hoistWheel, speed: 1.1 });

      const shaftBeacon = new THREE.Mesh(new THREE.OctahedronGeometry(0.95, 0), amberGlowMat);
      shaftBeacon.position.y = 13.6;
      nodeGroup.add(shaftBeacon);
      floatingParts.push(shaftBeacon);

      // Ore Carts & Timber Track Spokes around the collar
      for (let c = 0; c < 3; c++) {
        const ang = (c / 3) * Math.PI * 2 + 0.5;
        const cart = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.1, 1.3), darkMetalMat);
        cart.position.set(Math.cos(ang) * 7.2, 1.55, Math.sin(ang) * 7.2);
        cart.rotation.y = -ang;
        const orePile = new THREE.Mesh(new THREE.DodecahedronGeometry(0.65, 0), amberGlowMat);
        orePile.position.set(Math.cos(ang) * 7.2, 2.2, Math.sin(ang) * 7.2);
        nodeGroup.add(cart, orePile);
      }

      addProxy(s, 9.5, 14);
    } else if (s.tier === 'lore') {
      // Obsidian Roots Temple: 7 hexagonal obsidian columns + jade sanctuary ring
      const dais = new THREE.Mesh(new THREE.CylinderGeometry(6.2, 7.0, 1.1, 7), basaltMat);
      dais.position.y = 0.55;
      nodeGroup.add(dais);
      for (let k = 0; k < 7; k++) {
        const a = (k / 7) * Math.PI * 2;
        const col = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.7, 5.2, 6), basaltMat);
        col.position.set(Math.cos(a) * 4.8, 3.1, Math.sin(a) * 4.8);
        col.castShadow = true;
        const crown = new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 0), emeraldGlowMat);
        crown.position.set(Math.cos(a) * 4.8, 6.1, Math.sin(a) * 4.8);
        nodeGroup.add(col, crown);
      }
      const centerRelic = new THREE.Mesh(new THREE.OctahedronGeometry(1.15, 0), emeraldGlowMat);
      centerRelic.position.y = 3.6;
      nodeGroup.add(centerRelic);
      floatingParts.push(centerRelic);
      addProxy(s, 7.5, 9);
    } else if (s.tier === 'outpost') {
      const fortBase = new THREE.Mesh(new THREE.CylinderGeometry(4.6, 5.4, 1.2, 6), basaltMat);
      fortBase.position.y = 0.6;
      const keep = new THREE.Mesh(new THREE.BoxGeometry(3.2, 3.4, 3.2), ochreWallMat);
      keep.position.y = 2.6;
      keep.castShadow = true;
      nodeGroup.add(fortBase, keep);
      for (let sp = 0; sp < 4; sp++) {
        const a = (sp / 4) * Math.PI * 2 + Math.PI / 4;
        const spike = new THREE.Mesh(new THREE.ConeGeometry(0.65, 2.8, 4), darkMetalMat);
        spike.position.set(Math.cos(a) * 4.1, 2.2, Math.sin(a) * 4.1);
        nodeGroup.add(spike);
      }
      const opBeacon = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.68, 0),
        new THREE.MeshStandardMaterial({
          color: 0xc026d3,
          emissive: 0x9333ea,
          emissiveIntensity: 1.4,
          roughness: 0.25,
        })
      );
      opBeacon.position.y = 6.2;
      nodeGroup.add(opBeacon);
      outpostBeacons[s.id] = opBeacon;

      const agent = createEarthPatrolUnit('brute');
      group.add(agent);
      patrolAgents.push({
        obj: agent,
        centerX: s.position[0],
        centerZ: s.position[1],
        radius: 4.8,
        phase: idx * 1.4,
        speed: 0.55,
        nodeId: s.id,
      });

      addProxy(s, 6.2, 9);
      addOccupiedBorder(s, 6.8);
    } else if (s.tier === 'shrine') {
      const ring = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 3.1, 0.7, 6), sandstoneMat);
      ring.position.y = 0.35;
      const obelisk = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.72, 3.8, 4), basaltMat);
      obelisk.position.y = 2.2;
      obelisk.castShadow = true;
      const gem = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.62, 0),
        new THREE.MeshStandardMaterial({
          color: 0x38bdf8,
          emissive: 0x38bdf8,
          emissiveIntensity: 1.1,
          roughness: 0.2,
        })
      );
      gem.position.y = 4.9;
      nodeGroup.add(ring, obelisk, gem);
      shrineBeacons[s.id] = gem;
      addProxy(s, 4.4, 7.5);
    } else if (s.tier === 'wreck') {
      // Gatherable Amber Geode Vein / Quarry Ore Cache
      const mound = new THREE.Mesh(new THREE.DodecahedronGeometry(2.4, 0), basaltMat);
      mound.scale.set(1.2, 0.55, 1.1);
      mound.position.y = 0.65;
      nodeGroup.add(mound);
      for (let g = 0; g < 5; g++) {
        const a = (g / 5) * Math.PI * 2;
        const shard = new THREE.Mesh(new THREE.ConeGeometry(0.42, 2.2 + (g % 2) * 0.8, 5), amberGlowMat);
        shard.position.set(Math.cos(a) * 1.1, 1.5, Math.sin(a) * 1.1);
        shard.rotation.z = (hash2D(g, idx) - 0.5) * 0.45;
        shard.rotation.x = (hash2D(idx, g) - 0.5) * 0.45;
        nodeGroup.add(shard);
      }
      const crate = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.85, 0.9), ochreWallMat);
      crate.position.set(2.1, 0.5, 0.8);
      nodeGroup.add(crate);
      addProxy(s, 4.2, 6.5);
    } else if (s.tier === 'cove') {
      if (s.id === 'quarry_gorge_span') {
        // Broken Gorge Bridge & Rock-Lift Winch Station
        const pierL = new THREE.Mesh(new THREE.BoxGeometry(2.2, 4.2, 3.4), basaltMat);
        pierL.position.set(-3.4, 1.6, 0);
        const pierR = new THREE.Mesh(new THREE.BoxGeometry(2.2, 4.2, 3.4), basaltMat);
        pierR.position.set(3.4, 1.6, 0);
        const deckSpan = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.55, 2.8), ochreWallMat);
        deckSpan.position.set(0, 3.3, 0);
        const winchWheel = new THREE.Mesh(new THREE.TorusGeometry(1.2, 0.16, 5, 16), bronzeMat);
        winchWheel.position.set(-3.4, 4.8, 0);
        const guideLantern = new THREE.Mesh(new THREE.OctahedronGeometry(0.55, 0), amberGlowMat);
        guideLantern.position.set(3.4, 4.5, 0);
        nodeGroup.add(pierL, pierR, deckSpan, winchWheel, guideLantern);
        rotatingParts.push({ obj: winchWheel, speed: 0.7 });
      } else {
        // Interactive Sunforge Relic Altar
        const baseDeck = new THREE.Mesh(new THREE.CylinderGeometry(3.6, 4.1, 0.9, 6), sandstoneMat);
        baseDeck.position.y = 0.45;
        const archL = new THREE.Mesh(new THREE.BoxGeometry(0.8, 3.6, 0.8), bronzeMat);
        archL.position.set(-2.0, 2.2, 0);
        const archR = new THREE.Mesh(new THREE.BoxGeometry(0.8, 3.6, 0.8), bronzeMat);
        archR.position.set(2.0, 2.2, 0);
        const lintel = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.75, 1.2), basaltMat);
        lintel.position.y = 4.1;
        const forgeCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.72, 0), amberGlowMat);
        forgeCore.position.y = 2.6;
        nodeGroup.add(baseDeck, archL, archR, lintel, forgeCore);
        floatingParts.push(forgeCore);
      }
      addProxy(s, 4.8, 7.5);
    } else if (s.tier === 'monolith') {
      // Split Mesa Crag (II-25 Finale): Cleaved obsidian-basalt twin crags over a glowing amber tectonic rift
      const cragBase = new THREE.Mesh(new THREE.DodecahedronGeometry(6.8, 0), basaltMat);
      cragBase.scale.set(1.35, 0.35, 1.15);
      cragBase.position.y = 0.8;
      cragBase.receiveShadow = true;
      nodeGroup.add(cragBase);

      const leftSpire = new THREE.Mesh(new THREE.ConeGeometry(3.2, 13.5, 6), basaltMat);
      leftSpire.position.set(-2.9, 6.8, 0.4);
      leftSpire.rotation.z = 0.22;
      leftSpire.castShadow = true;
      const rightSpire = new THREE.Mesh(new THREE.ConeGeometry(3.0, 14.8, 6), ochreWallMat);
      rightSpire.position.set(2.9, 7.2, -0.4);
      rightSpire.rotation.z = -0.24;
      rightSpire.castShadow = true;
      nodeGroup.add(leftSpire, rightSpire);

      const riftCore = new THREE.Mesh(new THREE.OctahedronGeometry(1.55, 0), amberGlowMat);
      riftCore.position.set(0, 7.8, 0);
      nodeGroup.add(riftCore);
      floatingParts.push(riftCore);

      for (let f = 0; f < 5; f++) {
        const ang = (f / 5) * Math.PI * 2;
        const boulder = new THREE.Mesh(
          new THREE.DodecahedronGeometry(0.95 + (f % 2) * 0.45, 0),
          f % 2 === 0 ? basaltMat : ochreWallMat
        );
        boulder.position.set(Math.cos(ang) * 5.2, 4.2 + (f % 3) * 1.4, Math.sin(ang) * 4.8);
        nodeGroup.add(boulder);
        floatingParts.push(boulder);
      }

      const finFlag = createStoneBanner(
        darkMetalMat,
        isReclaimed ? emeraldFlagMat : crimsonFlagMat,
        amberGlowMat,
        1.25
      );
      finFlag.position.set(0, 11.4, 0);
      nodeGroup.add(finFlag);
      occupiedEffects[s.id] = [finFlag];

      const agent = createEarthPatrolUnit('construct');
      group.add(agent);
      patrolAgents.push({
        obj: agent,
        centerX: s.position[0],
        centerZ: s.position[1],
        radius: 6.4,
        phase: idx * 1.2,
        speed: 0.6,
        nodeId: s.id,
      });

      addProxy(s, 9.2, 13);
      addOccupiedBorder(s, 10.2);
    } else {
      // Terraced Earth Town (sandstone adobe houses, quarry crane/arch, emerald/crimson banner)
      const deck = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.8, 0.8, 7), sandstoneMat);
      deck.position.y = 0.4;
      deck.receiveShadow = true;
      nodeGroup.add(deck);
      for (let h = 0; h < 3; h++) {
        const a = (h / 3) * Math.PI * 2 + idx * 0.7;
        const house = new THREE.Mesh(new THREE.BoxGeometry(1.7, 1.5, 1.5), ochreWallMat);
        house.position.set(Math.cos(a) * 2.1, 1.35, Math.sin(a) * 2.1);
        house.rotation.y = -a;
        house.castShadow = true;
        const roof = new THREE.Mesh(new THREE.ConeGeometry(1.25, 0.85, 4), jadeMat);
        roof.position.set(Math.cos(a) * 2.1, 2.5, Math.sin(a) * 2.1);
        roof.rotation.y = -a + Math.PI / 4;
        nodeGroup.add(house, roof);
      }
      const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.85, 3.2, 6), basaltMat);
      tower.position.y = 2.0;
      nodeGroup.add(tower);

      const banner = createStoneBanner(
        darkMetalMat,
        isReclaimed ? emeraldFlagMat : crimsonFlagMat,
        amberGlowMat,
        0.9
      );
      banner.position.set(0, 3.5, 0);
      nodeGroup.add(banner);
      occupiedEffects[s.id] = [banner];

      addProxy(s, 5.2, 7.5);
      addOccupiedBorder(s, 5.8);
    }
  });

  // --- 3. Sculpted Hexagonal Basalt Pillar Clusters & Canyon Mesas around Terravora ---
  const pillarGeo = new THREE.CylinderGeometry(0.95, 1.15, 1.0, 6);
  for (let i = 0; i < 82; i++) {
    const px = 158 + hash2D(i * 1.9, 17.3) * 282;
    const pz = 10 + hash2D(31.7, i * 2.3) * 222;
    const ph = getTerrainHeight(px, pz, chaosUnlocked);
    if (ph < 1.1) continue;
    const nearReservedBasin =
      Math.hypot(px - 360, pz - 40) < 20 || Math.hypot(px - 368, pz - 188) < 20;
    if (nearReservedBasin) continue;
    const nearSite = def.settlements?.some(
      (s) => Math.hypot(px - s.position[0], pz - s.position[1]) < (s.tier === 'dungeon' ? 24 : 13)
    );
    if (nearSite) continue;
    const scaleH = 1.6 + hash2D(i, 91) * 3.4;
    const pillar = new THREE.Mesh(pillarGeo, i % 3 === 0 ? ochreWallMat : basaltMat);
    pillar.position.set(px - cx, ph - hubY + scaleH * 0.45, pz - cz);
    pillar.scale.set(0.85 + hash2D(i, 41) * 0.65, scaleH, 0.85 + hash2D(i, 41) * 0.65);
    pillar.castShadow = true;
    pillar.receiveShadow = true;
    group.add(pillar);
  }

  return {
    floatingParts,
    rotatingParts,
    extraHitProxies,
    shrineBeacons,
    outpostBeacons,
    occupiedBorders,
    occupiedEffects,
    patrolAgents,
  };
}
