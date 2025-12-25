import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, Sparkles, Float, MeshDistortMaterial, Sphere } from '@react-three/drei';

function AnimatedCore() {
  const mesh = useRef();
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (mesh.current) {
        mesh.current.rotation.x = t * 0.1;
        mesh.current.rotation.y = t * 0.15;
    }
  });

  return (
    <Sphere args={[1, 64, 64]} scale={1.5}>
      <MeshDistortMaterial
        color="#2a0a40"
        envMapIntensity={1}
        clearcoat={1}
        clearcoatRoughness={0.1}
        metalness={0.9}
        roughness={0.1}
        distort={0.4}
        speed={2}
      />
    </Sphere>
  );
}

export default function Background3D() {
  return (
    <div className="canvas-container" style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -1 }}>
      <Canvas camera={{ position: [0, 0, 5] }}>
        <fog attach="fog" args={['#050505', 5, 20]} />
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} color="#00f3ff" />
        <directionalLight position={[-10, -5, -5]} intensity={1} color="#ff00ff" />
        
        <Stars radius={50} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
        <Sparkles count={300} scale={12} size={2} speed={0.4} opacity={0.7} color="#bc13fe" />
        <Sparkles count={200} scale={10} size={3} speed={0.3} opacity={0.5} color="#00f3ff" />

        <Float speed={2} rotationIntensity={0.5} floatIntensity={1} floatingRange={[-0.5, 0.5]}>
            <AnimatedCore />
        </Float>
      </Canvas>
    </div>
  );
}
