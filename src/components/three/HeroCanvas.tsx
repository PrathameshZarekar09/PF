import { Float, Sparkles } from '@react-three/drei';
import { Canvas, useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { seededRandom, usePrefersReducedMotion, useWebGLSupport } from '../../utils/webgl';
import {
  energyCoreFragmentShader,
  energyCoreVertexShader,
} from './QuantumEnergyShader';

function GalaxyParticles({ count = 1400, reducedMotion = false }) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color('#22d3ee'),
      new THREE.Color('#3b82f6'),
      new THREE.Color('#a855f7'),
      new THREE.Color('#e2e8f0'),
    ];

    const rng = seededRandom(42);
    for (let i = 0; i < count; i++) {
      const radius = 3.5 + rng() * 14;
      const theta = rng() * Math.PI * 2;
      const phi = Math.acos(2 * rng() - 1);

      pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.65;
      pos[i * 3 + 2] = radius * Math.cos(phi) - 2;

      const c = palette[i % palette.length];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, colors: col };
  }, [count]);

  useFrame(({ clock }) => {
    if (!pointsRef.current || reducedMotion) return;
    pointsRef.current.rotation.y = clock.getElapsedTime() * 0.03;
    pointsRef.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.02) * 0.08;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        vertexColors
        transparent
        opacity={0.78}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function EnergyCore({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);
  const shaderMatRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
    }),
    [],
  );

  useFrame(({ clock, pointer }) => {
    const t = clock.getElapsedTime();
    if (shaderMatRef.current) {
      shaderMatRef.current.uniforms.uTime.value = reducedMotion ? 0.5 : t;
      shaderMatRef.current.uniforms.uMouse.value.lerp(pointer, 0.08);
    }

    if (groupRef.current) {
      const targetX = pointer.y * 0.22;
      const targetY = pointer.x * 0.32;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetX,
        0.05,
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetY,
        0.05,
      );
    }

    if (reducedMotion) return;

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.25;
      ring1Ref.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.4) * 0.15;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.18;
      ring2Ref.current.rotation.y = Math.PI / 4 + Math.cos(t * 0.35) * 0.15;
    }
    if (wireRef.current) {
      wireRef.current.rotation.y = -t * 0.15;
      wireRef.current.rotation.x = t * 0.1;
    }
  });

  return (
    <group ref={groupRef} position={[1.4, 0.1, 0]}>
      {/* Central Quantum Energy Core */}
      <mesh>
        <icosahedronGeometry args={[1.35, 32]} />
        <shaderMaterial
          ref={shaderMatRef}
          vertexShader={energyCoreVertexShader}
          fragmentShader={energyCoreFragmentShader}
          uniforms={uniforms}
          transparent
        />
      </mesh>

      {/* Outer Wireframe Lattice */}
      <mesh ref={wireRef}>
        <icosahedronGeometry args={[1.72, 1]} />
        <meshBasicMaterial
          color="#22d3ee"
          wireframe
          transparent
          opacity={0.28}
        />
      </mesh>

      {/* Orbital Rings */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[2.25, 0.015, 16, 120]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#22d3ee"
          emissiveIntensity={1.6}
          roughness={0.2}
        />
      </mesh>

      <mesh ref={ring2Ref}>
        <torusGeometry args={[2.65, 0.012, 16, 120]} />
        <meshStandardMaterial
          color="#a855f7"
          emissive="#a855f7"
          emissiveIntensity={1.5}
          roughness={0.2}
        />
      </mesh>
    </group>
  );
}

function FloatingGeometries({ reducedMotion }: { reducedMotion: boolean }) {
  const speed = reducedMotion ? 0 : 1.4;

  return (
    <group>
      <Float speed={speed} rotationIntensity={0.8} floatIntensity={0.9}>
        <mesh position={[-3.4, 1.8, -2.5]}>
          <octahedronGeometry args={[0.45, 0]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#0891b2"
            emissiveIntensity={0.6}
            wireframe
          />
        </mesh>
      </Float>

      <Float speed={speed * 0.8} rotationIntensity={1.0} floatIntensity={1.1}>
        <mesh position={[-2.8, -1.7, -1.8]}>
          <torusKnotGeometry args={[0.36, 0.1, 64, 8]} />
          <meshStandardMaterial
            color="#a855f7"
            emissive="#7e22ce"
            emissiveIntensity={0.5}
            metalness={0.7}
            roughness={0.2}
          />
        </mesh>
      </Float>

      <Float speed={speed * 1.1} rotationIntensity={0.6} floatIntensity={0.8}>
        <mesh position={[3.8, -1.9, -2.2]}>
          <dodecahedronGeometry args={[0.42, 0]} />
          <meshStandardMaterial
            color="#60a5fa"
            emissive="#2563eb"
            emissiveIntensity={0.55}
            wireframe
          />
        </mesh>
      </Float>
    </group>
  );
}

function CameraParallax({ reducedMotion }: { reducedMotion: boolean }) {
  useFrame(({ camera, pointer }) => {
    if (reducedMotion) return;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointer.x * 0.45, 0.04);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, pointer.y * 0.3, 0.04);
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export function HeroCanvas() {
  const webglSupported = useWebGLSupport();
  const reducedMotion = usePrefersReducedMotion();

  if (!webglSupported) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute right-[10%] top-[20%] h-80 w-80 rounded-full bg-cyan-500/20 blur-[110px]" />
        <div className="absolute left-[15%] bottom-[15%] h-96 w-96 rounded-full bg-purple-600/20 blur-[130px]" />
      </div>
    );
  }

  return (
    <div className="absolute inset-0 z-0" aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 6.2], fov: 50 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.45} />
        <pointLight position={[5, 4, 5]} intensity={2.2} color="#22d3ee" />
        <pointLight position={[-5, -3, 3]} intensity={1.8} color="#a855f7" />
        <spotLight position={[0, 6, 4]} angle={0.45} penumbra={0.8} intensity={1.4} color="#3b82f6" />

        <GalaxyParticles count={1200} reducedMotion={reducedMotion} />
        {!reducedMotion && (
          <Sparkles
            count={65}
            scale={[10, 6, 6]}
            size={1.8}
            speed={0.35}
            color="#38bdf8"
          />
        )}
        <EnergyCore reducedMotion={reducedMotion} />
        <FloatingGeometries reducedMotion={reducedMotion} />
        <CameraParallax reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
