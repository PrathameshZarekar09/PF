import { Canvas, useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';
import type { ProjectPreviewMode } from '../../data/portfolio';
import { usePrefersReducedMotion, useWebGLSupport } from '../../utils/webgl';

function QuantumCorePreview({ reduced }: { reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!group.current || reduced) return;
    const t = clock.getElapsedTime();
    group.current.rotation.y = t * 0.45;
    group.current.rotation.x = Math.sin(t * 0.4) * 0.2;
  });

  return (
    <group ref={group}>
      <mesh>
        <icosahedronGeometry args={[0.9, 2]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#0891b2"
          emissiveIntensity={0.8}
          wireframe
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.52, 24, 24]} />
        <meshStandardMaterial
          color="#a855f7"
          emissive="#7e22ce"
          emissiveIntensity={1.1}
          roughness={0.2}
          metalness={0.6}
        />
      </mesh>
      <mesh rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[1.3, 0.025, 16, 80]} />
        <meshStandardMaterial color="#38bdf8" emissive="#22d3ee" emissiveIntensity={1.4} />
      </mesh>
    </group>
  );
}

function DoubleSlitPreview({ reduced }: { reduced: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!meshRef.current || reduced) return;
    const t = clock.getElapsedTime();
    const pos = meshRef.current.geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const d1 = Math.hypot(x + 0.45, y + 0.8);
      const d2 = Math.hypot(x - 0.45, y + 0.8);
      const z = (Math.sin(d1 * 7 - t * 3.2) + Math.sin(d2 * 7 - t * 3.2)) * 0.11;
      pos.setZ(i, z);
    }
    pos.needsUpdate = true;
  });

  return (
    <group rotation={[-0.75, 0, 0]} position={[0, -0.1, 0]}>
      <mesh ref={meshRef}>
        <planeGeometry args={[3.4, 2.2, 48, 32]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#1d4ed8"
          emissiveIntensity={0.65}
          wireframe
        />
      </mesh>
    </group>
  );
}

function SchrodingerPreview({ reduced }: { reduced: boolean }) {
  const boxRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (reduced) return;
    const t = clock.getElapsedTime();
    if (boxRef.current) {
      boxRef.current.rotation.y = t * 0.35;
      boxRef.current.rotation.x = Math.sin(t * 0.5) * 0.2;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y = -t * 0.7;
      const pulse = 0.85 + Math.sin(t * 2.5) * 0.15;
      innerRef.current.scale.setScalar(pulse);
    }
  });

  return (
    <group>
      <mesh ref={boxRef}>
        <boxGeometry args={[1.35, 1.35, 1.35]} />
        <meshStandardMaterial
          color="#c084fc"
          emissive="#9333ea"
          emissiveIntensity={0.5}
          wireframe
        />
      </mesh>
      <mesh ref={innerRef}>
        <octahedronGeometry args={[0.58, 0]} />
        <meshStandardMaterial
          color="#ec4899"
          emissive="#db2777"
          emissiveIntensity={1.1}
          metalness={0.5}
          roughness={0.2}
        />
      </mesh>
    </group>
  );
}

function CosmicZoomPreview({ reduced }: { reduced: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const rings = [0.45, 0.85, 1.25, 1.65];

  useFrame(({ clock }) => {
    if (!groupRef.current || reduced) return;
    const t = clock.getElapsedTime();
    groupRef.current.rotation.z = t * 0.25;
    groupRef.current.rotation.x = Math.sin(t * 0.35) * 0.3;
  });

  return (
    <group ref={groupRef}>
      {rings.map((r, idx) => (
        <mesh key={r} rotation={[idx * 0.45, idx * 0.3, 0]}>
          <torusGeometry args={[r, 0.02, 12, 64]} />
          <meshStandardMaterial
            color={idx % 2 === 0 ? '#22d3ee' : '#60a5fa'}
            emissive={idx % 2 === 0 ? '#06b6d4' : '#3b82f6'}
            emissiveIntensity={1.2}
          />
        </mesh>
      ))}
      <mesh>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshStandardMaterial color="#f8fafc" emissive="#38bdf8" emissiveIntensity={1.6} />
      </mesh>
    </group>
  );
}

interface ProjectPreviewCanvasProps {
  mode: ProjectPreviewMode;
  accentFrom: string;
  accentTo: string;
}

export function ProjectPreviewCanvas({
  mode,
  accentFrom,
  accentTo,
}: ProjectPreviewCanvasProps) {
  const webglSupported = useWebGLSupport();
  const reduced = usePrefersReducedMotion();

  if (!webglSupported) {
    return (
      <div
        className="flex h-full w-full items-center justify-center"
        style={{
          background: `radial-gradient(circle at center, ${accentFrom}33, ${accentTo}18, #050814)`,
        }}
      >
        <div
          className="h-24 w-24 rounded-full border border-cyan-400/40 shadow-[0_0_40px_rgba(34,211,238,0.25)]"
          style={{
            background: `linear-gradient(135deg, ${accentFrom}44, ${accentTo}44)`,
          }}
        />
      </div>
    );
  }

  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 3.6], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.6} />
      <pointLight position={[3, 3, 4]} intensity={2} color={accentFrom} />
      <pointLight position={[-3, -2, 3]} intensity={1.6} color={accentTo} />
      {mode === 'quantum-core' && <QuantumCorePreview reduced={reduced} />}
      {mode === 'double-slit' && <DoubleSlitPreview reduced={reduced} />}
      {mode === 'schrodinger' && <SchrodingerPreview reduced={reduced} />}
      {mode === 'cosmic-zoom' && <CosmicZoomPreview reduced={reduced} />}
    </Canvas>
  );
}
