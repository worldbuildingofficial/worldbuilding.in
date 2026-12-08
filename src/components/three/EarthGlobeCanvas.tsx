"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";
import { createEarthTextures, latLonToVector3 } from "./earthTextures";
import { COMPANY_INFO } from "@/data/siteContent";

export type JourneyStage =
  | "SPACE"
  | "EARTH"
  | "INDIA"
  | "ANDHRA PRADESH"
  | "ONGOLE"
  | "OFFICE";

export const JOURNEY_STAGES: JourneyStage[] = [
  "SPACE",
  "EARTH",
  "INDIA",
  "ANDHRA PRADESH",
  "ONGOLE",
  "OFFICE",
];

interface EarthSceneProps {
  reducedMotion: boolean;
  journeyStage: JourneyStage | null;
  zoomOffset: number;
  onUserInteract?: () => void;
}

const EARTH_RADIUS = 1.65;
// Complete 360° rotation every 60 seconds
const EARTH_ANGULAR_SPEED = (Math.PI * 2) / 60;

// Atmospheric Fresnel Shader
const ATMOSPHERE_VERTEX = `
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const ATMOSPHERE_FRAGMENT = `
  varying vec3 vNormal;
  void main() {
    float intensity = pow(0.68 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.2);
    gl_FragColor = vec4(0.22, 0.62, 1.0, 1.0) * intensity * 1.15;
  }
