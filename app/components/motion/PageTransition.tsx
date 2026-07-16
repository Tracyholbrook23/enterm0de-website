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
};

const TransitionContext = createContext<TransitionContextValue>({
  go: () => {},
});

export const usePageTransition = () => useContext(TransitionContext);

const FADE_MS = 220;

/** Wraps the routed page content (not Nav/Footer, which stay put) and
 * drives a 220ms crossfade between routes: fade the current page out,
 * swap the route, fade the new page in, and scroll to top. Real
 * cross-page navigation in the App Router unmounts/remounts on push, so
 * this only fades the *in* transition on the new page reliably — the
 * *out* fade is triggered by TLink before the navigation happens. */
export default function PageTransition({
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
    <TransitionContext.Provider value={{ go }}>
      <div
        className="flex flex-1 flex-col"
        style={{ opacity: visible ? 1 : 0, transition: `opacity ${FADE_MS}ms ease` }}
      >
        {children}
      </div>
    </TransitionContext.Provider>
  );
}
