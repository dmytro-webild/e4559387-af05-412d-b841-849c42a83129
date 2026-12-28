import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { MarchingCubes } from "three/examples/jsm/objects/MarchingCubes.js";
import type { MotionValue } from "motion/react";
import ModelErrorBoundary from "@/components/kit/ModelErrorBoundary";
import { canUseWebGL, createRenderer, releaseRenderer } from "@/components/kit/webgl";

type FloatingGlassToothProps = {
  scrollProgress?: MotionValue<number>;
  className?: string;
};

function smin(a: number, b: number, k: number): number {
  const h = Math.max(k - Math.abs(a - b), 0.0) / k;
  return Math.min(a, b) - h * h * k * 0.25;
}

function smax(a: number, b: number, k: number): number {
  return -smin(-a, -b, k);
}

function sdCapsule(
  px: number,
  py: number,
  pz: number,
  ax: number,
  ay: number,
  az: number,
  bx: number,
  by: number,
  bz: number,
  ra: number,
  rb: number
): number {
  const pax = px - ax;
  const pay = py - ay;
  const paz = pz - az;
  const bax = bx - ax;
  const bay = by - ay;
  const baz = bz - az;
  const baDot = bax * bax + bay * bay + baz * baz;
  const h = Math.min(1, Math.max(0, (pax * bax + pay * bay + paz * baz) / baDot));
  const dx = pax - bax * h;
  const dy = pay - bay * h;
  const dz = paz - baz * h;
  const r = ra + (rb - ra) * h;
  return Math.sqrt(dx * dx + dy * dy + dz * dz) - r;
}

function sdRoundBox(
  px: number,
  py: number,
  pz: number,
  bx: number,
  by: number,
  bz: number,
  r: number
): number {
  const qx = Math.abs(px) - bx;
  const qy = Math.abs(py) - by;
  const qz = Math.abs(pz) - bz;
  const mx = Math.max(qx, 0);
  const my = Math.max(qy, 0);
  const mz = Math.max(qz, 0);
  return Math.sqrt(mx * mx + my * my + mz * mz) + Math.min(Math.max(qx, Math.max(qy, qz)), 0) - r;
}

function sdSphere(px: number, py: number, pz: number, cx: number, cy: number, cz: number, r: number): number {
  const dx = px - cx;
  const dy = py - cy;
  const dz = pz - cz;
  return Math.sqrt(dx * dx + dy * dy + dz * dz) - r;
}

/**
 * Signed distance field of an anatomical stylized molar:
 * wide rounded crown with 4 smooth cusps + central occlusal valley,
 * tapered cervical neck, and two gently curved bifurcated roots.
 */
function toothSDF(x: number, y: number, z: number): number {
  // Subtle flare widening toward the crown top
  const crownT = Math.min(1, Math.max(0, (y - 0.05) / 0.52));
  const flare = 1.0 - 0.14 * crownT;
  const pz = z * 1.16;

  // Main rounded crown body
  const crownCore = sdRoundBox(x * flare, y - 0.28, pz * flare, 0.23, 0.17, 0.16, 0.17);

  // Four subtle cusps crowning the upper surface
  const cuspFL = sdSphere(x, y, pz, -0.2, 0.42, 0.13, 0.185);
  const cuspFR = sdSphere(x, y, pz, 0.2, 0.42, 0.13, 0.185);
  const cuspBL = sdSphere(x, y, pz, -0.2, 0.4, -0.13, 0.175);
  const cuspBR = sdSphere(x, y, pz, 0.2, 0.4, -0.13, 0.175);

  let crown = smin(crownCore, cuspFL, 0.14);
  crown = smin(crown, cuspFR, 0.14);
  crown = smin(crown, cuspBL, 0.14);
  crown = smin(crown, cuspBR, 0.14);

  // Soft concave occlusal valley between left and right cusps
  const groove = sdSphere(x * 1.15, y, pz * 0.85, 0, 0.62, 0, 0.21);
  crown = smax(crown, -groove, 0.09);

  // Subtle vertical buccal dimple in the crown front/back center
  const frontIndent = sdCapsule(x, y, pz, 0, 0.16, 0.37, 0, 0.48, 0.37, 0.11, 0.14);
  const backIndent = sdCapsule(x, y, pz, 0, 0.16, -0.37, 0, 0.48, -0.37, 0.11, 0.14);
  crown = smax(crown, -frontIndent, 0.07);
  crown = smax(crown, -backIndent, 0.07);

  // Upper cervical waist bridging crown into roots
  const neck = sdRoundBox(x, y - 0.01, pz, 0.17, 0.13, 0.12, 0.14);
  let body = smin(crown, neck, 0.16);

  // Gracefully curving bifurcated roots (left & right mirrored)
  const sx = Math.abs(x);
  const rootUpper = sdCapsule(sx, y, pz, 0.165, 0.08, 0, 0.245, -0.32, 0, 0.165, 0.128);
  const rootLower = sdCapsule(sx, y, pz, 0.245, -0.32, 0, 0.2, -0.7, 0, 0.128, 0.068);
  const root = smin(rootUpper, rootLower, 0.14);

  body = smin(body, root, 0.13);

  // Clean arch negative space carving cleanly between the two roots
  const furcation = sdCapsule(x, y, pz * 0.55, 0, -0.14, 0, 0, -0.95, 0, 0.105, 0.185);
  body = smax(body, -furcation, 0.065);

  return body;
}