`;

function EarthModel({
  reducedMotion,
  journeyStage,
  zoomOffset,
  onUserInteract,
}: EarthSceneProps) {
  const earthGroupRef = useRef<THREE.Group>(null);
  const cloudsRef = useRef<THREE.Mesh>(null);
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const isInteractingRef = useRef(false);
  const resumeAtRef = useRef(0);

  const { camera } = useThree();

  const textures = useMemo(() => {
    const isMobile =
      typeof window !== "undefined" ? window.innerWidth < 768 : false;
    return createEarthTextures(!isMobile);
  }, []);

  useEffect(() => {
    return () => {
      textures.dayMap.dispose();
      textures.specularMap.dispose();
      textures.nightLightsMap.dispose();
      textures.cloudsMap.dispose();
    };
  }, [textures]);

  // Real geographic coordinate pin for Ongole, Andhra Pradesh, India (15.5057° N, 80.0499° E)
  const ongoleLocalPos = useMemo(
    () =>
      latLonToVector3(
        COMPANY_INFO.address.cityLat,
        COMPANY_INFO.address.cityLng,
        EARTH_RADIUS + 0.025
      ),
    []
  );

  // Initial Earth orientation so Eurasia/India starts smoothly visible in the daylight arc
  useEffect(() => {
    if (earthGroupRef.current) {
      earthGroupRef.current.rotation.y = -2.35;
      earthGroupRef.current.rotation.x = 0.22;
    }
  }, []);

  const atmosphereMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: ATMOSPHERE_VERTEX,
        fragmentShader: ATMOSPHERE_FRAGMENT,
        blending: THREE.AdditiveBlending,
        side: THREE.BackSide,
        transparent: true,
        depthWrite: false,
      }),
    []
  );

  useFrame((_, delta) => {
    const clampedDelta = Math.min(delta, 0.1);
    const now = performance.now();

    // Earth rotates continuously independently of camera (pauses only during active drag)
    const shouldRotate =
      !reducedMotion &&
      (!isInteractingRef.current && now >= resumeAtRef.current);

    if (earthGroupRef.current && shouldRotate) {
      earthGroupRef.current.rotation.y += EARTH_ANGULAR_SPEED * clampedDelta;
    }

    if (cloudsRef.current && !reducedMotion) {
      cloudsRef.current.rotation.y += EARTH_ANGULAR_SPEED * 0.22 * clampedDelta;
    }

    // Cinematic camera journey tracking live rotating Ongole coordinates
    if (journeyStage && earthGroupRef.current && !isInteractingRef.current) {
      const worldPin = ongoleLocalPos.clone();
      earthGroupRef.current.updateMatrixWorld();
      worldPin.applyMatrix4(earthGroupRef.current.matrixWorld);
      const radialDir = worldPin.clone().normalize();

      const distanceByStage: Record<JourneyStage, number> = {
        SPACE: 7.4,
        EARTH: 5.0,
        INDIA: 3.65,
        "ANDHRA PRADESH": 2.95,
        ONGOLE: 2.38,
        OFFICE: 2.25,
      };

      const targetDistance = Math.max(
        2.15,
        Math.min(8.0, distanceByStage[journeyStage] + zoomOffset)
      );

      let desiredCamPos: THREE.Vector3;
      if (journeyStage === "SPACE") {
        desiredCamPos = new THREE.Vector3(0.4, 0.8, targetDistance);
      } else if (journeyStage === "EARTH") {
        desiredCamPos = new THREE.Vector3(0.15, 0.35, targetDistance);
      } else {
        desiredCamPos = radialDir.multiplyScalar(targetDistance);
      }

      camera.position.lerp(desiredCamPos, 1 - Math.exp(-3.2 * clampedDelta));
      if (controlsRef.current) {
        controlsRef.current.target.lerp(
          new THREE.Vector3(0, 0, 0),
          1 - Math.exp(-4 * clampedDelta)
        );
        controlsRef.current.update();
      }
    } else if (!journeyStage && zoomOffset !== 0 && !isInteractingRef.current) {
      const currentLen = camera.position.length();
      const targetLen = THREE.MathUtils.clamp(4.65 + zoomOffset, 2.35, 7.6);
      if (Math.abs(currentLen - targetLen) > 0.01) {
        camera.position
          .normalize()
          .multiplyScalar(
            THREE.MathUtils.lerp(
              currentLen,
              targetLen,
              1 - Math.exp(-4 * clampedDelta)
            )
          );
      }
    }
  });

  return (
    <>
      {/* Space Starfield */}
      <Stars
        radius={85}
        depth={45}
        count={reducedMotion ? 900 : 2800}
        factor={3.4}
        saturation={0.2}
        fade
        speed={reducedMotion ? 0 : 0.45}
      />

      {/* Realistic Directional Sunlight + Subtle Space Fill */}
      <ambientLight intensity={0.28} color="#9ec5ff" />
      <directionalLight
        position={[6.5, 2.6, 5.2]}
        intensity={2.4}
        color="#fff8ef"
        castShadow
      />
      <directionalLight
        position={[-5.5, -2.0, -4.5]}
        intensity={0.35}
        color="#1e40af"
      />

      {/* Rotating Earth Group */}
      <group ref={earthGroupRef}>
        {/* Primary 3D Earth Sphere */}
        <mesh receiveShadow castShadow>
          <sphereGeometry args={[EARTH_RADIUS, 64, 64]} />
          <meshPhongMaterial
            map={textures.dayMap}
            specularMap={textures.specularMap}
            specular={new THREE.Color("#3b82f6")}
            shininess={22}
            emissiveMap={textures.nightLightsMap}
            emissive={new THREE.Color("#ffb347")}
            emissiveIntensity={0.65}
          />
        </mesh>

        {/* Independent Animated Cloud Layer */}
        <mesh ref={cloudsRef}>
          <sphereGeometry args={[EARTH_RADIUS * 1.016, 48, 48]} />
          <meshStandardMaterial
            map={textures.cloudsMap}
            transparent
            opacity={0.78}
            depthWrite={false}
            roughness={1}
          />
        </mesh>

        {/* Atmospheric Blue Rim Glow */}
        <mesh material={atmosphereMaterial}>
          <sphereGeometry args={[EARTH_RADIUS * 1.095, 48, 48]} />
        </mesh>

        {/* Ongole, Andhra Pradesh, India Geographic Marker */}
        <group position={ongoleLocalPos}>
          <mesh>
            <sphereGeometry args={[0.032, 16, 16]} />
            <meshBasicMaterial color="#FF2020" />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.048, 0.072, 24]} />
            <meshBasicMaterial
              color="#FF2020"
              side={THREE.DoubleSide}
              transparent
              opacity={0.85}
            />
          </mesh>
        </group>
      </group>

      {/* Interactive Mouse & Touch Controls */}
      <OrbitControls
        ref={controlsRef}
        enablePan={false}
        enableZoom={true}
        minDistance={2.25}
        maxDistance={7.6}
        rotateSpeed={0.65}
        zoomSpeed={0.75}
        enableDamping
        dampingFactor={0.07}
        onStart={() => {
          isInteractingRef.current = true;
          onUserInteract?.();
        }}
        onEnd={() => {
          isInteractingRef.current = false;
          resumeAtRef.current = performance.now() + 1400;
        }}
      />
    </>
  );
}

export function EarthGlobeCanvas({
  reducedMotion,
  journeyStage,
  zoomOffset,
  onUserInteract,
}: EarthSceneProps) {
  const [webglError, setWebglError] = useState(false);

  if (webglError) {
    return (
      <div className="relative flex h-full w-full items-center justify-center rounded-full border border-white/15 bg-gradient-to-br from-[#082244] via-[#041022] to-black p-6 text-center shadow-[0_0_60px_rgba(56,189,248,0.2)]">
        <div>
          <p className="font-tech text-xs uppercase tracking-[0.2em] text-white/80">
            WORLD BUILDING 3D EARTH
          </p>
          <p className="mt-2 text-xs text-white/60">
            Interactive WebGL view unavailable on this browser; showing static
            orbital view.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full cursor-grab active:cursor-grabbing">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0.25, 0.35, 4.65], fov: 42, near: 0.1, far: 160 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener("webglcontextlost", () =>
            setWebglError(true)
          );
        }}
      >
        <EarthModel
          reducedMotion={reducedMotion}
          journeyStage={journeyStage}
          zoomOffset={zoomOffset}
          onUserInteract={onUserInteract}
        />
      </Canvas>
    </div>
  );
}
