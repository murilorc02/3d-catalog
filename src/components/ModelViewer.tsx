"use client";

import { Center, Environment, OrbitControls, useGLTF } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect } from "react";
import { Color, type MeshStandardMaterial } from "three";
import { EnvironmentType } from "../types/environment";

const STRIPES_MATERIAL = "Faixinhas | laranja Mega";
// Walls, Armário, Janelas, Balcão and Caixa interna dos pneus (shares "balcão")
const ACCENT_MATERIALS = ["Parede", "armario", "Janelas", "balcão"];
const HEX_COLOR = /^#[0-9a-f]{6}$/i;

// These textures paint orange next to grey areas on the same mesh, so we
// can't just tint the material. Instead we patch its shader to swap only the
// saturated (orange) texels for `uAccentColor`, keeping the texture's shading.
function patchAccentMaterial(material: MeshStandardMaterial) {
  if (material.userData.accentColor) return material.userData.accentColor as { value: Color };

  const accentColor = { value: new Color() };
  material.userData.accentColor = accentColor;

  material.onBeforeCompile = (shader) => {
    shader.uniforms.uAccentColor = accentColor;
    shader.fragmentShader = shader.fragmentShader
      .replace("void main() {", "uniform vec3 uAccentColor;\nvoid main() {")
      .replace(
        "#include <map_fragment>",
        /* glsl */ `
        #include <map_fragment>
        {
          vec3 texel = diffuseColor.rgb;
          float maxC = max(texel.r, max(texel.g, texel.b));
          float minC = min(texel.r, min(texel.g, texel.b));
          float saturation = (maxC - minC) / max(maxC, 1e-4);
          float accentMask = smoothstep(0.6, 0.95, saturation);
          // 0.79 = red channel of the texture's orange in linear space
          float shade = texel.r / 0.79;
          diffuseColor.rgb = mix(texel, uAccentColor * shade, accentMask);
        }
        `,
      );
  };
  material.customProgramCacheKey = () => "accent";
  material.needsUpdate = true;

  return accentColor;
}

function Trailer({ color }: { color: string }) {
  const { scene, materials } = useGLTF("/Trailer.glb");

  useEffect(() => {
    if (!HEX_COLOR.test(color)) return;
    const stripes = materials[STRIPES_MATERIAL] as MeshStandardMaterial;
    stripes.color.set(color);

    for (const name of ACCENT_MATERIALS) {
      patchAccentMaterial(materials[name] as MeshStandardMaterial).value.set(color);
    }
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
    <div
      id="canvas-container"
      className="flex-1"
      style={{
        backgroundColor: "#1B1B1B",
        backgroundImage: "radial-gradient(#353535 2px, transparent 2px)",
        backgroundSize: "40px 40px",
      }}
    >
      <Canvas camera={{ position: [0, 2, 8] }}>
        <ambientLight intensity={0.1} />
        <directionalLight color={lightColor} position={[0, 0, 5]} />
        <Suspense fallback={null}>
          <Environment preset={env} />
          <Center>
            <Trailer color={color} />
          </Center>
        </Suspense>
        <OrbitControls enablePan={false} />
      </Canvas>
    </div>
  );
}
