"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Grid, OrbitControls, Sparkles } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useInView } from "@/hooks/useInView";
import { getDeviceTier } from "@/lib/device";
import FrameLimiter from "@/components/FrameLimiter";

function KnotBack() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.x += delta * 0.07;
    ref.current.rotation.y += delta * 0.1;
  });
  return (
    <mesh ref={ref} position={[0, 0, -2.6]}>
      <torusKnotGeometry args={[2.9, 0.2, 96, 8]} />
      <meshBasicMaterial color="#0e7490" wireframe transparent opacity={0.16} />
    </mesh>
  );
}

function DotCore({ low }: { low: boolean }) {
  const group = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Mesh>(null);
  const wire = useRef<THREE.Mesh>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);

  const orbiters = useMemo(
    () => [
      { pos: [2.1, 0.9, 0.4] as [number, number, number], r: 0.09 },
      { pos: [-2.0, 1.4, -0.6] as [number, number, number], r: 0.07 },
      { pos: [1.4, -1.7, 0.8] as [number, number, number], r: 0.08 },
      { pos: [-1.7, -1.1, 0.9] as [number, number, number], r: 0.06 },
    ],
    [],
  );

  const shapes = useMemo(
    () => [
      { pos: [2.9, 1.7, -0.8] as [number, number, number], size: 0.26, color: "#67e8f9", kind: "box" },
      { pos: [-3.0, -1.2, 0.4] as [number, number, number], size: 0.3, color: "#38bdf8", kind: "octa" },
      { pos: [1.1, 2.7, -1.3] as [number, number, number], size: 0.24, color: "#22d3ee", kind: "tetra" },
      { pos: [-1.3, -2.5, 1.0] as [number, number, number], size: 0.24, color: "#a5f3fc", kind: "box" },
    ],
    [],
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (group.current) {
      const targetY = state.pointer.x * 0.22;
      const targetX = -state.pointer.y * 0.18;
      group.current.rotation.y = THREE.MathUtils.lerp(
        group.current.rotation.y,
        targetY + t * 0.06,
        0.04,
      );
      group.current.rotation.x = THREE.MathUtils.lerp(
        group.current.rotation.x,
        targetX,
        0.04,
      );
      group.current.position.y = Math.sin(t * 0.55) * 0.1;
    }
    if (inner.current) {
      inner.current.rotation.y += delta * 0.35;
      inner.current.rotation.x += delta * 0.12;
    }
    if (wire.current) {
      wire.current.rotation.y -= delta * 0.18;
      wire.current.rotation.z += delta * 0.08;
    }
    if (ringA.current) ringA.current.rotation.z = t * 0.35;
    if (ringB.current) {
      ringB.current.rotation.z = -t * 0.28;
      ringB.current.rotation.x = Math.sin(t * 0.4) * 0.35;
    }
  });

  return (
    <group ref={group}>
      <mesh ref={inner}>
        <sphereGeometry args={[0.85, 32, 32]} />
        <meshStandardMaterial
          color="#082a3d"
          emissive="#0891b2"
          emissiveIntensity={0.55}
          roughness={0.25}
          metalness={0.75}
        />
      </mesh>

      <mesh ref={wire} scale={1.75}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.32} />
      </mesh>

      <mesh ref={ringA} rotation={[Math.PI / 2.2, 0.2, 0]}>
        <torusGeometry args={[2.35, 0.012, 8, 80]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.65} />
      </mesh>
      <mesh ref={ringB} rotation={[Math.PI / 3, 0.6, 0]}>
        <torusGeometry args={[2.8, 0.01, 8, 80]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.35} />
      </mesh>

      {orbiters.map((o, i) => (
        <Float key={i} speed={2} rotationIntensity={0.4} floatIntensity={0.9}>
          <mesh position={o.pos}>
            <sphereGeometry args={[o.r, 12, 12]} />
            <meshBasicMaterial color="#67e8f9" />
          </mesh>
        </Float>
      ))}

      {shapes.map((s, i) => (
        <Float key={i} speed={1.6} rotationIntensity={1.2} floatIntensity={1.4}>
          <mesh position={s.pos}>
            {s.kind === "box" ? (
              <boxGeometry args={[s.size, s.size, s.size]} />
            ) : s.kind === "octa" ? (
              <octahedronGeometry args={[s.size, 0]} />
            ) : (
              <tetrahedronGeometry args={[s.size, 0]} />
            )}
            <meshStandardMaterial
              color={s.color}
              emissive={s.color}
              emissiveIntensity={0.85}
              roughness={0.2}
              metalness={0.6}
            />
            <mesh scale={1.35}>
              {s.kind === "box" ? (
                <boxGeometry args={[s.size, s.size, s.size]} />
              ) : s.kind === "octa" ? (
                <octahedronGeometry args={[s.size, 0]} />
              ) : (
                <tetrahedronGeometry args={[s.size, 0]} />
              )}
              <meshBasicMaterial color="#e0f2fe" wireframe transparent opacity={0.4} />
            </mesh>
          </mesh>
        </Float>
      ))}

      {!low && (
        <Sparkles count={40} scale={7} size={2.2} speed={0.35} color="#22d3ee" opacity={0.7} />
      )}
    </group>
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
        camera={{ position: [0, 0.5, 6.6], fov: 44 }}
        gl={{ alpha: true, antialias: !low, powerPreference: "high-performance" }}
      >
        {low && inView && <FrameLimiter fps={30} />}
        <ambientLight intensity={0.5} />
        <pointLight position={[4, 4, 4]} intensity={40} color="#22d3ee" />
        <pointLight position={[-4, -3, -2]} intensity={25} color="#0ea5e9" />
        <KnotBack />
        <DotCore low={low} />
        {!low && (
          <Grid
            position={[0, -2.35, 0]}
            args={[10, 10]}
            cellSize={0.6}
            cellThickness={0.5}
            cellColor="#0e7490"
            sectionSize={3}
            sectionThickness={0.8}
            sectionColor="#22d3ee"
            fadeDistance={15}
            fadeStrength={1.5}
            infiniteGrid
          />
        )}
        <OrbitControls
          makeDefault
          enablePan={false}
          enableZoom={false}
          enableDamping
          dampingFactor={0.08}
          rotateSpeed={0.6}
          autoRotate
          autoRotateSpeed={0.7}
          minPolarAngle={Math.PI / 2.9}
          maxPolarAngle={Math.PI / 1.75}
        />
      </Canvas>
    </div>
  );
}
