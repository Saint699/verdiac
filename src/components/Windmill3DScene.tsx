"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

interface TurbineSpec {
  u: number;
  vHub: number;
  vBase: number;
  bladeLenPx: number;
  rTopPx: number;
  rBotPx: number;
  hubRadiusPx: number;
  yaw: number;
  tilt: number;
  speed: number;
  phase: number;
}

// Exact coordinates measured from public/images/hero-windmills.webp (2000x1125)
const PHOTO_W = 2000;
const PHOTO_H = 1125;

const TURBINES: TurbineSpec[] = [
  {
    // Mill 1 — Left Foreground (breaks dramatically above the card over headline)
    u: 347.5 / PHOTO_W,
    vHub: 291 / PHOTO_H,
    vBase: 753 / PHOTO_H,
    bladeLenPx: 210,
    rTopPx: 7.4,
    rBotPx: 21.8,
    hubRadiusPx: 18.5,
    yaw: 0.14,
    tilt: -0.045,
    speed: 0.42,
    phase: 0.38,
  },
  {
    // Mill 2 — Mid-Right Foreground (hub near top edge of rounded card)
    u: 1342 / PHOTO_W,
    vHub: 432 / PHOTO_H,
    vBase: 752 / PHOTO_H,
    bladeLenPx: 155,
    rTopPx: 5.1,
    rBotPx: 16.5,
    hubRadiusPx: 13.5,
    yaw: 0.13,
    tilt: -0.045,
    speed: 0.48,
    phase: 2.22,
  },
  {
    // Mill 3 — Far-Right Foreground (upper blade rises cleanly above card top)
    u: 1868 / PHOTO_W,
    vHub: 504 / PHOTO_H,
    vBase: 750 / PHOTO_H,
    bladeLenPx: 120,
    rTopPx: 3.9,
    rBotPx: 12.6,
    hubRadiusPx: 10.6,
    yaw: 0.11,
    tilt: -0.04,
    speed: 0.55,
    phase: 4.12,
  },
];

/**
 * Procedural sky + horizon + meadow environment texture for realistic PBR reflections
 * so white blades and gunmetal spinners pick up warm sun, blue sky, and subtle green ground bounce.
 */
function createEnvironmentTexture(renderer: THREE.WebGLRenderer): THREE.Texture {
  const w = 256;
  const h = 128;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;

  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0.0, "#4B86C4"); // Deep zenith sky blue matching hero photo
  grad.addColorStop(0.36, "#78ABD8"); // Mid sky blue
  grad.addColorStop(0.49, "#D8E7F4"); // Bright hazy horizon
  grad.addColorStop(0.52, "#356620"); // Distant green dike
  grad.addColorStop(0.68, "#1F4F14"); // Meadow green bounce
  grad.addColorStop(1.0, "#12340B"); // Deep crop ground
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Soft warm sun lobe on the upper-right hemisphere matching photo sunlight
  const sun = ctx.createRadialGradient(w * 0.72, h * 0.24, 2, w * 0.72, h * 0.24, w * 0.22);
  sun.addColorStop(0.0, "rgba(255, 250, 232, 0.95)");
  sun.addColorStop(0.28, "rgba(255, 244, 214, 0.42)");
  sun.addColorStop(1.0, "rgba(255, 244, 214, 0.0)");
  ctx.fillStyle = sun;
  ctx.fillRect(0, 0, w, h);

  // Subtle cool-white cloud bounce band from left sky
  const fill = ctx.createRadialGradient(w * 0.22, h * 0.36, 4, w * 0.22, h * 0.36, w * 0.24);
  fill.addColorStop(0.0, "rgba(218, 234, 248, 0.38)");
  fill.addColorStop(1.0, "rgba(218, 234, 248, 0.0)");
  ctx.fillStyle = fill;
  ctx.fillRect(0, 0, w, h);

  const equirect = new THREE.CanvasTexture(canvas);
  equirect.mapping = THREE.EquirectangularReflectionMapping;
  equirect.colorSpace = THREE.SRGBColorSpace;

  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const envRT = pmrem.fromEquirectangular(equirect);

  equirect.dispose();
  pmrem.dispose();

  return envRT.texture;
}

