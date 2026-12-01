import { OrbitControls } from '@react-three/drei';
import { Canvas, useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { seededRandom, usePrefersReducedMotion, useWebGLSupport } from '../../utils/webgl';
import {
  quantumWaveFragmentShader,
  quantumWaveVertexShader,
} from './QuantumEnergyShader';

export type PlaygroundMode = 'vortex' | 'quantum-wave' | 'morph-lattice';

interface PlaygroundSceneProps {
  mode: PlaygroundMode;
  energy: number;
  wireframe: boolean;
}

function ParticleVortex({ energy, reduced }: { energy: number; reduced: boolean }) {
  const count = 1800;
  const pointsRef = useRef<THREE.Points>(null);

  const { basePositions, positions, colors } = useMemo(() => {
    const base = new Float32Array(count * 3);
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const c1 = new THREE.Color('#22d3ee');
    const c2 = new THREE.Color('#a855f7');

    const rng = seededRandom(1337);
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 16;
      const radius = 0.25 + (i / count) * 3.1;
      const x = Math.cos(angle) * radius;
      const y = (rng() - 0.5) * 0.9;
      const z = Math.sin(angle) * radius;

      base[i * 3] = x;
      base[i * 3 + 1] = y;
      base[i * 3 + 2] = z;
      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;

      const mixed = c1.clone().lerp(c2, i / count);
      col[i * 3] = mixed.r;
      col[i * 3 + 1] = mixed.g;
      col[i * 3 + 2] = mixed.b;
    }

    return { basePositions: base, positions: pos, colors: col };
  }, [count]);

  useFrame(({ clock, pointer }) => {
    if (!pointsRef.current) return;
    const t = clock.getElapsedTime() * (reduced ? 0.1 : energy);
    const attr = pointsRef.current.geometry.attributes.position;

    for (let i = 0; i < count; i++) {
      const bx = basePositions[i * 3];
      const by = basePositions[i * 3 + 1];
      const bz = basePositions[i * 3 + 2];

      const wave = Math.sin(t * 1.5 + Math.hypot(bx, bz) * 1.8) * 0.25;
      attr.setXYZ(
        i,
        bx + pointer.x * 0.35,
        by + wave + pointer.y * 0.35,
        bz,
      );
    }
    attr.needsUpdate = true;

    if (!reduced) {
      pointsRef.current.rotation.y = t * 0.28;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        vertexColors
        transparent
        opacity={0.9}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function QuantumWavePlane({
  energy,
  wireframe,
  reduced,
}: {
  energy: number;
  wireframe: boolean;
  reduced: boolean;
}) {
  const matRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uFrequency: { value: 1.5 },
      uMouse: { value: new THREE.Vector2(0, 0) },
    }),
    [],
  );

  useFrame(({ clock, pointer }) => {
    if (!matRef.current) return;
    matRef.current.uniforms.uTime.value = reduced
      ? 1.0
      : clock.getElapsedTime() * energy;
    matRef.current.uniforms.uFrequency.value = 1.0 + energy * 0.9;
    matRef.current.uniforms.uMouse.value.lerp(pointer, 0.1);
  });

  return (
    <mesh rotation={[-Math.PI / 2.6, 0, 0]} position={[0, -0.2, 0]}>
      <planeGeometry args={[5.8, 5.8, 96, 96]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={quantumWaveVertexShader}
        fragmentShader={quantumWaveFragmentShader}
        uniforms={uniforms}
        transparent
        wireframe={wireframe}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

function MorphLattice({
  energy,
  wireframe,
  reduced,
}: {
  energy: number;
  wireframe: boolean;
  reduced: boolean;
}) {
  const mainRef = useRef<THREE.Mesh>(null);
  const sat1Ref = useRef<THREE.Mesh>(null);
  const sat2Ref = useRef<THREE.Mesh>(null);

  useFrame(({ clock, pointer }) => {
    const t = clock.getElapsedTime() * (reduced ? 0.1 : energy);
    if (mainRef.current) {
      mainRef.current.rotation.x = THREE.MathUtils.lerp(
        mainRef.current.rotation.x,
        pointer.y * 1.1 + t * 0.35,
        0.08,
      );
      mainRef.current.rotation.y = THREE.MathUtils.lerp(
        mainRef.current.rotation.y,
        pointer.x * 1.1 + t * 0.45,
        0.08,
      );
    }
    if (sat1Ref.current && !reduced) {
      sat1Ref.current.position.set(Math.cos(t * 1.2) * 2.2, Math.sin(t * 0.8) * 0.8, Math.sin(t * 1.2) * 2.2);
      sat1Ref.current.rotation.y = t;
    }
    if (sat2Ref.current && !reduced) {
      sat2Ref.current.position.set(Math.cos(-t * 0.9) * 2.5, Math.cos(t * 1.1) * 0.9, Math.sin(-t * 0.9) * 2.5);
      sat2Ref.current.rotation.x = t;
    }
  });

  return (
    <group>
      <mesh ref={mainRef}>
        <torusKnotGeometry args={[1.05, 0.3, 140, 24]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#0891b2"
          emissiveIntensity={0.45}
          metalness={0.75}
          roughness={0.2}
          wireframe={wireframe}
        />
      </mesh>
      <mesh ref={sat1Ref} position={[2.2, 0.4, 0]}>
        <octahedronGeometry args={[0.32, 0]} />
        <meshStandardMaterial
          color="#a855f7"
          emissive="#9333ea"
          emissiveIntensity={0.9}
          wireframe={wireframe}
        />
      </mesh>
      <mesh ref={sat2Ref} position={[-2.4, -0.3, 0]}>
        <icosahedronGeometry args={[0.28, 0]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#06b6d4"
          emissiveIntensity={0.9}
          wireframe={wireframe}
        />
      </mesh>
    </group>
  );
}

export function PlaygroundCanvas({ mode, energy, wireframe }: PlaygroundSceneProps) {
  const webglSupported = useWebGLSupport();
  const reduced = usePrefersReducedMotion();

  if (!webglSupported) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
        <div className="h-20 w-20 rounded-full border border-cyan-400/40 bg-cyan-500/10 shadow-[0_0_40px_rgba(34,211,238,0.2)]" />
        <p className="text-sm text-slate-300">
          WebGL is disabled or unavailable on this device. Enable hardware acceleration to interact with the 3D lab.
        </p>
      </div>
    );
  }

  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.8, 5.2], fov: 50 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.5} />
      <pointLight position={[4, 4, 4]} intensity={2.2} color="#22d3ee" />
      <pointLight position={[-4, -3, 3]} intensity={1.8} color="#a855f7" />

      {mode === 'vortex' && <ParticleVortex energy={energy} reduced={reduced} />}
      {mode === 'quantum-wave' && (
        <QuantumWavePlane energy={energy} wireframe={wireframe} reduced={reduced} />
      )}
      {mode === 'morph-lattice' && (
        <MorphLattice energy={energy} wireframe={wireframe} reduced={reduced} />
      )}

      <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
    </Canvas>
  );
}