function buildToothGeometry(): THREE.BufferGeometry {
  const resolution = 48;
  const tempMat = new THREE.MeshBasicMaterial();
  const mc = new MarchingCubes(resolution, tempMat, false, false, 110000);
  mc.isolation = 0.0;

  const size = mc.size;
  const size2 = size * size;
  const half = size / 2;
  const field = mc.field;

  for (let z = 1; z < size - 1; z++) {
    const zOff = z * size2;
    const fz = ((z - half) / half) * 0.96;
    for (let y = 1; y < size - 1; y++) {
      const yOff = zOff + y * size;
      const fy = ((y - half) / half) * 0.96;
      for (let x = 1; x < size - 1; x++) {
        const fx = ((x - half) / half) * 0.96;
        // MarchingCubes assumes inside > isolation, so negate SDF.
        field[yOff + x] = -toothSDF(fx, fy, fz);
      }
    }
  }

  mc.update();

  const count = mc.count;
  const srcPos = mc.geometry.getAttribute("position") as THREE.BufferAttribute;
  const srcNorm = mc.geometry.getAttribute("normal") as THREE.BufferAttribute;

  const positions = new Float32Array(count * 3);
  const normals = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    const px = srcPos.getX(i);
    const py = srcPos.getY(i);
    const pz = srcPos.getZ(i);
    positions[i * 3] = px;
    positions[i * 3 + 1] = py;
    positions[i * 3 + 2] = pz;

    const nx = srcNorm.getX(i);
    const ny = srcNorm.getY(i);
    const nz = srcNorm.getZ(i);
    const len = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
    normals[i * 3] = nx / len;
    normals[i * 3 + 1] = ny / len;
    normals[i * 3 + 2] = nz / len;
  }

  mc.geometry.dispose();
  tempMat.dispose();

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("normal", new THREE.BufferAttribute(normals, 3));
  geo.computeBoundingSphere();
  return geo;
}

