"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { LightSpeed } from "../ui/light-speed";

type TransitionContextValue = {
  go: (href: string) => void;
  goWarp: (href: string) => void;
  visible: boolean;
};

const TransitionContext = createContext<TransitionContextValue>({
  go: () => {},
  goWarp: () => {},
  visible: true,
});

export const usePageTransition = () => useContext(TransitionContext);

const FADE_MS = 220;

// Length of the LightSpeed warp transition played when entering one of the
// four dimensions from the homepage cards (see DimensionCard/TLink `warp`
// prop) — shortened from the ~4s homepage intro so repeat navigation still
// feels snappy, and capped at 2s so it never runs longer than that intro.
const WARP_MS = 2000;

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
  const [warping, setWarping] = useState(false);
  const pendingHref = useRef<string | null>(null);
  const warpPendingHref = useRef<string | null>(null);
  const isFirstRender = useRef(true);

  const go = (href: string) => {
    if (href === pathname) return;
    pendingHref.current = href;
    setVisible(false);
  };

  const goWarp = (href: string) => {
    if (href === pathname) return;
    warpPendingHref.current = href;
    setWarping(true);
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
    if (warping && warpPendingHref.current) {
      const t = setTimeout(() => {
        router.push(warpPendingHref.current!);
        warpPendingHref.current = null;
      }, WARP_MS);
      return () => clearTimeout(t);
    }
  }, [warping, router]);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    window.scrollTo(0, 0);
    // The new page has mounted — safe to drop the warp overlay now (kept
    // alive until this point so there's never a frame of the destination
    // page peeking out before its own content is ready).
    setWarping(false);
    const raf1 = requestAnimationFrame(() => {
      requestAnimationFrame(() => setVisible(true));
    });
    return () => cancelAnimationFrame(raf1);
  }, [pathname]);

  return (
    <TransitionContext.Provider value={{ go, goWarp, visible }}>
      {children}
      <WarpOverlay active={warping} />
    </TransitionContext.Provider>
  );
}

/** Full-screen LightSpeed shader shown while `goWarp` is pending, in place
 * of the normal crossfade — same visual language as the homepage intro's
 * post-tap effect, just compressed to WARP_MS (2s) for repeat use when
 * entering a dimension from its card. */
function WarpOverlay({ active }: { active: boolean }) {
  if (!active) return null;
  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-void-black">
      <LightSpeed className="absolute inset-0 h-full w-full overflow-hidden" />
      <div className="intro-flash pointer-events-none absolute inset-0" />
    </div>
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
