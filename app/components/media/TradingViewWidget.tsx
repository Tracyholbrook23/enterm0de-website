"use client";

import { useEffect, useRef } from "react";

/** Generic wrapper for TradingView's official free embeddable widgets
 * (Ticker Tape, Market Overview, etc.) — real, live market data with no
 * API key or custom backend needed, same "free third-party embed"
 * pattern this site already uses for the Instagram feed (SnapWidget).
 * These ship as a container div plus a <script> tag whose JSON text body
 * configures the widget; TradingView's runtime reads that script and
 * injects an iframe into the container, including its own small
 * "powered by TradingView" credit link (required on the free tier). */
export default function TradingViewWidget({
  scriptSrc,
  configJson,
  height = 400,
  className,
}: {
  scriptSrc: string;
  configJson: string;
  height?: number | string;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    el.innerHTML = "";
    const widgetDiv = document.createElement("div");
    widgetDiv.className = "tradingview-widget-container__widget";
    el.appendChild(widgetDiv);

    const script = document.createElement("script");
    script.type = "text/javascript";
    script.src = scriptSrc;
    script.async = true;
    script.text = configJson;
    el.appendChild(script);

    return () => {
      el.innerHTML = "";
    };
  }, [scriptSrc, configJson]);

  return (
    <div
      ref={containerRef}
      className={`tradingview-widget-container w-full ${className ?? ""}`}
      style={{ height }}
    />
  );
}
