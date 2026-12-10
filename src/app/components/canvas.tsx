"use client";

import { Environment, OrbitControls, useGLTF } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";

function Trailer() {
  const { scene } = useGLTF("/Trailer.glb");
  return <primitive object={scene} />;
}

useGLTF.preload("/Trailer.glb");

export function ModelViewer() {
  return (
    <div id="canvas-container" style={{ width: "100vw", height: "100vh" }}>
      <Canvas camera={{ position: [0, 2, 8] }}>
        <ambientLight intensity={0.1} />
        <directionalLight color="orange" position={[0, 0, 5]} />
        <Suspense fallback={null}>
          <Environment preset="sunset" />
          <Trailer />
        </Suspense>
        <OrbitControls />
      </Canvas>
    </div>
  );
}
