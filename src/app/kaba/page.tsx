"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF, Environment } from "@react-three/drei";
import * as THREE from "three";

function Model({ path }) {
  const { scene } = useGLTF(path); // Load the GLB file
  return <primitive object={scene} scale={1.5} />;
}

export default function ThreeModel() {
  return (
    <div className="w-full h-[500px]">
      <Canvas
        camera={{ position: [3, 3, 3] }}
        gl={{ outputColorSpace: THREE.SRGBColorSpace, toneMapping: THREE.ACESFilmicToneMapping }}
      >
        {/* Lights */}
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <Environment preset="studio" />

        {/* Your GLB Model */}
        <Model path="/kaba.glb" />

        {/* Touch & Mouse Controls */}
        <OrbitControls
          enablePan={false} // disable drag move
          enableZoom={true} // allow pinch / scroll zoom
          rotateSpeed={0.5} // speed of rotation
        />
      </Canvas>
    </div>
  );
}

useGLTF.preload("/kaba.glb");
