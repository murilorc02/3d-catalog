"use client";

import { Dispatch, SetStateAction } from "react";
import { HexColorPicker } from "react-colorful";
import { EnvironmentType } from "../../types/environment";
import styles from "./Customizer.module.css";

export function Customizer({
  env,
  color,
  lightColor,
  onChangeEnv,
  onChangeColor,
  onChangeLightColor,
}: {
  env: EnvironmentType;
  color: string;
  lightColor: string;
  onChangeEnv: Dispatch<SetStateAction<EnvironmentType>>;
  onChangeColor: Dispatch<SetStateAction<string>>;
  onChangeLightColor: Dispatch<SetStateAction<string>>;
}) {
  const environments: EnvironmentType[] = [
    "apartment",
    "city",
    "dawn",
    "forest",
    "lobby",
    "night",
    "park",
    "studio",
    "sunset",
    "warehouse",
  ];

  return (
    <div className="max-w-100 w-100 min-h-fit flex flex-col absolute right-0 bottom-0 m-12 bg-[#1818186b] p-5 gap-12 rounded-2xl text-[#b9b9b9]">
      <div className="flex flex-row justify-between gap-x-18">
        <p>Environment</p>
        <select
          onChange={(e) => onChangeEnv(e.target.value as EnvironmentType)}
          value={env}
          className={`max-w-50 border bg-[#181818] border-slate-400 rounded-md p-2 ${styles["right-col"]}`}
        >
          <option value={undefined} disabled>
            -- Select an option --
          </option>
          {environments.map((envItem) => (
            <option key={envItem} value={envItem}>
              {envItem!.charAt(0).toUpperCase() + envItem!.slice(1)}
            </option>
          ))}
        </select>
      </div>
      <div className="flex flex-row justify-between gap-x-18">
        <div>
          <p>Color</p>
        </div>
        <div className="flex flex-col gap-3">
          <HexColorPicker
            color={color}
            onChangeEnd={onChangeColor}
            className={`max-h-32 ${styles["right-col"]}`}
          />
          <input
            type="text"
            value={color}
            maxLength={7}
            onChange={(e) => onChangeColor(e.target.value)}
            className={`border-l-10 rounded-md text-center border border-slate-400 pr-2.5 ${styles["right-col"]}`}
            style={{ borderLeftColor: color }}
          ></input>
        </div>
      </div>
      <div className="flex flex-row justify-between gap-x-18">
        <div>
          <p>Light</p>
        </div>
        <div className="flex flex-col gap-3">
          <HexColorPicker
            color={lightColor}
            onChangeEnd={onChangeLightColor}
            className={`max-h-32 ${styles["right-col"]}`}
          />
          <input
            type="text"
            value={lightColor}
            maxLength={7}
            onChange={(e) => onChangeLightColor(e.target.value)}
            className={`border-l-10 rounded-md text-center border border-slate-400 pr-2.5 ${styles["right-col"]}`}
            style={{ borderLeftColor: lightColor }}
          ></input>
        </div>
      </div>
    </div>
  );
}
