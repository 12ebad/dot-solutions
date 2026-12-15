"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sparkles } from "@react-three/drei";
import { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import * as THREE from "three";
import { ArrowUpRight, Move3D } from "lucide-react";
import { modules } from "@/lib/data";
import { useInView } from "@/hooks/useInView";
import { getDeviceTier } from "@/lib/device";
import FrameLimiter from "@/components/FrameLimiter";

const palette = [
  "#22d3ee",
  "#38bdf8",
  "#2dd4bf",
  "#67e8f9",
  "#0ea5e9",
  "#22d3ee",
  "#34d399",
  "#fbbf24",
  "#a78bfa",
];

function Core() {
  const wire = useRef<THREE.Mesh>(null);
  const sphere = useRef<THREE.Mesh>(null);
  const ring = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (wire.current) {
      wire.current.rotation.y += delta * 0.25;
      wire.current.rotation.x += delta * 0.1;
    }
    if (sphere.current) {
      sphere.current.rotation.y -= delta * 0.2;
    }
    if (ring.current) {
      ring.current.rotation.z = t * 0.25;
      ring.current.rotation.x = Math.sin(t * 0.3) * 0.5;
    }
  });

  return (
    <group>
      <mesh ref={sphere}>
        <sphereGeometry args={[0.6, 28, 28]} />
        <meshStandardMaterial
          color="#082a3d"
          emissive="#0891b2"
          emissiveIntensity={0.7}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>
      <mesh ref={wire} scale={1.55}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.35} />
      </mesh>
      <mesh ref={ring} rotation={[Math.PI / 2.4, 0.2, 0]}>
        <torusGeometry args={[1.85, 0.012, 8, 80]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.5} />
      </mesh>
    </group>
  );
}

function ModuleNode({
  index,
  total,
  id,
  color,
  hovered,
  onHover,
  onSelect,
}: {
  index: number;
  total: number;
  id: string;
  color: string;
  hovered: boolean;
  onHover: (id: string | null) => void;
  onSelect: (id: string) => void;
}) {
  const inner = useRef<THREE.Group>(null);
  const angle = (index / total) * Math.PI * 2;
  const pos = useMemo<[number, number, number]>(
    () => [
      Math.cos(angle) * 3.15,
      Math.sin(index * 1.9) * 0.55,
      Math.sin(angle) * 3.15,
    ],
    [angle, index],
  );

  useFrame((_, delta) => {
    if (!inner.current) return;
    const target = hovered ? 1.6 : 1;
    const next = THREE.MathUtils.lerp(inner.current.scale.x, target, 0.14);
    inner.current.scale.setScalar(next);
    inner.current.rotation.y += delta * 0.6;
    inner.current.rotation.x += delta * 0.25;
  });

  return (
    <group position={pos}>
      <group
        ref={inner}
        onPointerOver={(e) => {
          e.stopPropagation();
          onHover(id);
        }}
        onPointerOut={() => onHover(null)}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(id);
        }}
      >
        <mesh>
          <boxGeometry args={[0.62, 0.62, 0.62]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={hovered ? 1.6 : 0.5}
            roughness={0.22}
            metalness={0.6}
          />
        </mesh>
        <mesh>
          <boxGeometry args={[0.8, 0.8, 0.8]} />
          <meshBasicMaterial
            color="#e0f2fe"
            wireframe
            transparent
            opacity={hovered ? 0.8 : 0.28}
          />
        </mesh>
        <mesh scale={0.16}>
          <sphereGeometry args={[1, 10, 10]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
      </group>
    </group>
  );
}

function OrbitScene({
  hovered,
  onHover,
  onSelect,
  low,
}: {
  hovered: string | null;
  onHover: (id: string | null) => void;
  onSelect: (id: string) => void;
  low: boolean;
}) {
  return (
    <>
      <ambientLight intensity={0.55} />
      <pointLight position={[6, 6, 6]} intensity={55} color="#22d3ee" />
      <pointLight position={[-6, -4, -4]} intensity={30} color="#0ea5e9" />
      <Core />
      {modules.map((m, i) => (
        <ModuleNode
          key={m.id}
          id={m.id}
          index={i}
          total={modules.length}
          color={palette[i % palette.length]}
          hovered={hovered === m.id}
          onHover={onHover}
          onSelect={onSelect}
        />
      ))}
      <mesh rotation={[Math.PI / 2.6, 0, 0]}>
        <torusGeometry args={[3.15, 0.008, 6, 96]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.25} />
      </mesh>
      {!low && (
        <Sparkles count={32} scale={9} size={2} speed={0.3} color="#22d3ee" opacity={0.6} />
      )}
      <OrbitControls
        makeDefault
        target={[0, 0, 0]}
        enablePan={false}
        enableZoom={false}
        enableDamping
        dampingFactor={0.08}
        rotateSpeed={0.65}
        autoRotate
        autoRotateSpeed={0.85}
        minPolarAngle={Math.PI / 2.7}
        maxPolarAngle={Math.PI / 1.8}
      />
    </>
  );
}

