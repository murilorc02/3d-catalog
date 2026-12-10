"use client";

import { Environment, OrbitControls, useGLTF } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { EnvironmentType } from "../types/environment";

function Trailer() {
  const { scene } = useGLTF("/Trailer.glb");
  return <primitive object={scene} />;
}

useGLTF.preload("/Trailer.glb");

export function ModelViewer({
  env,
  lightColor,
}: {
  env: EnvironmentType;
  lightColor: string;
}) {
  return (
    <div id="canvas-container" className="flex-1">
      <Canvas camera={{ position: [0, 2, 8] }}>
        <ambientLight intensity={0.1} />
        <directionalLight color={lightColor} position={[0, 0, 5]} />
        <Suspense fallback={null}>
          <Environment preset={env} />
          <Trailer />
        </Suspense>
        <OrbitControls />
      </Canvas>
    </div>
  );
}
