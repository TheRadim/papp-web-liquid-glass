"use client";

import { Environment, OrbitControls, useGLTF } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import type { ThreeEvent } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { Box3, Group, Material, Mesh, MeshStandardMaterial, Object3D, Vector3 } from "three";
import { withBasePath } from "@/lib/site/basePath";

export type SensorPartName = "base" | "lid" | "core";

interface PartSnapshot {
  position: Vector3;
  rotation: { x: number; y: number; z: number };
}

interface SensorSceneProps {
  activePart: SensorPartName | null;
  progress: number;
  onPartHover: (part: SensorPartName | null) => void;
}

export default function SensorScene({ activePart, progress, onPartHover }: SensorSceneProps) {
  return (
    <Canvas
      className="sensor-product-lab__canvas"
      camera={{ position: [3.2, 2.35, 4.4], fov: 38 }}
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      shadows
    >
      <ambientLight intensity={0.58} />
      <hemisphereLight args={["#ffffff", "#dce8ef", 1.05]} />
      <directionalLight
        castShadow
        position={[3, 5, 4]}
        intensity={1.8}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.0002}
      />
      <SensorCameraSetup />
      <SensorModel activePart={activePart} progress={progress} onPartHover={onPartHover} />
      {/* Self-hosted: if this file fails to load, the whole page fails with it. */}
      <Environment files={withBasePath("/models/sensor/studio-light.hdr")} environmentIntensity={0.24} />
      <OrbitControls
        enableDamping
        enablePan={false}
        enableZoom={false}
        dampingFactor={0.08}
        rotateSpeed={0.5}
        minDistance={2.1}
        maxDistance={6.5}
        minPolarAngle={0}
        maxPolarAngle={Math.PI}
      />
    </Canvas>
  );
}

function SensorCameraSetup() {
  const { camera } = useThree();

  useEffect(() => {
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
  }, [camera]);

  return null;
}

function cloneMaterial(material: Material | Material[]) {
  return Array.isArray(material) ? material.map((item) => item.clone()) : material.clone();
}

function eachMaterial(material: Material | Material[], callback: (material: Material) => void) {
  if (Array.isArray(material)) {
    material.forEach(callback);
    return;
  }

  callback(material);
}

function getSensorPartFromObject(object: Object3D): SensorPartName | null {
  let current: Object3D | null = object;

  while (current) {
    const name = current.name.toLowerCase();

    if (name.includes("base")) return "base";
    if (name.includes("lid")) return "core";
    if (name.includes("perry") || name.includes("core")) return "core";

    current = current.parent;
  }

  return null;
}

function SensorModel({ activePart, progress, onPartHover }: SensorSceneProps) {
  const gltf = useGLTF(withBasePath("/models/sensor/parking-sensor.glb"));
  const groupRef = useRef<Group>(null);
  const parts = useRef<Partial<Record<SensorPartName, Object3D>>>({});
  const snapshots = useRef(new Map<Object3D, PartSnapshot>());
  const smoothedOpen = useRef(0);
  const hoveredModelPart = useRef<SensorPartName | null>(null);

  const scene = useMemo(() => {
    const clone = gltf.scene.clone(true) as Group;
    const box = new Box3().setFromObject(clone);
    const center = box.getCenter(new Vector3());
    const size = box.getSize(new Vector3());
    const maxAxis = Math.max(size.x, size.y, size.z) || 1;
    const normalized = new Group();

    clone.position.sub(center);
    normalized.add(clone);
    normalized.scale.setScalar(1.8 / maxAxis);
    normalized.rotation.set(0, -0.58, 0.03);

    normalized.traverse((object) => {
      if (!(object instanceof Mesh)) return;

      object.material = cloneMaterial(object.material);
      object.castShadow = true;
      object.receiveShadow = true;

      eachMaterial(object.material, (material) => {
        const standard = material as MeshStandardMaterial;
        standard.transparent = false;
        standard.opacity = 1;
        standard.depthWrite = true;
        standard.emissiveIntensity = 0;
        // Every part uses the same mid grey. glTF defaults to fully metallic, which
        // rendered almost black under the soft studio lighting, so use a matte finish.
        standard.color.set("#696969");
        standard.metalness = 0.05;
        standard.roughness = 0.62;
      });
    });

    return normalized;
  }, [gltf.scene]);

  useEffect(() => {
    const nextParts: Partial<Record<SensorPartName, Object3D>> = {};
    const nextSnapshots = new Map<Object3D, PartSnapshot>();

    scene.traverse((object) => {
      const name = object.name.toLowerCase();

      if (name.includes("base")) nextParts.base = object;
      if (name.includes("lid")) nextParts.lid = object;
      if (name.includes("perry") || name.includes("core")) nextParts.core = object;
    });

    Object.values(nextParts).forEach((part) => {
      if (!part) return;
      nextSnapshots.set(part, {
        position: part.position.clone(),
        rotation: { x: part.rotation.x, y: part.rotation.y, z: part.rotation.z }
      });
    });

    parts.current = nextParts;
    snapshots.current = nextSnapshots;

  }, [scene]);

  useFrame((_, delta) => {
    const targetOpen = Math.min(1, Math.max(0, progress * 1.08));
    smoothedOpen.current += (targetOpen - smoothedOpen.current) * Math.min(1, delta * 5);
    const eased = smoothedOpen.current * smoothedOpen.current * (3 - 2 * smoothedOpen.current);
    // The imported model's parent rotates local -Z onto the vertical Y axis.
    // Both meshes keep their assembled offset and lift as one sealed core.
    for (const part of [parts.current.core, parts.current.lid]) {
      if (!part) continue;
      const snapshot = snapshots.current.get(part);
      if (snapshot) part.position.z = snapshot.position.z - eased * 0.075;
    }

    (["base", "core", "lid"] as SensorPartName[]).forEach((partName) => {
      const publicPart = partName === "lid" ? "core" : partName;
      parts.current[partName]?.traverse((object) => {
        if (!(object instanceof Mesh)) return;
        eachMaterial(object.material, (material) => {
          const standard = material as MeshStandardMaterial;
          if (!standard.emissive) return;
          standard.opacity = 1;
          standard.transparent = false;
          standard.emissive.set("#47b2e4");
          const intensity = activePart === publicPart ? 0.12 : 0;
          standard.emissiveIntensity += (intensity - standard.emissiveIntensity) * Math.min(1, delta * 5.5);
        });
      });
    });
  });

  function handlePointerOver(event: ThreeEvent<PointerEvent>) {
    const part = getSensorPartFromObject(event.object);

    if (!part) {
      return;
    }

    event.stopPropagation();
    if (hoveredModelPart.current !== part) {
      hoveredModelPart.current = part;
      onPartHover(part);
    }
  }

  function handlePointerOut(event: ThreeEvent<PointerEvent>) {
    if (!getSensorPartFromObject(event.object)) {
      return;
    }

    const stillOverSensorPart = event.intersections.some((hit) => hit.object !== event.object && getSensorPartFromObject(hit.object));

    if (stillOverSensorPart) {
      return;
    }

    event.stopPropagation();
    hoveredModelPart.current = null;
    onPartHover(null);
  }

  return (
    <group ref={groupRef} position={[0, -0.22, 0]} onPointerOver={handlePointerOver} onPointerMove={handlePointerOver} onPointerOut={handlePointerOut}>
      <primitive object={scene} />
    </group>
  );
}

useGLTF.preload(withBasePath("/models/sensor/parking-sensor.glb"));
