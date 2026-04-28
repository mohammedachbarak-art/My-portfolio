"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

type LensConfig = {
  position: [number, number, number];
  scale: [number, number, number];
  speed: number;
  phase: number;
  rotation: [number, number, number];
};

const LENSES: LensConfig[] = [
  {
    position: [-2.6, 1.4, -1.4],
    scale: [1.5, 0.55, 1.5],
    speed: 0.35,
    phase: 0.2,
    rotation: [0.2, 0.6, 0.1]
  },
  {
    position: [2.2, -0.6, -0.8],
    scale: [1.1, 0.4, 1.1],
    speed: 0.28,
    phase: 1.2,
    rotation: [0.5, -0.3, 0.2]
  },
  {
    position: [-0.4, -1.6, -2.2],
    scale: [1.8, 0.65, 1.8],
    speed: 0.32,
    phase: 2.1,
    rotation: [0.1, 0.4, -0.2]
  },
  {
    position: [0.8, 1.9, -2.8],
    scale: [0.9, 0.35, 0.9],
    speed: 0.4,
    phase: 2.7,
    rotation: [-0.2, 0.7, 0.3]
  }
];

function FloatingLens({ position, scale, speed, phase, rotation }: LensConfig) {
  const mesh = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!mesh.current) return;
    const time = state.clock.getElapsedTime();
    const float = Math.sin(time * speed + phase) * 0.35;
    mesh.current.position.x = position[0] + state.mouse.x * 0.7;
    mesh.current.position.y = position[1] + float + state.mouse.y * 0.5;
    mesh.current.position.z = position[2] + Math.cos(time * speed + phase) * 0.2;
    mesh.current.rotation.x = rotation[0] + time * 0.18;
    mesh.current.rotation.y = rotation[1] + time * 0.22;
    mesh.current.rotation.z = rotation[2] + Math.sin(time * 0.2 + phase) * 0.1;
  });

  return (
    <mesh ref={mesh} position={position} scale={scale}>
      <sphereGeometry args={[1, 96, 96]} />
      <meshPhysicalMaterial
        color="#e6f4ff"
        metalness={0}
        roughness={0}
        transmission={1}
        thickness={1.4}
        ior={1.52}
        clearcoat={1}
        clearcoatRoughness={0}
        envMapIntensity={1.2}
        attenuationColor="#7ecbff"
        attenuationDistance={0.6}
      />
    </mesh>
  );
}

function Scene() {
  return (
    <>
      {LENSES.map((lens) => (
        <FloatingLens key={lens.phase} {...lens} />
      ))}
    </>
  );
}

export default function BackgroundCanvas() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 7], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        performance={{ min: 0.6 }}
      >
        <color attach="background" args={["#f4f9ff"]} />
        <fog attach="fog" args={["#f4f9ff", 7, 18]} />
        <ambientLight intensity={0.5} />
        <directionalLight position={[6, 6, 8]} intensity={1.2} color="#ffffff" />
        <pointLight position={[-8, -3, -6]} intensity={0.8} color="#8fd1ff" />
        <Scene />
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