const TOOTH_VERTEX = /* glsl */ `
  varying vec3 vNormalView;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;
  varying vec3 vLocalNormal;

  void main() {
    vLocalPos = position;
    vLocalNormal = normalize(normal);
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPosition.xyz;
    vNormalView = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const TOOTH_FRAGMENT = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormalView;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;
  varying vec3 vLocalNormal;

  void main() {
    vec3 N = normalize(vNormalView);
    vec3 V = normalize(vViewPos);
    float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);
    float edge = max(1.0 - ndotv, 0.0001);
    float fresnel = pow(edge, 2.15);
    float sharpRim = pow(edge, 4.4);

    // Subtle vertical glass ribs / internal caustic sheen
    float waveA = sin(vLocalPos.x * 16.0 + vLocalPos.y * 5.0 + uTime * 0.55) * 0.5 + 0.5;
    float waveB = sin(vLocalPos.y * 12.0 - vLocalPos.z * 11.0 - uTime * 0.42) * 0.5 + 0.5;
    float caustic = pow(max(waveA * waveB, 0.0001), 2.2) * 0.55;

    // Gentle upward enamel glow bias (brighter crown, deeper translucent roots)
    float heightGrad = smoothstep(-0.75, 0.55, vLocalPos.y);

    // Dual crisp studio specular reflections for glass realism
    vec3 L1 = normalize(vec3(-0.65, 0.85, 0.8));
    vec3 H1 = normalize(L1 + V);
    float spec1 = pow(max(dot(N, H1), 0.0), 48.0);

    vec3 L2 = normalize(vec3(0.75, -0.25, 0.6));
    vec3 H2 = normalize(L2 + V);
    float spec2 = pow(max(dot(N, H2), 0.0), 22.0) * 0.45;

    // Soft glowing dental palette matching deep navy, teal, ice-blue & crisp white
    vec3 deepTeal = vec3(0.06, 0.34, 0.52);
    vec3 azureMid = vec3(0.16, 0.64, 0.88);
    vec3 iceRim = vec3(0.68, 0.93, 1.0);
    vec3 pureWhite = vec3(0.96, 0.99, 1.0);

    vec3 col = mix(deepTeal, azureMid, heightGrad * 0.65 + fresnel * 0.35);
    col = mix(col, iceRim, fresnel * 0.8 + caustic * 0.35);
    col += pureWhite * (sharpRim * 0.95 + spec1 * 0.95 + spec2 * 0.45);

    // Soft internal contour line emphasis on cusp ridges & crown waist
    float waistGlow = exp(-pow((vLocalPos.y - 0.05) * 4.5, 2.0)) * 0.14;
    col += iceRim * waistGlow;

    float alpha = clamp(0.19 + fresnel * 0.68 + sharpRim * 0.25 + caustic * 0.16 + spec1 * 0.4, 0.16, 0.94);

    gl_FragColor = vec4(col, alpha);
  }
`;

const HALO_VERTEX = /* glsl */ `
  varying vec3 vNormalView;
  varying vec3 vViewPos;

  void main() {
    vec3 expanded = position + normalize(normal) * 0.055;
    vec4 mvPosition = modelViewMatrix * vec4(expanded, 1.0);
    vViewPos = -mvPosition.xyz;
    vNormalView = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const HALO_FRAGMENT = /* glsl */ `
  varying vec3 vNormalView;
  varying vec3 vViewPos;

  void main() {
    vec3 N = normalize(vNormalView);
    vec3 V = normalize(vViewPos);
    float rim = pow(max(1.0 - clamp(abs(dot(N, V)), 0.0, 1.0), 0.0001), 3.0);
    vec3 glow = vec3(0.32, 0.78, 0.98);
    gl_FragColor = vec4(glow, rim * 0.34);
  }
`;

const RING_VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const RING_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uPhase;
  varying vec2 vUv;

  void main() {
    float angle = vUv.x * 6.2831853;
    float pulseA = pow(max(0.5 + 0.5 * sin(angle - uTime * 0.85 + uPhase), 0.0001), 3.0);
    float pulseB = pow(max(0.5 + 0.5 * sin(angle * 2.0 + uTime * 0.45 - uPhase), 0.0001), 5.0);
    float intensity = 0.24 + pulseA * 0.62 + pulseB * 0.38;

    vec3 cyan = vec3(0.36, 0.84, 1.0);
    vec3 white = vec3(0.96, 0.99, 1.0);
    vec3 col = mix(cyan, white, clamp(pulseA * 0.7 + pulseB * 0.5, 0.0, 1.0));
    gl_FragColor = vec4(col, clamp(intensity, 0.0, 0.92));
  }
`;