export default function ModuleOrbit3D() {
  const router = useRouter();
  const [hovered, setHovered] = useState<string | null>(null);
  const active = modules.find((m) => m.id === hovered);
  const activeIndex = modules.findIndex((m) => m.id === hovered);

  const open = (id: string) => router.push(`/features#${id}`);
  const [canvasRef, inView, seen] = useInView<HTMLDivElement>("400px");
  const low = getDeviceTier() === "low";

  return (
    <div className="glass relative overflow-hidden rounded-[32px]">
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="grid-bg absolute inset-0 opacity-40" />
        <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan/10 blur-[90px]" />
      </div>

      <div className="relative grid lg:grid-cols-5">
        {/* Canvas */}
        <div
          ref={canvasRef}
          className="relative order-1 h-[340px] sm:h-[430px] lg:order-2 lg:col-span-3 lg:h-[560px]"
        >
          {seen && (
            <Canvas
              frameloop={!inView ? "never" : low ? "demand" : "always"}
              dpr={low ? 0.7 : [1, 1.5]}
              camera={{ position: [0, 2.2, 7.8], fov: 42 }}
              gl={{ alpha: true, antialias: !low, powerPreference: "high-performance" }}
            >
              {low && inView && <FrameLimiter fps={30} />}
              <OrbitScene hovered={hovered} onHover={setHovered} onSelect={open} low={low} />
            </Canvas>
          )}

          <div className="pointer-events-none absolute left-4 top-4 sm:left-6 sm:top-6">
            <div className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[11px] font-medium text-paper shadow-glow-sm">
              <Move3D size={13} className="text-cyan" />
              <span className="hidden sm:inline">Drag to rotate · hover a cube</span>
              <span className="sm:hidden">Drag to rotate</span>
            </div>
          </div>

          <div className="pointer-events-none absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6">
            <div className="glass rounded-2xl px-4 py-3">
              {active ? (
                <div className="flex items-center justify-between gap-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className="h-7 w-7 shrink-0 rounded-lg"
                      style={{ backgroundColor: palette[Math.max(activeIndex, 0)] }}
                    />
                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-semibold text-paper">
                        {active.number} · {active.title}
                      </p>
                      <p className="truncate text-[11px] text-cyan">{active.tagline}</p>
                    </div>
                  </div>
                  <span className="hidden items-center gap-1 whitespace-nowrap text-[11px] font-medium text-mist sm:inline-flex">
                    Click to open <ArrowUpRight size={13} />
                  </span>
                </div>
              ) : (
                <p className="text-[12px] text-mist">
                  9 modules · one shared ledger. Hover a cube or a module below.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Legend / list */}
        <div className="order-2 p-6 lg:order-1 lg:col-span-2 lg:p-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan/25 bg-cyan/5 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-cyan">
            <Move3D size={13} /> 3D module orbit
          </span>
          <h3 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-paper sm:text-[1.7rem]">
            The whole system, <span className="text-gradient">in orbit.</span>
          </h3>
          <p className="mt-3 text-[13px] leading-relaxed text-mist">
            Each cube is a module sharing the same students, classes and ledger.
            Spin the ring, hover a cube, or pick a module below.
          </p>

          <ul className="mt-5 grid gap-1.5 sm:grid-cols-2 lg:grid-cols-1">
            {modules.map((m, i) => {
              const isActive = hovered === m.id;
              return (
                <li key={m.id}>
                  <button
                    type="button"
                    onMouseEnter={() => setHovered(m.id)}
                    onMouseLeave={() => setHovered(null)}
                    onFocus={() => setHovered(m.id)}
                    onBlur={() => setHovered(null)}
                    onClick={() => open(m.id)}
                    data-cursor="hover"
                    className={`group flex w-full items-center gap-3 rounded-xl border px-3 py-2 text-left transition-all duration-200 ${
                      isActive
                        ? "border-cyan/45 bg-cyan/10"
                        : "border-transparent hover:border-line/80 hover:bg-white/[0.03]"
                    }`}
                  >
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full transition-transform duration-200 group-hover:scale-125"
                      style={{ backgroundColor: palette[i % palette.length] }}
                    />
                    <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-paper">
                      <span className="mr-1.5 font-mono text-[11px] text-mist/70">
                        {m.number}
                      </span>
                      {m.title}
                    </span>
                    <ArrowUpRight
                      size={14}
                      className={`shrink-0 transition-all ${
                        isActive ? "text-cyan" : "text-mist/40 group-hover:text-cyan"
                      }`}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
