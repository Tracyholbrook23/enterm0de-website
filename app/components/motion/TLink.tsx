"use client";

import Link from "next/link";
import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react";
import { usePageTransition } from "./PageTransition";

type TLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
  children: ReactNode;
  /** Play the ~2.5s full-screen LightSpeed warp effect before navigating,
   * instead of the default 220ms crossfade. Used for the four homepage
   * dimension cards so entering a realm feels like a distinct event. */
  warp?: boolean;
};

/** Drop-in replacement for next/link that triggers the shared 220ms
 * crossfade (see PageTransition) instead of navigating instantly. Pass
 * `warp` to play the LightSpeed transition instead. Falls back to a
 * normal navigation for hashes/external links. */
export default function TLink({
  href,
  children,
  onClick,
  warp = false,
  ...rest
}: TLinkProps) {
  const { go, goWarp } = usePageTransition();

  const isInternal = href.startsWith("/");

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (!isInternal || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) {
      return;
    }
    e.preventDefault();
    if (warp) {
      goWarp(href);
    } else {
      go(href);
    }
  };

  return (
    <Link href={href} onClick={handleClick} {...rest}>
      {children}
    </Link>
  );
}
