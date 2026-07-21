"use client";

import type { CSSProperties, ElementType, ReactNode } from "react";
import { useMotion } from "./MotionProvider";
import { useInViewOnce } from "./useInViewOnce";

/** Scroll-reveal wrapper: starts faded/translated down, animates to rest
 * the first time it's ~15% visible, then never replays. Travel distance
 * scales with the Motion toggle (Bold/Subtle). */
export default function Reveal({
  children,
  as,
  y = 40,
  className,
  style,
  id,
}: {
  children: ReactNode;
  as?: ElementType;
  y?: number;
  className?: string;
  style?: CSSProperties;
  id?: string;
}) {
  const Tag = (as ?? "div") as ElementType;
  const [ref, revealed] = useInViewOnce<HTMLElement>();
  const { boldness } = useMotion();

  return (
    <Tag
      ref={ref}
      id={id}
      className={className}
      style={{
        opacity: revealed ? 1 : 0,
        transform: revealed ? "translateY(0)" : `translateY(${y * boldness}px)`,
        transition: "opacity 0.8s ease, transform 0.8s cubic-bezier(.2,.8,.2,1)",
        ...style,
      }}
    >
      {children}
    </Tag>
  );
}
