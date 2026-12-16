"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Line, Sparkles } from "@react-three/drei";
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

const ROUTES = [
  { lat: 31.52, lon: 74.35, color: "#1BA0B0" },
  { lat: 33.68, lon: 73.05, color: "#3B82F6" },
  { lat: 25.2, lon: 55.27, color: "#8B5CF6" },
  { lat: 51.5, lon: -0.12, color: "#F59E0B" },
  { lat: 40.71, lon: -74.0, color: "#10B981" },
];

function Globe() {
  const group = useRef<THREE.Group>(null);
  const pulse = useRef<THREE.Mesh>(null);
  const markerPos = useMemo(() => latLonToVec3(24.86, 67.0, 1.62), []);

  const arcs = useMemo(() => {
    const start = latLonToVec3(24.86, 67.0, 1.62);
    return ROUTES.map((c) => {
      const end = latLonToVec3(c.lat, c.lon, 1.62);
      const mid = start.clone().add(end).multiplyScalar(0.5);
      const dist = start.distanceTo(end);
      mid.normalize().multiplyScalar(1.62 * (1 + dist * 0.3));
      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      return { points: curve.getPoints(32), end, color: c.color };
    });
  }, []);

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
        <sphereGeometry args={[1.58, 40, 40]} />
        <meshStandardMaterial
          color="#0A2A4A"
          emissive="#1BA0B0"
          emissiveIntensity={0.25}
          roughness={0.4}
          metalness={0.35}
          transparent
          opacity={0.9}
        />
      </mesh>
      <mesh scale={1.01}>
        <sphereGeometry args={[1.58, 24, 16]} />
        <meshBasicMaterial color="#1BA0B0" wireframe transparent opacity={0.4} />
      </mesh>

      {[0, 1, 2].map((i) => (
        <mesh key={i} rotation={[Math.PI / 2 + (i - 1) * 0.55, 0, i * 0.4]}>
          <torusGeometry args={[1.72 + i * 0.14, 0.008, 6, 72]} />
          <meshBasicMaterial
            color={["#1BA0B0", "#3B82F6", "#8B5CF6"][i]}
            transparent
            opacity={0.6}
          />
        </mesh>
      ))}

      {arcs.map((a, i) => (
        <group key={i}>
          <Line
            points={a.points}
            color={a.color}
            lineWidth={1.2}
            transparent
            opacity={0.6}
          />
          <mesh position={a.end}>
            <sphereGeometry args={[0.042, 12, 12]} />
            <meshBasicMaterial color={a.color} />
          </mesh>
        </group>
      ))}

      <group position={markerPos}>
        <mesh>
          <sphereGeometry args={[0.07, 16, 16]} />
          <meshBasicMaterial color="#FFFFFF" />
        </mesh>
        <mesh ref={pulse}>
          <sphereGeometry args={[0.15, 16, 16]} />
          <meshBasicMaterial color="#F59E0B" transparent opacity={0.45} />
        </mesh>
        <pointLight intensity={7} color="#F59E0B" distance={2.5} />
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
          camera={{ position: [0, 0.7, 4.8], fov: 42 }}
          gl={{ alpha: true, antialias: !low, powerPreference: "high-performance" }}
        >
          {low && inView && <FrameLimiter fps={30} />}
          <ambientLight intensity={0.75} />
          <directionalLight position={[3, 4, 4]} intensity={1.2} color="#FFFFFF" />
          <pointLight position={[3, 3, 4]} intensity={24} color="#1BA0B0" />
          <pointLight position={[-4, -2, -3]} intensity={14} color="#3B82F6" />
          <Globe />
          {!low && (
            <Sparkles
              count={24}
              scale={5.5}
              size={1.8}
              speed={0.25}
              color="#1BA0B0"
              opacity={0.7}
            />
          )}
        </Canvas>
      )}
    </div>
  );
}
