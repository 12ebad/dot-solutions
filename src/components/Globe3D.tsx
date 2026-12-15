"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useInView } from "@/hooks/useInView";
import { getDeviceTier } from "@/lib/device";
import FrameLimiter from "@/components/FrameLimiter";

function latLonToVec3(lat: number, lon: number, r: number) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta),
  );
}

function Globe() {
  const group = useRef<THREE.Group>(null);
  const pulse = useRef<THREE.Mesh>(null);
  const markerPos = useMemo(() => latLonToVec3(24.86, 67.0, 1.62), []);

  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.16;
    }
    if (pulse.current) {
      const s = 1 + Math.sin(state.clock.elapsedTime * 2.4) * 0.45;
      pulse.current.scale.setScalar(s);
      const mat = pulse.current.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.38 - Math.sin(state.clock.elapsedTime * 2.4) * 0.18;
    }
  });

  return (
    <group ref={group} rotation={[0.25, 0, 0.1]}>
      <mesh>
        <sphereGeometry args={[1.58, 32, 32]} />
        <meshStandardMaterial
          color="#071a2b"
          emissive="#082f49"
          emissiveIntensity={0.65}
          roughness={0.4}
          metalness={0.35}
          transparent
          opacity={0.88}
        />
      </mesh>
      <mesh scale={1.01}>
        <sphereGeometry args={[1.58, 20, 14]} />
        <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.2} />
      </mesh>

      {[0, 1, 2].map((i) => (
        <mesh key={i} rotation={[Math.PI / 2 + (i - 1) * 0.55, 0, i * 0.4]}>
          <torusGeometry args={[1.72 + i * 0.14, 0.008, 6, 72]} />
          <meshBasicMaterial color="#22d3ee" transparent opacity={0.32} />
        </mesh>
      ))}

      <group position={markerPos}>
        <mesh>
          <sphereGeometry args={[0.06, 16, 16]} />
          <meshBasicMaterial color="#a5f3fc" />
        </mesh>
        <mesh ref={pulse}>
          <sphereGeometry args={[0.15, 16, 16]} />
          <meshBasicMaterial color="#22d3ee" transparent opacity={0.35} />
        </mesh>
        <pointLight intensity={7} color="#22d3ee" distance={2.5} />
      </group>
    </group>
  );
}

export default function Globe3D() {
  const [ref, inView, seen] = useInView<HTMLDivElement>("120px");
  const low = getDeviceTier() === "low";
  return (
    <div ref={ref} className="h-full w-full">
      {seen && (
        <Canvas
          frameloop={!inView ? "never" : low ? "demand" : "always"}
          dpr={low ? 0.75 : [1, 1.5]}
          camera={{ position: [0, 0.7, 4.6], fov: 42 }}
          gl={{ alpha: true, antialias: !low, powerPreference: "high-performance" }}
        >
          {low && inView && <FrameLimiter fps={30} />}
          <ambientLight intensity={0.6} />
          <pointLight position={[3, 3, 4]} intensity={24} color="#22d3ee" />
          <pointLight position={[-4, -2, -3]} intensity={14} color="#0ea5e9" />
          <Globe />
          {!low && (
            <Sparkles count={24} scale={5.5} size={1.8} speed={0.25} color="#22d3ee" opacity={0.5} />
          )}
        </Canvas>
      )}
    </div>
  );
}
