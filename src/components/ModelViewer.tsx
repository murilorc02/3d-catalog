"use client";

import { Environment, OrbitControls, useGLTF } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect } from "react";
import type { MeshStandardMaterial } from "three";
import { EnvironmentType } from "../types/environment";

const STRIPES_MATERIAL = "Faixinhas | laranja Mega";
const HEX_COLOR = /^#[0-9a-f]{6}$/i;

function Trailer({ color }: { color: string }) {
  const { scene, materials } = useGLTF("/Trailer.glb");

  useEffect(() => {
    if (!HEX_COLOR.test(color)) return;
    const stripes = materials[STRIPES_MATERIAL] as MeshStandardMaterial;
    stripes.color.set(color);
  }, [materials, color]);

  return <primitive object={scene} />;
}

useGLTF.preload("/Trailer.glb");

export function ModelViewer({
  env,
  color,
  lightColor,
}: {
  env: EnvironmentType;
  color: string;
  lightColor: string;
}) {
  return (
    <div id="canvas-container" className="flex-1">
      <Canvas camera={{ position: [0, 2, 8] }}>
        <ambientLight intensity={0.1} />
        <directionalLight color={lightColor} position={[0, 0, 5]} />
        <Suspense fallback={null}>
          <Environment preset={env} />
          <Trailer color={color} />
        </Suspense>
        <OrbitControls />
      </Canvas>
    </div>
  );
}
