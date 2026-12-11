"use client";

import { useState } from "react";
import { Customizer } from "./customizer/Customizer";
import { ModelViewer } from "./ModelViewer";
import { EnvironmentType } from "../types/environment";

export function ModelExperience() {
  const [selectedEnv, setSelectedEnv] = useState<EnvironmentType>("sunset");
  const [propColor, setPropColor] = useState("#DA3A00");
  const [lightColor, setLightColor] = useState("#FFF000");

  return (
    <div className="w-full h-dvh flex flex-row">
      <ModelViewer
        env={selectedEnv}
        color={propColor}
        lightColor={lightColor}
      />
      <Customizer
        env={selectedEnv}
        color={propColor}
        lightColor={lightColor}
        onChangeEnv={setSelectedEnv}
        onChangeColor={setPropColor}
        onChangeLightColor={setLightColor}
      />
    </div>
  );
}
