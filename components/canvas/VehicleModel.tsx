"use client";
import { useGLTF } from "@react-three/drei";
import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { gsap } from "gsap";

interface Props {
  scrollProgress: number;
}

const TILT = 0.28;      // resting pitch toward viewer (positive = top away)
const REST_Y = 0.1;     // vertical resting position
const ENTRY_X = -16;    // off-screen start (left)
const REST_X = 0;       // parked position

export default function VehicleModel({ scrollProgress }: Props) {
  const groupRef = useRef<THREE.Group>(null);
  const entryDone = useRef(false);
  const { scene } = useGLTF("/models/vehicle.glb");

  useEffect(() => {
    if (!groupRef.current) return;

    // Kill any tweens left over from Strict Mode's first mount
    gsap.killTweensOf(groupRef.current.position);
    gsap.killTweensOf(groupRef.current.rotation);
    entryDone.current = false;

    // Auto-center and scale
    const box = new THREE.Box3().setFromObject(scene);
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    scene.position.set(-center.x, -center.y, -center.z);
    groupRef.current.scale.setScalar(5 / Math.max(size.x, size.z));

    // Driving orientation: nose points +X (right)
    groupRef.current.rotation.y = Math.PI / 2;

    // Explicitly place car at entry position before animating
    groupRef.current.position.set(ENTRY_X, REST_Y, 0);
    groupRef.current.rotation.x = TILT + 0.1; // braking pitch, settles to TILT

    // Entrance: car zooms in from left, brakes to REST_X
    gsap.to(groupRef.current.position, {
      x: REST_X,
      duration: 1.5,
      ease: "expo.out",
      delay: 0.3,
      onComplete: () => { entryDone.current = true; },
    });

    // Nose pitch settles from braking dip to resting tilt
    gsap.to(groupRef.current.rotation, {
      x: TILT,
      duration: 1.6,
      ease: "power3.out",
      delay: 0.3,
    });
  }, [scene]);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    const p = scrollProgress;

    const bounce = Math.sin(t * 6) * 0.022;
    const bodyRoll = Math.sin(t * 2.2) * 0.006;

    if (p < 0.04) {
      // Idle — only touch x once entry animation has handed off
      if (entryDone.current) groupRef.current.position.x = REST_X;
      groupRef.current.position.y = REST_Y + bounce;
      groupRef.current.rotation.x = TILT;
      groupRef.current.rotation.z = bodyRoll;
    } else {
      // Drive-out: cubic ease-in launch to the right
      const drive = Math.min((p - 0.04) / 0.98, 1);
      const eased = drive * drive * drive;

      groupRef.current.position.x = eased * 22;
      groupRef.current.position.y = REST_Y + bounce + drive * 0.06;
      groupRef.current.rotation.x = TILT + drive * 0.1; // aero flattens tilt
      groupRef.current.rotation.z = bodyRoll * (1 - drive * 0.8);
    }
  });

  return (
    <group ref={groupRef} position={[ENTRY_X, REST_Y, 0]}>
      <primitive object={scene} />
    </group>
  );
}

useGLTF.preload("/models/vehicle.glb");
