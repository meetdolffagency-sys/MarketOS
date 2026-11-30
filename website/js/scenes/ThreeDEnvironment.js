/**
 * ThreeDEnvironment.js — Multi-zone 3D Digital Architecture for MarketOS Flythrough
 * Zone 1: Hero Core & Orbiting Capability Nodes (MarketOSLogoScene)
 * Zone 2: The Problem — Fragmented / Disconnected Data Shards
 * Zone 3: The Solution — Unified Geometric Synapse Lattice
 * Zone 4: Product Showcase — Translucent Floating Interface Planes & Architectural Frames
 */

import { buildMarketOSHero3DGroup, updateMarketOSHero3D } from "./MarketOSLogoScene.js";

export function buildThreeDEnvironment(THREE, { isMobile = false } = {}) {
  const world = new THREE.Group();
  world.name = "MarketOSThreeDWorld";

  // 1. Atmospheric Depth Particles (scaled strictly for desktop vs mid-range mobile)
  const particleCount = isMobile ? 36 : 110;
  const pPos = new Float32Array(particleCount * 3);
  const pColors = new Float32Array(particleCount * 3);
  const violet = new THREE.Color(0xa855f7);
  const blue = new THREE.Color(0x3b82f6);
  const ice = new THREE.Color(0xe2e8f0);

  for (let i = 0; i < particleCount; i++) {
    pPos[i * 3] = (Math.random() - 0.5) * 28;
    pPos[i * 3 + 1] = (Math.random() - 0.5) * 18;
    pPos[i * 3 + 2] = -Math.random() * 26 + 4;

    const c = i % 3 === 0 ? violet : i % 3 === 1 ? blue : ice;
    pColors[i * 3] = c.r;
    pColors[i * 3 + 1] = c.g;
    pColors[i * 3 + 2] = c.b;
  }

  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
  particleGeo.setAttribute("color", new THREE.BufferAttribute(pColors, 3));
  const particles = new THREE.Points(
    particleGeo,
    new THREE.PointsMaterial({
      size: isMobile ? 0.055 : 0.046,
      vertexColors: true,
      transparent: true,
      opacity: 0.45
    })
  );
  world.add(particles);

  // 2. Zone 1: Hero Core & Orbiting Nodes
  const heroRig = buildMarketOSHero3DGroup(THREE);
  heroRig.group.position.set(0, 0.15, 0);
  world.add(heroRig.group);

  // 3. Zone 2 (z ≈ -7): The Problem — Disconnected Floating Shards & Misaligned Rings
  const problemGroup = new THREE.Group();
  problemGroup.position.set(0, 0, -7.2);
  const shardGeo = isMobile ? new THREE.TetrahedronGeometry(0.24, 0) : new THREE.BoxGeometry(0.36, 0.24, 0.04);
  const shardMatA = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    emissive: 0x3b82f6,
    emissiveIntensity: 0.28,
    metalness: 0.65,
    roughness: 0.25,
    transparent: true,
    opacity: 0.72
  });
  const shardMatB = new THREE.MeshStandardMaterial({
    color: 0x181826,
    emissive: 0x7c3aed,
    emissiveIntensity: 0.22,
    metalness: 0.6,
    roughness: 0.3,
    transparent: true,
    opacity: 0.68
  });

  const shards = [];
  const shardCount = isMobile ? 9 : 16;
  for (let i = 0; i < shardCount; i++) {
    const mesh = new THREE.Mesh(shardGeo, i % 2 === 0 ? shardMatA : shardMatB);
    const angle = (i / shardCount) * Math.PI * 2;
    const radius = 2.1 + (i % 3) * 0.85;
    const basePos = {
      x: Math.cos(angle) * radius * 1.25,
      y: ((i % 5) - 2) * 0.68,
      z: Math.sin(angle) * 1.6
    };
    mesh.position.set(basePos.x, basePos.y, basePos.z);
    mesh.rotation.set(i * 0.7, i * 1.1, i * 0.4);
    mesh.userData = { basePos, phase: i * 0.85, speed: 0.35 + (i % 4) * 0.12 };
    problemGroup.add(mesh);
    shards.push(mesh);
  }
  world.add(problemGroup);

  // 4. Zone 3 (z ≈ -13.5): The Solution — Coherent Ecosystem Lattice & Floating Glass Panels
  const solutionGroup = new THREE.Group();
  solutionGroup.position.set(0, 0, -13.5);

  const archGeo = new THREE.TorusGeometry(2.65, 0.016, 12, isMobile ? 48 : 84);
  const archMat = new THREE.MeshBasicMaterial({ color: 0x3b82f6, transparent: true, opacity: 0.42 });
  const solutionRing = new THREE.Mesh(archGeo, archMat);
  solutionRing.rotation.x = Math.PI / 2.2;
  solutionGroup.add(solutionRing);

  const panelGeo = new THREE.PlaneGeometry(1.45, 0.92);
  const panelMat = new THREE.MeshPhysicalMaterial
    ? new THREE.MeshStandardMaterial({
        color: 0x0f172a,
        emissive: 0x3b82f6,
        emissiveIntensity: 0.18,
        metalness: 0.5,
        roughness: 0.18,
        transparent: true,
        opacity: 0.45,
        side: THREE.DoubleSide
      })
    : new THREE.MeshBasicMaterial({ color: 0x1e293b, transparent: true, opacity: 0.4 });
  const panelBorderGeo = new THREE.EdgesGeometry(panelGeo);
  const panelBorderMat = new THREE.LineBasicMaterial({ color: 0x60a5fa, transparent: true, opacity: 0.55 });

  const glassPanels = [];
  const panelCoords = [
    { x: -2.4, y: 0.55, z: 0.4, ry: 0.36 },
    { x: 2.45, y: -0.35, z: 0.25, ry: -0.38 },
    { x: 0.0, y: 1.55, z: -0.9, ry: 0.0 }
  ];
  panelCoords.slice(0, isMobile ? 2 : 3).forEach((cfg, idx) => {
    const pGroup = new THREE.Group();
    const plane = new THREE.Mesh(panelGeo, panelMat);
    const edges = new THREE.LineSegments(panelBorderGeo, panelBorderMat);
    pGroup.add(plane, edges);
    pGroup.position.set(cfg.x, cfg.y, cfg.z);
    pGroup.rotation.y = cfg.ry;
    pGroup.userData = { baseY: cfg.y, phase: idx * 1.4 };
    solutionGroup.add(pGroup);
    glassPanels.push(pGroup);
  });

  world.add(solutionGroup);

  // 5. Zone 4 (z ≈ -19.5): Showcase Architectural Frames
  const showcaseGroup = new THREE.Group();
  showcaseGroup.position.set(0, 0, -19.5);
  const frameGeo = new THREE.BoxGeometry(3.8, 2.2, 0.06);
  const frameEdges = new THREE.LineSegments(
    new THREE.EdgesGeometry(frameGeo),
    new THREE.LineBasicMaterial({ color: 0xa855f7, transparent: true, opacity: 0.35 })
  );
  const innerFrame = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(2.6, 1.45, 0.04)),
    new THREE.LineBasicMaterial({ color: 0x3b82f6, transparent: true, opacity: 0.38 })
  );
  innerFrame.position.z = 0.5;
  showcaseGroup.add(frameEdges, innerFrame);
  world.add(showcaseGroup);

  return {
    world,
    particles,
    heroRig,
    problemGroup,
    shards,
    solutionGroup,
    solutionRing,
    glassPanels,
    showcaseGroup
  };
}

