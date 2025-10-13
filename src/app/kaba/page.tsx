"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF, Environment } from "@react-three/drei";

function Model({ path }: { path: string }) {
  const { scene } = useGLTF(path);
  return <primitive object={scene} scale={3} position={[0, -1, 0]} />;
}

export default function ThreeModel() {
  return (
    <div className="w-screen h-screen">
      {" "}
      {/* Full viewport */}
      <Canvas
        shadows
        camera={{ position: [5, 5, 5], fov: 50 }}
        style={{ width: "100%", height: "100%" }} // ensure canvas fills container
      >
        {/* Ambient light for basic illumination */}
        <ambientLight intensity={0.3} />

        {/* Screen-focused key light (front) */}
        <directionalLight
          position={[0, 2, 5]} // in front of the model
          intensity={1.5}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />

        {/* Fill light (soft shadows) */}
        <directionalLight position={[-5, 2, -5]} intensity={0.6} />

        {/* Rim/backlight for depth */}
        <directionalLight
          position={[0, 3, -5]}
          intensity={0.8}
          color="#ffffff"
        />

        {/* Studio-like environment for subtle reflections */}
        <Environment preset="studio" background={false} />

        {/* GLB Model */}
        <Model path="/kaba.glb" />

        {/* Touch & mouse controls */}
        <OrbitControls
          enablePan={false}
          enableZoom={true}
          rotateSpeed={0.7}
          minDistance={2}
          maxDistance={15}
        />
      </Canvas>
    </div>
  );
}
