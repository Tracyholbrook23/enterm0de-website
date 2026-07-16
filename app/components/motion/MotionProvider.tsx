"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

type Intensity = "bold" | "subtle";

type MotionContextValue = {
  intensity: Intensity;
  /** 1 in Bold, 0.55 in Subtle — multiply travel distances / particle
   * counts / lightning frequency by this so "Subtle" scales amplitude down
   * without hiding anything. */
  boldness: number;
  toggle: () => void;
};

const MotionContext = createContext<MotionContextValue>({
  intensity: "bold",
  boldness: 1,
  toggle: () => {},
});

export const useMotion = () => useContext(MotionContext);

const STORAGE_KEY = "mode-motion-intensity";

export default function MotionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [intensity, setIntensity] = useState<Intensity>("bold");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      // Intentionally deferred to an effect (not a lazy useState
      // initializer): reading localStorage during the initial client
      // render would mismatch the server-rendered "Bold" default and
      // trigger a hydration error.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (saved === "bold" || saved === "subtle") setIntensity(saved);
    } catch {
      // ignore (private browsing / storage disabled)
    }
  }, []);

  const toggle = useCallback(() => {
    setIntensity((prev) => {
      const next: Intensity = prev === "bold" ? "subtle" : "bold";
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const boldness = intensity === "subtle" ? 0.55 : 1;

  return (
    <MotionContext.Provider value={{ intensity, boldness, toggle }}>
      {children}
    </MotionContext.Provider>
  );
}
