"use client";
import { useState, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

interface ProjectCardProps {
  num: string;
  name: string;
  desc: string;
  tags: string[];
  modelPath: string;
  span?: boolean;
}

function ProjectModel({ path, wireframe }: { path: string; wireframe: boolean }) {
  const { scene } = useGLTF(path);

  const cloned = scene.clone();
  cloned.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      if (wireframe) {
        child.material = new THREE.MeshBasicMaterial({ color: "#c8ff00", wireframe: true });
      } else {
        child.material = new THREE.MeshStandardMaterial({
          color: "#2d3a2f",
          roughness: 0.4,
          metalness: 0.6,
        });
      }
    }
  });

  return <primitive object={cloned} />;
}

export default function ProjectCard({
  num,
  name,
  desc,
  tags,
  modelPath,
  span,
}: ProjectCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={`relative border border-white/[0.07] overflow-hidden cursor-pointer group transition-all duration-300 hover:border-accent ${
        span ? "row-span-2" : ""
      }`}
      style={{ aspectRatio: span ? "auto" : "4/3" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
        <Canvas camera={{ position: [0, 0.5, 3], fov: 45 }}>
          <ambientLight intensity={0.4} />
          <directionalLight
            position={[3, 3, 3]}
            intensity={hovered ? 1.5 : 0.8}
            color={hovered ? "#ffffff" : "#c8ff00"}
          />
          <Suspense fallback={null}>
            <ProjectModel path={modelPath} wireframe={!hovered} />
          </Suspense>
        </Canvas>
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/20 to-transparent flex flex-col justify-end p-8">
        <p className="font-mono text-accent text-[10px] tracking-widest mb-2">{num}</p>
        <h3 className="font-display text-4xl text-[#e8e8e0] leading-tight mb-2">{name}</h3>
        <p className="text-dim text-xs leading-loose mb-4 max-w-xs">{desc}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {tags.map((t) => (
            <span
              key={t}
              className="font-mono text-[9px] tracking-widest uppercase border border-white/10 text-dim px-3 py-1"
            >
              {t}
            </span>
          ))}
        </div>
        <span className="font-mono text-accent text-[10px] tracking-widest uppercase border-b border-accent/30 pb-0.5 w-fit hover:border-accent transition-all">
          Explore Details →
        </span>
      </div>
    </div>
  );
}
