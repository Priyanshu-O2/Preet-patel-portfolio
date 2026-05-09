"use client";
import "@/lib/suppress-r3f-warnings";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
import VehicleModel from "./VehicleModel";
import ParticleField from "./ParticleField";

interface SceneProps {
  scrollProgress: number;
}

export default function Scene({ scrollProgress }: SceneProps) {
  return (
    <Canvas
      gl={{ antialias: true, alpha: true }}
      style={{ position: "absolute", inset: 0 }}
    >
      {/* Low pit-lane angle: slightly right of center, elevated just above hub height */}
      <PerspectiveCamera makeDefault position={[1, 0.9, 4.5]} fov={48} />

      <ambientLight intensity={2.0} />
      {/* Key — from the front of the car (+X side), top-angled */}
      <directionalLight position={[8, 6, 2]} intensity={5.0} color="#ffffff" />
      {/* Fill — softer from the rear (-X side) */}
      <directionalLight position={[-5, 3, 2]} intensity={2.5} color="#ffe4b0" />
      {/* Acid-green rim from behind gives the portfolio colour accent */}
      <pointLight position={[-4, 5, -3]} intensity={14} color="#c8ff00" />
      {/* Warm ground-bounce underlight */}
      <pointLight position={[2, -2, 3]} intensity={4.0} color="#ff4d00" />

      <Suspense fallback={null}>
        <VehicleModel scrollProgress={scrollProgress} />
        <ParticleField count={200} />
      </Suspense>

      {/* Remove OrbitControls once you're happy with the camera angle */}
      <OrbitControls enableZoom={true} enablePan={false} />
    </Canvas>
  );
}
