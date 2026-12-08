"use client";

import React, { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Html, OrbitControls, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

function LaptopMesh({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.1);
    if (!reducedMotion) {
      if (groupRef.current) {
        groupRef.current.rotation.y =
          Math.sin(state.clock.elapsedTime * 0.45) * 0.25 - 0.25;
      }
      if (ring1Ref.current) {
        ring1Ref.current.rotation.z += dt * 0.35;
      }
      if (ring2Ref.current) {
        ring2Ref.current.rotation.z -= dt * 0.28;
      }
    }
  });

  return (
    <group>
      <ambientLight intensity={0.45} />
      <directionalLight position={[4, 6, 4]} intensity={1.8} color="#ffffff" />
      <pointLight position={[0, 1.5, 2.2]} intensity={3} color="#ff2020" />
      <pointLight position={[-2.5, -1, 1.5]} intensity={1.2} color="#3b82f6" />

      {/* Red Neon Orbital Rings */}
      <mesh ref={ring1Ref} rotation={[Math.PI / 2.4, 0.2, 0]}>
        <torusGeometry args={[2.05, 0.016, 16, 100]} />
        <meshBasicMaterial color="#FF2020" transparent opacity={0.85} />
      </mesh>
      <mesh ref={ring2Ref} rotation={[-Math.PI / 3.1, -0.35, 0]}>
        <torusGeometry args={[2.35, 0.01, 16, 100]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.35} />
      </mesh>

      <Float
        speed={reducedMotion ? 0 : 1.8}
        rotationIntensity={reducedMotion ? 0 : 0.18}
        floatIntensity={reducedMotion ? 0 : 0.35}
      >
        <group ref={groupRef} position={[0, -0.22, 0]}>
          {/* Laptop Base Deck */}
          <RoundedBox
            args={[2.45, 0.08, 1.65]}
            radius={0.03}
            smoothness={4}
            position={[0, 0, 0.22]}
          >
            <meshStandardMaterial
              color="#101116"
              metalness={0.85}
              roughness={0.22}
            />
          </RoundedBox>

          {/* Keyboard Glow Area */}
          <mesh position={[0, 0.044, 0.12]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[2.1, 0.85]} />
            <meshStandardMaterial
              color="#07070a"
              emissive="#FF2020"
              emissiveIntensity={0.18}
              roughness={0.4}
            />
          </mesh>

          {/* Trackpad */}
          <mesh position={[0, 0.044, 0.78]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.78, 0.42]} />
            <meshStandardMaterial
              color="#15171e"
              metalness={0.9}
              roughness={0.15}
            />
          </mesh>

          {/* Laptop Lid / Display */}
          <group position={[0, 0.04, -0.58]} rotation={[-0.22, 0, 0]}>
            <RoundedBox
              args={[2.45, 1.56, 0.06]}
              radius={0.03}
              smoothness={4}
              position={[0, 0.78, 0]}
            >
              <meshStandardMaterial
                color="#09090d"
                metalness={0.9}
                roughness={0.18}
              />
            </RoundedBox>

            {/* Glowing Display Plane */}
            <mesh position={[0, 0.78, 0.034]}>
              <planeGeometry args={[2.28, 1.4]} />
              <meshStandardMaterial
                color="#050508"
                emissive="#1a0608"
                emissiveIntensity={0.9}
                roughness={0.12}
                metalness={0.25}
              />
            </mesh>

            {/* Red Neon Screen Border */}
            <mesh position={[0, 0.78, 0.036]}>
              <ringGeometry args={[0.38, 0.41, 48]} />
              <meshBasicMaterial color="#FF2020" />
            </mesh>

            {/* Screen UI Branding Overlay */}
            <Html
              transform
              position={[0, 0.78, 0.04]}
              distanceFactor={2.6}
              style={{ pointerEvents: "none" }}
            >
              <div className="w-[240px] rounded-xl border border-white/20 bg-black/75 p-3 text-center shadow-[0_0_24px_rgba(255,32,32,0.35)]">
                <div className="text-[10px] font-bold tracking-[0.28em] text-[#FF2020]">
                  WORLD BUILDING
                </div>
                <div className="mt-1 text-xs font-bold tracking-[0.14em] text-white">
                  CORE ENGINE v4.0
                </div>
                <div className="mt-2.5 grid grid-cols-3 gap-1.5 text-[9px] text-white/80">
                  <div className="rounded border border-white/15 bg-white/5 py-1">
                    WEB
                  </div>
                  <div className="rounded border border-[#FF2020]/50 bg-[#FF2020]/20 py-1 text-white">
                    AI / 3D
                  </div>
                  <div className="rounded border border-white/15 bg-white/5 py-1">
                    CLOUD
                  </div>
                </div>
              </div>
            </Html>
          </group>
        </group>
      </Float>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        maxPolarAngle={Math.PI / 1.8}
        minPolarAngle={Math.PI / 3.2}
      />
    </group>
  );
}

export function AboutLaptopCanvas({
  reducedMotion,
}: {
  reducedMotion: boolean;
}) {
  const [lost, setLost] = useState(false);

  if (lost) {
    return (
      <div className="glass-panel-obsidian flex h-full w-full items-center justify-center rounded-3xl p-8 text-center">
        <div>
          <p className="font-display text-lg text-white">WORLD BUILDING</p>
          <p className="font-tech mt-1 text-xs text-[#FF2020]">
            DIGITAL TECHNOLOGY WORKSTATION
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full w-full cursor-grab active:cursor-grabbing">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.8, 4.4], fov: 38 }}
        gl={{ antialias: true, alpha: true }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener("webglcontextlost", () =>
            setLost(true)
          );
        }}
      >
        <LaptopMesh reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