/**
 * Subtle painted tubular steel tower texture: crisp off-white with faint flange seams
 * and organic bottom ambient occlusion darkening where the tower meets the green dike.
 */
function createTowerTexture(): THREE.CanvasTexture {
  const w = 128;
  const h = 512;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;

  // Base painted steel gradient (slightly cooler/darker at base, bright clean top)
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0.0, "#F3F5F7");
  g.addColorStop(0.55, "#ECEFF2");
  g.addColorStop(0.88, "#E3E7EA");
  g.addColorStop(0.955, "#CFD6D6");
  g.addColorStop(1.0, "#9BA49A"); // Subtle dike bounce / weathered foundation dirt
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  // Subtle vertical variation / micro surface sheen
  for (let i = 0; i < 64; i++) {
    const x = (i / 64) * w;
    ctx.fillStyle = i % 2 === 0 ? "rgba(255,255,255,0.03)" : "rgba(0,20,30,0.025)";
    ctx.fillRect(x, 0, 2, h);
  }

  // Faint horizontal steel flange seams (3–4 tower sections)
  for (const frac of [0.22, 0.46, 0.70, 0.90]) {
    const y = Math.round(frac * h);
    ctx.fillStyle = "rgba(80, 95, 108, 0.16)";
    ctx.fillRect(0, y, w, 1.5);
    ctx.fillStyle = "rgba(255, 255, 255, 0.25)";
    ctx.fillRect(0, y + 1.5, w, 1);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  return tex;
}

/**
 * Generates a realistic cambered & twisted NACA-style wind turbine blade geometry
 * along +Y from y=0 (root) to y=bladeLen (razor-tapered aerodynamic wingtip).
 */
