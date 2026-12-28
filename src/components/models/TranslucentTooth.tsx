import * as THREE from "three";
import { useParts } from "@/components/kit/codeModel";

const TAU = Math.PI * 2;

const superellipseRadius = (theta: number, power = 2.55) => {
  const c = Math.abs(Math.cos(theta));
  const s = Math.abs(Math.sin(theta));
  return 1 / Math.pow(Math.pow(c, power) + Math.pow(s, power), 1 / power);
};

const computeNormalsAndFix = (geometry: THREE.BufferGeometry) => {
  geometry.computeVertexNormals();
  return geometry;
};

const buildCrownGeometry = (radialSegs = 72, heightSegs = 40): THREE.BufferGeometry => {
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const rimV = 0.72;
  const rRim = 0.56 + 0.25 * Math.sin(Math.pow(1, 0.78) * Math.PI * 0.84);
  const yRim = -0.05 + 1.06 * Math.pow(1, 0.92);

  for (let j = 0; j <= heightSegs; j++) {
    const v = j / heightSegs;
    let rBase: number;
    let yBase: number;

    if (v <= rimV) {
      const t = v / rimV;
      rBase = 0.56 + 0.25 * Math.sin(Math.pow(t, 0.78) * Math.PI * 0.84);
      yBase = -0.05 + 1.06 * Math.pow(t, 0.92);
    } else {
      const t = (v - rimV) / (1 - rimV);
      rBase = rRim * Math.cos(t * Math.PI * 0.5);
      yBase = yRim + 0.045 * Math.sin(t * Math.PI) - 0.14 * Math.pow(t, 1.35);
    }

    const squareMix = 0.16 + 0.44 * Math.sin(Math.min(1, v / 0.82) * Math.PI);
    const cuspEnv = Math.exp(-Math.pow((v - 0.74) / 0.17, 2));
    const grooveEnv = Math.exp(-Math.pow((v - 0.88) / 0.12, 2));

    for (let i = 0; i <= radialSegs; i++) {
      const u = i / radialSegs;
      const theta = u * TAU;

      const sq = superellipseRadius(theta, 2.55);
      const shapeFactor = THREE.MathUtils.lerp(1, sq, squareMix);
      const cuspWave = 0.5 * (1 - Math.cos(4 * theta));
      const asymmetry = 1 + 0.1 * Math.sin(theta) + 0.03 * Math.cos(theta * 2);

      const radialMod = 1 + 0.055 * cuspEnv * cuspWave;
      const r = rBase * shapeFactor * radialMod;

      const x = Math.cos(theta) * r * 1.07;
      const z = Math.sin(theta) * r * 0.95;

      const cuspHeight = cuspEnv * (0.21 * cuspWave + 0.03) * asymmetry;
      const fossaDip = grooveEnv * 0.045 * (1 - cuspWave);
      const y = yBase + cuspHeight - fossaDip;

      positions.push(x, y, z);
      uvs.push(u, v);
    }
  }

  const row = radialSegs + 1;
  for (let j = 0; j < heightSegs; j++) {
    for (let i = 0; i < radialSegs; i++) {
      const p0 = j * row + i;
      const p1 = p0 + 1;
      const p2 = p0 + row;
      const p3 = p2 + 1;
      // Outward winding when theta runs +X -> +Z and v runs +Y
      indices.push(p0, p2, p1);
      indices.push(p1, p2, p3);
    }
  }

  // Close the bottom collar cap inside the root junction so the crown is watertight
  const bottomCenterIndex = positions.length / 3;
  positions.push(0, -0.05, 0);
  uvs.push(0.5, 0);
  for (let i = 0; i < radialSegs; i++) {
    indices.push(bottomCenterIndex, i, i + 1);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  return computeNormalsAndFix(geometry);
};

const buildRootGeometry = (side: 1 | -1, radialSegs = 40, heightSegs = 28): THREE.BufferGeometry => {
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let j = 0; j <= heightSegs; j++) {
    const t = j / heightSegs;
    const cx = side * (0.24 + 0.16 * Math.sin(t * Math.PI * 0.62) + 0.04 * t);
    const cz = -0.03 * side * t + 0.035 * Math.sin(t * Math.PI);
    const cy = 0.18 - 1.42 * t;

    const tip = Math.sqrt(Math.max(0, 1 - Math.pow(t, 2.55)));
    const rBase = (0.315 - 0.055 * t) * tip;
    const rx = rBase * 0.86;
    const rz = rBase * 1.12;

    for (let i = 0; i <= radialSegs; i++) {
      const u = i / radialSegs;
      const theta = u * TAU;
      const flute = 1 - 0.04 * Math.pow(Math.cos(theta), 2) * (1 - t);
      const x = cx + Math.cos(theta) * rx * flute;
      const z = cz + Math.sin(theta) * rz * flute;
      positions.push(x, cy, z);
      uvs.push(u, t);
    }
  }

  const row = radialSegs + 1;
  for (let j = 0; j < heightSegs; j++) {
    for (let i = 0; i < radialSegs; i++) {
      const p0 = j * row + i;
      const p1 = p0 + 1;
      const p2 = p0 + row;
      const p3 = p2 + 1;
      // Outward winding when theta runs +X -> +Z and t runs -Y
      indices.push(p0, p1, p2);
      indices.push(p1, p3, p2);
    }
  }

  // Close top cap inside the crown
  const topCenterIndex = positions.length / 3;
  positions.push(side * 0.24, 0.18, 0);
  uvs.push(0.5, 0);
  for (let i = 0; i < radialSegs; i++) {
    indices.push(topCenterIndex, i + 1, i);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  return computeNormalsAndFix(geometry);
};

export default function TranslucentTooth() {
  const parts = useParts(() => {
    const enamel = new THREE.MeshPhysicalMaterial({
      name: "enamel",
      color: new THREE.Color("#f0f7fb"),
      emissive: new THREE.Color("#177193"),
      emissiveIntensity: 0.08,
      roughness: 0.14,
      metalness: 0.04,
      clearcoat: 1,
      clearcoatRoughness: 0.06,
      sheen: 0.65,
      sheenRoughness: 0.35,
      sheenColor: new THREE.Color("#7ac8e0"),
      iridescence: 0.42,
      iridescenceIOR: 1.38,
      reflectivity: 0.92,
      transparent: true,
      opacity: 0.64,
      depthWrite: true,
      envMapIntensity: 1.35,
    });

    const core = new THREE.MeshPhysicalMaterial({
      name: "enamel-core",
      color: new THREE.Color("#c8e6f4"),
      emissive: new THREE.Color("#177193"),
      emissiveIntensity: 0.24,
      roughness: 0.28,
      metalness: 0.05,
      clearcoat: 0.6,
      clearcoatRoughness: 0.18,
      transparent: true,
      opacity: 0.32,
      depthWrite: false,
      envMapIntensity: 1.0,
    });

    const crown = buildCrownGeometry(72, 40);
    const rootLeft = buildRootGeometry(-1, 40, 28);
    const rootRight = buildRootGeometry(1, 40, 28);

    return {
      enamel,
      core,
      crown,
      rootLeft,
      rootRight,
    };
  }, []);

  return (
    <group name="translucent-tooth" rotation={[0.08, -0.34, 0.06]}>
      <group name="part-outer-shell">
        <mesh
          name="tooth-crown"
          geometry={parts.crown}
          material={parts.enamel}
          renderOrder={2}
        />
        <mesh
          name="tooth-root-left"
          geometry={parts.rootLeft}
          material={parts.enamel}
          renderOrder={2}
        />
        <mesh
          name="tooth-root-right"
          geometry={parts.rootRight}
          material={parts.enamel}
          renderOrder={2}
        />
      </group>
      <group name="part-inner-core" position={[0, 0.06, 0]} scale={[0.64, 0.66, 0.64]}>
        <mesh
          name="tooth-core-crown"
          geometry={parts.crown}
          material={parts.core}
          renderOrder={1}
        />
      </group>
    </group>
  );
}
