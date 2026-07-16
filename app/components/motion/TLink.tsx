"use client";

import Link from "next/link";
import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react";
import { usePageTransition } from "./PageTransition";

type TLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
  children: ReactNode;
};

/** Drop-in replacement for next/link that triggers the shared 220ms
 * crossfade (see PageTransition) instead of navigating instantly. Falls
 * back to a normal navigation for hashes/external links. */
export default function TLink({ href, children, onClick, ...rest }: TLinkProps) {
  const { go } = usePageTransition();

  const isInternal = href.startsWith("/");

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (!isInternal || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) {
      return;
    }
    e.preventDefault();
    go(href);
  };

  return (
    <Link href={href} onClick={handleClick} {...rest}>
      {children}
    </Link>
  );
}