function createAirfoilBladeGeometry(bladeLen: number): THREE.BufferGeometry {
  const stations = 30;
  const ringSegs = 20;

  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= stations; i++) {
    const t = i / stations; // 0 = root collar, 1 = tip
    const y = t * bladeLen;

    // Chord distribution: compact circular root -> wide sculpted shoulder -> sleek slender tip
    let chord: number;
    let thicknessRatio: number;
    let blendToAirfoil: number;
    let twistDeg: number;

    if (t < 0.08) {
      // Cylindrical root mounting collar
      const k = t / 0.08;
      chord = bladeLen * THREE.MathUtils.lerp(0.032, 0.044, k);
      thicknessRatio = THREE.MathUtils.lerp(0.95, 0.72, k);
      blendToAirfoil = k * 0.25;
      twistDeg = 19;
    } else if (t < 0.22) {
      // Smooth transition to wide aerodynamic shoulder
      const k = (t - 0.08) / 0.14;
      const s = k * k * (3 - 2 * k);
      chord = bladeLen * THREE.MathUtils.lerp(0.044, 0.084, s);
      thicknessRatio = THREE.MathUtils.lerp(0.72, 0.29, s);
      blendToAirfoil = THREE.MathUtils.lerp(0.25, 1.0, s);
      twistDeg = THREE.MathUtils.lerp(19, 15.5, s);
    } else if (t < 0.94) {
      // Long sleek tapered airfoil span matching real utility turbines
      const k = (t - 0.22) / 0.72;
      chord = bladeLen * THREE.MathUtils.lerp(0.084, 0.015, Math.pow(k, 0.85));
      thicknessRatio = THREE.MathUtils.lerp(0.29, 0.14, k);
      blendToAirfoil = 1.0;
      twistDeg = THREE.MathUtils.lerp(15.5, 0.8, Math.pow(k, 0.75));
    } else {
      // Smoothly closed rounded wingtip
      const k = (t - 0.94) / 0.06;
      const cap = Math.sqrt(Math.max(0.001, 1 - k * k));
      chord = bladeLen * 0.015 * cap;
      thicknessRatio = 0.14;
      blendToAirfoil = 1.0;
      twistDeg = 0.8;
    }

    const twistRad = THREE.MathUtils.degToRad(twistDeg);
    const cosT = Math.cos(twistRad);
    const sinT = Math.sin(twistRad);

    // Subtle forward aerodynamic pre-bend (clears tower + adds sculptural light catch)
    const preBendZ = t > 0.15 ? bladeLen * 0.022 * Math.pow((t - 0.15) / 0.85, 2.2) : 0;

    // Slight pitch-axis centering offset so leading edge sweeps naturally forward
    const pitchAxisX = chord * 0.29 * blendToAirfoil;

    for (let j = 0; j <= ringSegs; j++) {
      const u = j / ringSegs;
      const theta = u * Math.PI * 2;

      // Parametric circle point (root)
      const cX = Math.cos(theta) * chord * 0.5;
      const cZ = Math.sin(theta) * chord * 0.5 * thicknessRatio;

      // Parametric cambered NACA-like airfoil point:
      // s in [0, 1] runs from trailing edge (0) -> leading edge (0.5) -> trailing edge (1)
      const xc = 0.5 * (1 + Math.cos(theta)); // 1 at LE, 0 at TE
      const halfThick =
        5 *
        thicknessRatio *
        (0.2969 * Math.sqrt(Math.max(0, xc)) -
          0.126 * xc -
          0.3516 * xc * xc +
          0.2843 * xc * xc * xc -
          0.1015 * xc * xc * xc * xc);
      const camber = 0.038 * (1 - Math.pow(2 * xc - 1, 2)); // subtle windward curvature
      const sign = Math.sin(theta) >= 0 ? 1 : -1;

      const aX = xc * chord - pitchAxisX;
      const aZ = (camber + sign * halfThick) * chord;

      // Blend root cylinder smoothly into twisted airfoil
      const localX = THREE.MathUtils.lerp(cX, aX, blendToAirfoil);
      const localZ = THREE.MathUtils.lerp(cZ, aZ, blendToAirfoil);

      // Apply twist rotation around +Y blade span axis
      const rotX = localX * cosT - localZ * sinT;
      const rotZ = localX * sinT + localZ * cosT + preBendZ;

      positions.push(rotX, y, rotZ);
      uvs.push(u, t);
    }
  }

  const stride = ringSegs + 1;
  for (let i = 0; i < stations; i++) {
    for (let j = 0; j < ringSegs; j++) {
      const a = i * stride + j;
      const b = a + 1;
      const c = (i + 1) * stride + j;
      const d = c + 1;
      indices.push(a, c, b);
      indices.push(b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();

  return geo;
}

interface TurbineHandle {
  group: THREE.Group;
  rotor: THREE.Group;
  speed: number;
  phase: number;
}

export function Windmill3DScene() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
        premultipliedAlpha: true,
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.02;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(0x000000, 0);

    const canvas = renderer.domElement;
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.display = "block";
    canvas.style.pointerEvents = "none";
    container.appendChild(canvas);

    const scene = new THREE.Scene();

    // Exact camera mapping (u,v) in [0,1] -> world (x,y) on plane z = 0
    const fovDeg = 28;
    const camZ = 22;
    const camera = new THREE.PerspectiveCamera(fovDeg, 16 / 9, 0.1, 150);
    camera.position.set(0, 0, camZ);
    camera.lookAt(0, 0, 0);

    const worldH = 2 * camZ * Math.tan(THREE.MathUtils.degToRad(fovDeg / 2));
    const worldW = worldH * (16 / 9);
    const pxToWorld = worldH / PHOTO_H;

    // Environment reflections (sky blue, warm sun lobe, horizon haze, green field bounce)
    const envTex = createEnvironmentTexture(renderer);
    scene.environment = envTex;

    // Lighting rig matching real afternoon cross-sun in hero photo:
    // crisp warm sunlight from the right casts left-side cool sky-blue shadows across towers & turning blades
    const hemiLight = new THREE.HemisphereLight(0x5e98d4, 0x1f4912, 0.58);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xfff9ea, 3.15);
    sunLight.position.set(22, 11, 7.5);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(1024, 1024);
    sunLight.shadow.camera.near = 2;
    sunLight.shadow.camera.far = 65;
    sunLight.shadow.camera.left = -13;
    sunLight.shadow.camera.right = 13;
    sunLight.shadow.camera.top = 9;
    sunLight.shadow.camera.bottom = -6;
    sunLight.shadow.bias = -0.0006;
    sunLight.shadow.normalBias = 0.015;
    scene.add(sunLight);

    // Restrained cool sky fill from left keeps shadows authentic slate-blue-gray without washing out contrast
    const rimLight = new THREE.DirectionalLight(0x7fb0e0, 0.24);
    rimLight.position.set(-16, 6, 8);
    scene.add(rimLight);

    // Shared materials (dispose on unmount)
    const towerTex = createTowerTexture();
    const towerMat = new THREE.MeshStandardMaterial({
      color: 0xeaf0f4,
      map: towerTex,
      roughness: 0.50,
      metalness: 0.08,
      envMapIntensity: 0.58,
    });

    const bladeMat = new THREE.MeshPhysicalMaterial({
      color: 0xe1e7ec,
      roughness: 0.36,
      metalness: 0.06,
      clearcoat: 0.34,
      clearcoatRoughness: 0.26,
      envMapIntensity: 0.62,
    });

    // Gunmetal slate-gray spinner cone matching original Verdiac photo nose cones
    const spinnerMat = new THREE.MeshPhysicalMaterial({
      color: 0x464f57,
      roughness: 0.30,
      metalness: 0.36,
      clearcoat: 0.42,
      clearcoatRoughness: 0.22,
      envMapIntensity: 0.85,
    });

    const collarMat = new THREE.MeshStandardMaterial({
      color: 0x353b40,
      roughness: 0.52,
      metalness: 0.35,
    });

    const nacelleMat = new THREE.MeshStandardMaterial({
      color: 0xd9e0e5,
      roughness: 0.42,
      metalness: 0.14,
      envMapIntensity: 0.85,
    });

    const foundationMat = new THREE.MeshStandardMaterial({
      color: 0x6f766d,
      roughness: 0.9,
      metalness: 0.0,
    });

    const disposables: Array<{ dispose: () => void }> = [
      envTex,
      towerTex,
      towerMat,
      bladeMat,
      spinnerMat,
      collarMat,
      nacelleMat,
      foundationMat,
    ];

    const turbines: TurbineHandle[] = [];

    for (const spec of TURBINES) {
      const worldX = (spec.u - 0.5) * worldW;
      const hubY = (0.5 - spec.vHub) * worldH;
      const baseY = (0.5 - spec.vBase) * worldH;
      const towerH = hubY - baseY;

      const rTop = spec.rTopPx * pxToWorld;
      const rBot = spec.rBotPx * pxToWorld;
      const hubR = spec.hubRadiusPx * pxToWorld;
      const bladeLen = spec.bladeLenPx * pxToWorld;

      const group = new THREE.Group();
      group.position.set(worldX, baseY, 0);

      // Tapered tubular steel tower
      const towerGeo = new THREE.CylinderGeometry(rTop, rBot, towerH, 32, 1, false);
      disposables.push(towerGeo);
      const tower = new THREE.Mesh(towerGeo, towerMat);
      tower.position.set(0, towerH * 0.5, 0);
      tower.castShadow = true;
      tower.receiveShadow = true;
      group.add(tower);

      // Subtle concrete dike collar grounding the base
      const foundGeo = new THREE.CylinderGeometry(rBot * 1.03, rBot * 1.08, rBot * 0.16, 28);
      disposables.push(foundGeo);
      const foundation = new THREE.Mesh(foundGeo, foundationMat);
      foundation.position.set(0, rBot * 0.06, 0);
      foundation.receiveShadow = true;
      group.add(foundation);

      // Nacelle assembly facing viewer + slight yaw/tilt matching hero photo perspective
      const head = new THREE.Group();
      head.position.set(0, towerH, 0);
      head.rotation.order = "YXZ";
      head.rotation.y = spec.yaw;
      head.rotation.x = spec.tilt;
      group.add(head);

      // Slightly rounded rear nacelle body behind the rotor shaft
      const nacelleLen = hubR * 2.55;
      const nacelleGeo = new THREE.CapsuleGeometry(hubR * 0.72, nacelleLen * 0.55, 8, 20);
      disposables.push(nacelleGeo);
      const nacelle = new THREE.Mesh(nacelleGeo, nacelleMat);
      nacelle.rotation.x = Math.PI / 2;
      nacelle.position.set(0, hubR * 0.04, -nacelleLen * 0.34);
      nacelle.castShadow = true;
      nacelle.receiveShadow = true;
      head.add(nacelle);

      // Dark transition ring between nacelle and spinner cone
      const ringGeo = new THREE.CylinderGeometry(hubR * 0.88, hubR * 0.96, hubR * 0.24, 24);
      disposables.push(ringGeo);
      const ring = new THREE.Mesh(ringGeo, collarMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.set(0, 0, hubR * 0.52);
      head.add(ring);

      // Rotating hub + 3 lofted airfoil blades
      const rotor = new THREE.Group();
      rotor.position.set(0, 0, hubR * 0.64);
      rotor.rotation.z = spec.phase;
      head.add(rotor);

      // Aerodynamic ogive spinner nose cone (LatheGeometry along +Z)
      const lathePts: THREE.Vector2[] = [];
      const coneLen = hubR * 2.25;
      for (let i = 0; i <= 14; i++) {
        const s = i / 14; // 0 = rear base, 1 = nose tip
        const rad = hubR * Math.pow(Math.max(0.001, 1 - Math.pow(s, 1.55)), 0.58);
        const z = s * coneLen - hubR * 0.14;
        lathePts.push(new THREE.Vector2(i === 14 ? 0.0 : rad, z));
      }
      const spinnerGeo = new THREE.LatheGeometry(lathePts, 28);
      spinnerGeo.rotateX(Math.PI / 2); // align +Y lathe axis to +Z forward
      disposables.push(spinnerGeo);
      const spinner = new THREE.Mesh(spinnerGeo, spinnerMat);
      spinner.castShadow = true;
      spinner.receiveShadow = true;
      rotor.add(spinner);

      // 3 sculpted NACA airfoil blades with slight upwind cone tilt (clear of tower)
      const bladeGeo = createAirfoilBladeGeometry(bladeLen);
      disposables.push(bladeGeo);

      for (let b = 0; b < 3; b++) {
        const arm = new THREE.Group();
        arm.rotation.z = (b * Math.PI * 2) / 3;

        const blade = new THREE.Mesh(bladeGeo, bladeMat);
        // Embed root cleanly into spinner cone, tilt slightly forward (+Z) away from tower
        blade.position.set(0, hubR * 0.36, hubR * 0.25);
        blade.rotation.x = THREE.MathUtils.degToRad(3.2);
        blade.castShadow = true;
        blade.receiveShadow = true;

        arm.add(blade);
        rotor.add(arm);
      }

      scene.add(group);
      turbines.push({ group, rotor, speed: spec.speed, phase: spec.phase });
    }

    const resize = () => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      renderer.setPixelRatio(dpr);
      renderer.setSize(rect.width, rect.height, false);
      camera.aspect = 16 / 9;
      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
    };

    resize();

    const ro = new ResizeObserver(() => resize());
    ro.observe(container);

    // Pause animation when off-screen or tab is backgrounded
    let inViewport = true;
    let docVisible = typeof document !== "undefined" ? !document.hidden : true;
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      if (!inViewport || !docVisible) {
        rafId = 0;
        return;
      }
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      for (const t of turbines) {
        t.rotor.rotation.z -= t.speed * dt; // clockwise smooth continuous rotation
      }
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (prefersReduced || rafId !== 0 || !inViewport || !docVisible) return;
      lastTime = performance.now();
      rafId = requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      if (rafId !== 0) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        inViewport = entries.some((e) => e.isIntersecting);
        if (inViewport) startLoop();
        else stopLoop();
      },
      { threshold: 0.01 }
    );
    io.observe(container);

    const onVisibilityChange = () => {
      docVisible = !document.hidden;
      if (docVisible) startLoop();
      else stopLoop();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    if (prefersReduced) {
      renderer.render(scene, camera);
    } else {
      startLoop();
    }

    return () => {
      stopLoop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      for (const d of disposables) d.dispose();
      renderer.dispose();
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="h-full w-full pointer-events-none select-none"
    />
  );
}