export function updateThreeDEnvironment(
  env,
  { scrollProgress = 0, localProgress = 0, activeIndex = 0, elapsed = 0, pointerX = 0, pointerY = 0 }
) {
  if (!env) return;
  const {
    particles,
    heroRig,
    problemGroup,
    shards,
    solutionGroup,
    solutionRing,
    glassPanels,
    showcaseGroup
  } = env;

  particles.rotation.y = elapsed * 0.018 + scrollProgress * 0.42;

  const heroWeight = activeIndex === 0 ? 1 : activeIndex === 1 ? Math.max(0.18, 1 - localProgress) : 0.25;
  updateMarketOSHero3D(heroRig, {
    scrollProgress,
    localProgress: activeIndex === 0 ? localProgress : 1,
    weight: heroWeight,
    elapsed,
    pointerX,
    pointerY
  });

  // Problem shards drift chaotically in Zone 2, then align slightly as camera enters Zone 3
  const coherence = Math.max(0, Math.min(1, (scrollProgress - 0.14) / 0.22));
  problemGroup.visible = scrollProgress < 0.55;
  if (problemGroup.visible) {
    shards.forEach((s) => {
      const { basePos, phase, speed } = s.userData;
      const drift = Math.sin(elapsed * speed + phase) * 0.22 * (1 - coherence * 0.5);
      s.position.set(
        basePos.x * (1 - coherence * 0.18),
        basePos.y + drift,
        basePos.z
      );
      s.rotation.x = elapsed * speed * 0.4 + phase;
      s.rotation.y = elapsed * speed * 0.5;
    });
  }

  // Solution unified lattice & translucent floating glass interface planes
  solutionGroup.visible = scrollProgress > 0.12 && scrollProgress < 0.78;
  if (solutionGroup.visible) {
    solutionRing.rotation.z = elapsed * 0.16 + scrollProgress * 1.4;
    glassPanels.forEach((p) => {
      const { baseY, phase } = p.userData;
      p.position.y = baseY + Math.sin(elapsed * 0.65 + phase) * 0.14;
      p.rotation.x = pointerY * 0.08;
    });
  }

  // Showcase portal frame gently breathes around Zone 4
  showcaseGroup.visible = scrollProgress > 0.35;
  if (showcaseGroup.visible) {
    showcaseGroup.rotation.y = pointerX * 0.12 + Math.sin(elapsed * 0.35) * 0.05;
    showcaseGroup.rotation.x = -pointerY * 0.06;
  }
}
