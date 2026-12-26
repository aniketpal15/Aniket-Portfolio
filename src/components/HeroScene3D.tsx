'use client';

import { Suspense, useMemo, useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

const RIM_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const RIM_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;

  void main() {
    float angle = atan(vUv.y - 0.5, vUv.x - 0.5);
    float wave = 0.5 + 0.5 * sin(angle * 3.0 + uTime * 1.4);
    vec3 cyan = vec3(0.0, 0.94, 1.0);
    vec3 amber = vec3(0.96, 0.62, 0.04);
    vec3 color = mix(cyan, amber, wave * 0.45);
    float alpha = 0.22 + 0.22 * sin(angle * 2.0 - uTime * 1.1);
    gl_FragColor = vec4(color, alpha);
  }
`;

function FloatingGeometryRig() {
  const groupRef = useRef<THREE.Group>(null);
  const shaderMatRef = useRef<THREE.ShaderMaterial>(null);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
    }),
    []
  );

  useFrame((state, delta) => {
    if (shaderMatRef.current) {
      shaderMatRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    }
    if (groupRef.current) {
      const targetX = pointerRef.current.y * 0.14;
      const targetY = pointerRef.current.x * 0.22;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, delta * 3);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, delta * 3);
    }
  });

  return (
    <group ref={groupRef}>
      {/* Custom GLSL Holographic Orbital Ring */}
      <mesh rotation={[Math.PI * 0.36, -0.22, 0.1]} position={[0, -0.1, -1.8]}>
        <torusGeometry args={[2.55, 0.014, 16, 128]} />
        <shaderMaterial
          ref={shaderMatRef}
          vertexShader={RIM_VERTEX_SHADER}
          fragmentShader={RIM_FRAGMENT_SHADER}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Secondary tilted amber-cyan wire ring */}
      <mesh rotation={[-Math.PI * 0.28, 0.35, 0.4]} position={[0.2, 0.15, -2.2]}>
        <torusGeometry args={[3.15, 0.008, 12, 128]} />
        <meshBasicMaterial color="#00f0ff" transparent opacity={0.14} />
      </mesh>

      {/* Floating Frosted-Glass Icosahedron (top-right) */}
      <Float speed={1.5} rotationIntensity={0.65} floatIntensity={0.8}>
        <mesh position={[3.1, 1.35, -1.4]} scale={0.58}>
          <icosahedronGeometry args={[1, 0]} />
          <meshPhysicalMaterial
            color="#d8f9ff"
            roughness={0.18}
            metalness={0.1}
            transmission={0.72}
            thickness={0.8}
            ior={1.45}
            transparent
            opacity={0.72}
          />
        </mesh>
      </Float>

      {/* Floating Frosted-Glass Octahedron (left-mid) */}
      <Float speed={1.25} rotationIntensity={0.55} floatIntensity={0.65}>
        <mesh position={[-3.25, -0.55, -1.6]} scale={0.48}>
          <octahedronGeometry args={[1, 0]} />
          <meshPhysicalMaterial
            color="#fef3c7"
            roughness={0.22}
            metalness={0.15}
            transmission={0.68}
            thickness={0.7}
            ior={1.4}
            transparent
            opacity={0.65}
          />
        </mesh>
      </Float>

      {/* Dark Obsidian Spheres with crisp rim highlights */}
      <Float speed={1.8} rotationIntensity={0.3} floatIntensity={0.7}>
        <mesh position={[-2.65, 1.55, -2.1]}>
          <sphereGeometry args={[0.32, 32, 32]} />
          <meshStandardMaterial color="#08080f" roughness={0.16} metalness={0.92} />
        </mesh>
      </Float>

      <Float speed={1.4} rotationIntensity={0.3} floatIntensity={0.6}>
        <mesh position={[2.85, -1.25, -1.9]}>
          <sphereGeometry args={[0.26, 32, 32]} />
          <meshStandardMaterial color="#090910" roughness={0.14} metalness={0.95} />
        </mesh>
      </Float>
    </group>
  );
}

export function HeroScene3D() {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 2,
        pointerEvents: 'none',
      }}
      aria-hidden="true"
    >
      <Suspense fallback={null}>
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 5.2], fov: 45 }}
          gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.28} />
          {/* Cyan & Amber rim lights */}
          <directionalLight position={[-4, 3, 2]} intensity={2.2} color="#00f0ff" />
          <directionalLight position={[4, -2, 2]} intensity={1.9} color="#f59e0b" />
          <pointLight position={[0, 2, -2]} intensity={1.4} color="#4c35de" />
          <FloatingGeometryRig />
        </Canvas>
      </Suspense>
    </div>
  );
}
