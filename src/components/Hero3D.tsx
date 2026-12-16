"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  Grid,
  OrbitControls,
  RoundedBox,
  Sparkles,
} from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useInView } from "@/hooks/useInView";
import { getDeviceTier } from "@/lib/device";
import FrameLimiter from "@/components/FrameLimiter";

const NODES = [
  { pos: [2.2, 0.8, 0.2] as [number, number, number], r: 0.09, color: "#3B82F6" },
  { pos: [-2.0, 1.3, -0.5] as [number, number, number], r: 0.075, color: "#F59E0B" },
  { pos: [1.5, -1.6, 0.9] as [number, number, number], r: 0.085, color: "#8B5CF6" },
  { pos: [-1.8, -1.1, 0.9] as [number, number, number], r: 0.07, color: "#10B981" },
  { pos: [0.4, 2.3, -0.9] as [number, number, number], r: 0.06, color: "#1BA0B0" },
];

function Core({ low }: { low: boolean }) {
  const group = useRef<THREE.Group>(null);
  const wire = useRef<THREE.Mesh>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (group.current) {
      const targetY = state.pointer.x * 0.25;
      const targetX = -state.pointer.y * 0.18;
      group.current.rotation.y = THREE.MathUtils.lerp(
        group.current.rotation.y,
        targetY + t * 0.05,
        0.04,
      );
      group.current.rotation.x = THREE.MathUtils.lerp(
        group.current.rotation.x,
        targetX,
        0.04,
      );
      group.current.position.y = Math.sin(t * 0.55) * 0.08;
    }
    if (wire.current) {
      wire.current.rotation.y -= delta * 0.15;
      wire.current.rotation.x += delta * 0.08;
    }
    if (ringA.current) ringA.current.rotation.z = t * 0.28;
    if (ringB.current) {
      ringB.current.rotation.z = -t * 0.22;
      ringB.current.rotation.x = Math.sin(t * 0.4) * 0.25;
    }
  });

  const orbiters = useMemo(() => NODES, []);

  return (
    <group ref={group}>
      <mesh>
        <sphereGeometry args={[0.8, 40, 40]} />
        <meshStandardMaterial
          color="#0A2A4A"
          emissive="#1BA0B0"
          emissiveIntensity={0.5}
          roughness={0.22}
          metalness={0.78}
        />
      </mesh>

      <mesh ref={wire} scale={1.55}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial color="#1BA0B0" wireframe transparent opacity={0.42} />
      </mesh>

      <mesh ref={ringA} rotation={[Math.PI / 2.2, 0.2, 0]}>
        <torusGeometry args={[1.95, 0.012, 8, 96]} />
        <meshBasicMaterial color="#1BA0B0" transparent opacity={0.6} />
      </mesh>
      <mesh ref={ringB} rotation={[Math.PI / 3, 0.6, 0]}>
        <torusGeometry args={[2.35, 0.01, 8, 96]} />
        <meshBasicMaterial color="#3B82F6" transparent opacity={0.35} />
      </mesh>

      {orbiters.map((o, i) => (
        <group key={i} position={o.pos}>
          <mesh>
            <sphereGeometry args={[o.r * 2.4, 12, 12]} />
            <meshBasicMaterial color={o.color} transparent opacity={0.16} />
          </mesh>
          <mesh>
            <sphereGeometry args={[o.r, 16, 16]} />
            <meshBasicMaterial color={o.color} />
          </mesh>
        </group>
      ))}

      {!low && (
        <Sparkles
          count={36}
          scale={7}
          size={2}
          speed={0.3}
          color="#1BA0B0"
          opacity={0.65}
        />
      )}
    </group>
  );
}

function DashPanel({
  position,
  rotation,
  accent,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  accent: string;
}) {
  return (
    <Float speed={1.5} rotationIntensity={0.35} floatIntensity={1.1}>
      <group position={position} rotation={rotation}>
        <RoundedBox args={[1.35, 0.95, 0.09]} radius={0.12} smoothness={4}>
          <meshStandardMaterial
            color="#0A2A4A"
            roughness={0.32}
            metalness={0.5}
            emissive="#0A2A4A"
            emissiveIntensity={0.4}
          />
        </RoundedBox>

        <mesh position={[-0.42, 0.28, 0.07]}>
          <boxGeometry args={[0.34, 0.08, 0.03]} />
          <meshBasicMaterial color={accent} />
        </mesh>
        <mesh position={[0.47, 0.28, 0.07]}>
          <sphereGeometry args={[0.045, 12, 12]} />
          <meshBasicMaterial color="#FFFFFF" />
        </mesh>
        <mesh position={[-0.1, 0.06, 0.07]}>
          <boxGeometry args={[0.95, 0.07, 0.03]} />
          <meshBasicMaterial color="#FFFFFF" transparent opacity={0.85} />
        </mesh>
        <mesh position={[-0.22, -0.12, 0.07]}>
          <boxGeometry args={[0.7, 0.06, 0.03]} />
          <meshBasicMaterial color="#8A9BA8" transparent opacity={0.7} />
        </mesh>
        <mesh position={[-0.3, -0.29, 0.07]}>
          <boxGeometry args={[0.55, 0.06, 0.03]} />
          <meshBasicMaterial color={accent} transparent opacity={0.9} />
        </mesh>
      </group>
    </Float>
  );
}

export default function Hero3D() {
  const [ref, inView] = useInView<HTMLDivElement>("120px");
  const low = getDeviceTier() === "low";
  return (
    <div ref={ref} className="h-full w-full">
      <Canvas
        frameloop={!inView ? "never" : low ? "demand" : "always"}
        dpr={low ? 0.7 : [1, 1.5]}
        camera={{ position: [0, 0.5, 7.4], fov: 44 }}
        gl={{ alpha: true, antialias: !low, powerPreference: "high-performance" }}
      >
        {low && inView && <FrameLimiter fps={30} />}
        <ambientLight intensity={0.85} />
        <directionalLight position={[4, 6, 6]} intensity={1.5} color="#FFFFFF" />
        <pointLight position={[5, 4, 4]} intensity={45} color="#1BA0B0" />
        <pointLight position={[-5, -3, -2]} intensity={28} color="#3B82F6" />

        <Core low={low} />

        <DashPanel position={[-2.35, 1.65, 0.9]} rotation={[0.08, 0.35, 0.06]} accent="#1BA0B0" />
        <DashPanel position={[2.35, 0.4, 1.15]} rotation={[-0.05, -0.35, -0.06]} accent="#3B82F6" />
        <DashPanel position={[1.75, -1.75, 0.7]} rotation={[0.12, -0.25, 0.05]} accent="#F59E0B" />

        {!low && (
          <Grid
            position={[0, -2.45, 0]}
            args={[10, 10]}
            cellSize={0.6}
            cellThickness={0.5}
            cellColor="#1BA0B0"
            sectionSize={3}
            sectionThickness={0.75}
            sectionColor="#1BA0B0"
            fadeDistance={15}
            fadeStrength={1.6}
            infiniteGrid
          />
        )}

        <OrbitControls
          makeDefault
          enablePan={false}
          enableZoom={false}
          enableDamping
          dampingFactor={0.08}
          rotateSpeed={0.55}
          autoRotate
          autoRotateSpeed={0.6}
          minPolarAngle={Math.PI / 2.9}
          maxPolarAngle={Math.PI / 1.7}
        />
      </Canvas>
    </div>
  );
}
