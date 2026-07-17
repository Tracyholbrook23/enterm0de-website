"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";

type TransitionContextValue = {
  go: (href: string) => void;
  visible: boolean;
};

const TransitionContext = createContext<TransitionContextValue>({
  go: () => {},
  visible: true,
});

export const usePageTransition = () => useContext(TransitionContext);

const FADE_MS = 220;

/** Provides the crossfade-navigation context to the *whole* app (Nav,
 * routed page content, Footer) so any TLink anywhere — including in Nav,
 * which sits outside the routed page tree — gets the real `go` handler
 * instead of the inert default. Only PageFade (rendered around the
 * routed page content) actually applies the fade, so Nav/Footer stay
 * visually stable across navigations while the page between them
 * crossfades. */
export function PageTransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [visible, setVisible] = useState(true);
  const pendingHref = useRef<string | null>(null);
  const isFirstRender = useRef(true);

  const go = (href: string) => {
    if (href === pathname) return;
    pendingHref.current = href;
    setVisible(false);
  };

  useEffect(() => {
    if (!visible && pendingHref.current) {
      const t = setTimeout(() => {
        router.push(pendingHref.current!);
        pendingHref.current = null;
      }, FADE_MS);
      return () => clearTimeout(t);
    }
  }, [visible, router]);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    window.scrollTo(0, 0);
    const raf1 = requestAnimationFrame(() => {
      requestAnimationFrame(() => setVisible(true));
    });
    return () => cancelAnimationFrame(raf1);
  }, [pathname]);

  return (
    <TransitionContext.Provider value={{ go, visible }}>
      {children}
    </TransitionContext.Provider>
  );
}

/** Wraps just the routed page content (place between Nav and Footer) in
 * the fading div. */
export function PageFade({ children }: { children: React.ReactNode }) {
  const { visible } = usePageTransition();
  return (
    <div
      className="flex flex-1 flex-col"
      style={{ opacity: visible ? 1 : 0, transition: `opacity ${FADE_MS}ms ease` }}
    >
      {children}
    </div>
  );
}
