"use client";

import { createContext, useContext } from "react";

type Intensity = "bold" | "subtle";

type MotionContextValue = {
  intensity: Intensity;
  /** 1 in Bold, 0.55 in Subtle — multiply travel distances / particle
   * counts / lightning frequency by this. Currently pinned to Bold
   * everywhere (no client-facing toggle). */
  boldness: number;
};

const MotionContext = createContext<MotionContextValue>({
  intensity: "bold",
  boldness: 1,
});

export const useMotion = () => useContext(MotionContext);

/** Provides the motion intensity to the whole app. Pinned to "Bold" — the
 * Bold/Subtle toggle UI was removed, but the context stays in place since
 * Reveal/TiltChip/DimensionCard/ElectricField all read boldness from it. */
export default function MotionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <MotionContext.Provider value={{ intensity: "bold", boldness: 1 }}>
      {children}
    </MotionContext.Provider>
  );
}
