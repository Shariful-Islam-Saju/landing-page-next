"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF, Environment } from "@react-three/drei";
import * as THREE from "three";

function Model({ path }: { path: string }) {
  const { scene } = useGLTF(path);

  // Optimize materials for realistic lighting
  scene.traverse((child: any) => {
    if (child.isMesh) {
      child.castShadow = true;
      child.receiveShadow = true;
      if (child.material) {
        child.material.roughness = 0.25;
        child.material.metalness = 0.9;
      }
    }
  });

  // Move model a bit upward
  return <primitive object={scene} scale={5} position={[0, 0.4, 0]} />;
}

export default function ThreeModel() {
  return (
    <div className="w-screen h-screen">
      <Canvas
        shadows
        camera={{ position: [3, 3, 6], fov: 40 }}
        style={{ width: "100%", height: "100%" }}
      >
        {/* 💡 Main bright light (front-top) */}
        <directionalLight
          position={[0, 5, 6]} // slightly higher & in front
          intensity={4.5} // full brightness
          color="#ffffff"
          castShadow
          shadow-mapSize-width={4096}
          shadow-mapSize-height={4096}
        />

        {/* ✨ Strong ambient light for soft brightness everywhere */}
        <ambientLight intensity={1.5} color="#ffffff" />

        {/* Soft fill lights for realistic shading */}
        <directionalLight
          position={[5, 5, 5]}
          intensity={1.8}
          color="#ffffff"
        />
        <directionalLight
          position={[-5, 3, 5]}
          intensity={1.5}
          color="#ffffff"
        />
        <directionalLight
          position={[0, 10, 0]}
          intensity={1.5}
          color="#ffffff"
        />

        {/* Realistic environment reflections */}
        <Environment preset="sunset" background={false} />

        {/* The model */}
        <Model path="/kaba.glb" />

        {/* Camera controls */}
        <OrbitControls
          enablePan={false}
          enableZoom={true}
          rotateSpeed={0.7}
          minDistance={2}
          maxDistance={15}
          target={[0, 0, 0]}
        />
      </Canvas>
    </div>
  );
}