function ToothSvgFallback({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative flex items-center justify-center ${className ?? ""}`}
    >
      <div
        className="absolute inset-[14%] rounded-full opacity-55 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(72,196,245,0.48) 0%, rgba(23,113,147,0.22) 52%, transparent 78%)",
        }}
      />
      <svg
        viewBox="0 0 360 360"
        fill="none"
        className="relative h-full w-full drop-shadow-[0_0_28px_rgba(72,196,245,0.55)]"
      >
        <defs>
          <linearGradient id="rivauneToothBody" x1="120" y1="60" x2="245" y2="295" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#e8f9ff" stopOpacity="0.88" />
            <stop offset="35%" stopColor="#72d3f7" stopOpacity="0.48" />
            <stop offset="72%" stopColor="#1c7da5" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#7cd9fb" stopOpacity="0.72" />
          </linearGradient>
          <linearGradient id="rivauneToothStroke" x1="115" y1="55" x2="245" y2="295" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
            <stop offset="50%" stopColor="#6ed4ff" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#d9f6ff" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="rivauneOrbit" x1="25" y1="195" x2="335" y2="165" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6ed4ff" stopOpacity="0.15" />
            <stop offset="35%" stopColor="#eaf9ff" stopOpacity="0.95" />
            <stop offset="68%" stopColor="#48c0f2" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        <ellipse
          cx="180"
          cy="192"
          rx="145"
          ry="36"
          transform="rotate(-11 180 192)"
          stroke="url(#rivauneOrbit)"
          strokeWidth="1.6"
        />
        <ellipse
          cx="180"
          cy="202"
          rx="124"
          ry="28"
          transform="rotate(9 180 202)"
          stroke="url(#rivauneOrbit)"
          strokeWidth="1.1"
          opacity="0.7"
        />

        <path
          d="M180 86C165 86 154 74 137 74C108 74 92 98 92 132C92 167 112 187 118 214C125 247 127 288 145 288C159 288 164 252 170 231C173 220 176 216 180 216C184 216 187 220 190 231C196 252 201 288 215 288C233 288 235 247 242 214C248 187 268 167 268 132C268 98 252 74 223 74C206 74 195 86 180 86Z"
          fill="url(#rivauneToothBody)"
          stroke="url(#rivauneToothStroke)"
          strokeWidth="2.4"
        />
        <path
          d="M126 112C136 96 152 92 164 98"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.82"
        />
        <path
          d="M116 146C124 176 138 190 143 220"
          stroke="#d9f6ff"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.55"
        />
        <path
          d="M236 118C244 138 242 158 233 176"
          stroke="#e8f9ff"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.6"
        />
      </svg>
    </div>
  );
}

function ToothCanvas({ scrollProgress, className }: FloatingGlassToothProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(() => !canUseWebGL());

  useEffect(() => {
    if (fallback) return;
    const container = containerRef.current;
    if (!container) return;

    const renderer = createRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    if (!renderer) {
      setFallback(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    const canvas = renderer.domElement;
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.display = "block";
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 30);
    camera.position.set(0, 0.04, 4.75);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const toothGroup = new THREE.Group();
    toothGroup.rotation.set(0.08, -0.22, -0.05);
    rootGroup.add(toothGroup);

    const toothGeo = buildToothGeometry();

    const toothUniforms = { uTime: { value: 0 } };
    const toothMat = new THREE.ShaderMaterial({
      vertexShader: TOOTH_VERTEX,
      fragmentShader: TOOTH_FRAGMENT,
      uniforms: toothUniforms,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const toothMesh = new THREE.Mesh(toothGeo, toothMat);
    toothMesh.scale.setScalar(1.22);
    toothMesh.renderOrder = 2;
    toothGroup.add(toothMesh);

    const haloMat = new THREE.ShaderMaterial({
      vertexShader: HALO_VERTEX,
      fragmentShader: HALO_FRAGMENT,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.FrontSide,
    });
    const haloMesh = new THREE.Mesh(toothGeo, haloMat);
    haloMesh.scale.setScalar(1.22);
    haloMesh.renderOrder = 1;
    toothGroup.add(haloMesh);

    // Subtle deep-teal silhouette backing so the tooth reads crisply over bright daylight glass
    const innerCoreMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(0x0e5e84),
      transparent: true,
      opacity: 0.14,
      depthWrite: false,
    });
    const innerCore = new THREE.Mesh(toothGeo, innerCoreMat);
    innerCore.scale.setScalar(1.13);
    innerCore.renderOrder = 0;
    toothGroup.add(innerCore);

    // Two delicate tilted orbital light rings wrapping around the molar
    const ringGeoA = new THREE.TorusGeometry(1.1, 0.011, 12, 128);
    const ringUniformsA = { uTime: { value: 0 }, uPhase: { value: 0.0 } };
    const ringMatA = new THREE.ShaderMaterial({
      vertexShader: RING_VERTEX,
      fragmentShader: RING_FRAGMENT,
      uniforms: ringUniformsA,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const ringA = new THREE.Mesh(ringGeoA, ringMatA);
    ringA.rotation.set(Math.PI * 0.44, 0.18, -0.2);
    ringA.position.y = -0.06;
    ringA.renderOrder = 3;
    rootGroup.add(ringA);

    const ringGeoB = new THREE.TorusGeometry(1.02, 0.007, 10, 112);
    const ringUniformsB = { uTime: { value: 0 }, uPhase: { value: 2.2 } };
    const ringMatB = new THREE.ShaderMaterial({
      vertexShader: RING_VERTEX,
      fragmentShader: RING_FRAGMENT,
      uniforms: ringUniformsB,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const ringB = new THREE.Mesh(ringGeoB, ringMatB);
    ringB.rotation.set(Math.PI * 0.48, -0.15, 0.17);
    ringB.position.y = -0.16;
    ringB.renderOrder = 3;
    rootGroup.add(ringB);

    // Delicate ambient luminous particles orbiting slowly
    const particleCount = 46;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const theta = (i / particleCount) * Math.PI * 2 + (i % 5) * 0.37;
      const radius = 0.85 + ((i * 17) % 100) / 145;
      const height = (((i * 29) % 100) / 100 - 0.5) * 1.45;
      pPositions[i * 3] = Math.cos(theta) * radius;
      pPositions[i * 3 + 1] = height;
      pPositions[i * 3 + 2] = Math.sin(theta) * radius * 0.85;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));
    const pMat = new THREE.PointsMaterial({
      color: new THREE.Color(0xcff4ff),
      size: 0.032,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(pGeo, pMat);
    rootGroup.add(particles);

    const resize = () => {
      const w = container.clientWidth || 1;
      const h = container.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(container);

    let inView = true;
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries.some((entry) => entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    const pointerTarget = { x: 0, y: 0 };
    const pointerSmooth = { x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      pointerTarget.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerTarget.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (!inView) return;

      const t = clock.getElapsedTime();
      const scroll = scrollProgress ? scrollProgress.get() : 0;

      pointerSmooth.x += (pointerTarget.x - pointerSmooth.x) * 0.04;
      pointerSmooth.y += (pointerTarget.y - pointerSmooth.y) * 0.04;

      toothUniforms.uTime.value = t;
      ringUniformsA.uTime.value = t;
      ringUniformsB.uTime.value = t;

      toothGroup.position.y = Math.sin(t * 0.95) * 0.055;
      toothGroup.rotation.y = -0.2 + Math.sin(t * 0.38) * 0.24 + scroll * Math.PI * 0.8 + pointerSmooth.x * 0.14;
      toothGroup.rotation.x = 0.07 + Math.cos(t * 0.5) * 0.035 + pointerSmooth.y * 0.08;
      toothGroup.rotation.z = -0.04 + Math.sin(t * 0.4) * 0.025;

      ringA.rotation.z = -0.2 + Math.sin(t * 0.32) * 0.06 + scroll * 0.28;
      ringA.rotation.x = Math.PI * 0.44 + pointerSmooth.y * 0.06;
      ringB.rotation.z = 0.17 - Math.cos(t * 0.28) * 0.05 - scroll * 0.22;

      particles.rotation.y = t * 0.08 + scroll * 0.5;
      particles.position.y = Math.sin(t * 0.65) * 0.04;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      ro.disconnect();
      io.disconnect();
      toothGeo.dispose();
      toothMat.dispose();
      haloMat.dispose();
      innerCoreMat.dispose();
      ringGeoA.dispose();
      ringMatA.dispose();
      ringGeoB.dispose();
      ringMatB.dispose();
      pGeo.dispose();
      pMat.dispose();
      releaseRenderer(renderer);
      if (canvas.parentElement === container) {
        container.removeChild(canvas);
      }
    };
  }, [fallback, scrollProgress]);

  if (fallback) {
    return <ToothSvgFallback className={className} />;
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative ${className ?? ""}`}
    >
      {/* Ambient sky-cyan glow cushion so the glass silhouette separates effortlessly from bright clinic glass */}
      <div
        className="pointer-events-none absolute inset-[10%] rounded-full opacity-65 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(72,196,245,0.44) 0%, rgba(23,113,147,0.18) 54%, transparent 78%)",
        }}
      />
      <div ref={containerRef} className="relative h-full w-full" />
    </div>
  );
}

export default function FloatingGlassTooth({
  scrollProgress,
  className,
}: FloatingGlassToothProps) {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  if (reduced) {
    return <ToothSvgFallback className={className} />;
  }

  return (
    <ModelErrorBoundary fallback={<ToothSvgFallback className={className} />}>
      <ToothCanvas scrollProgress={scrollProgress} className={className} />
    </ModelErrorBoundary>
  );
}
