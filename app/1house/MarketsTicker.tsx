"use client";

import TradingViewWidget from "../components/media/TradingViewWidget";

// Real, live prices via TradingView's free Ticker Tape widget — same one
// 1House's own app is built on (see the small TradingView badge in their
// "Markets at a glance" screen).
const CONFIG = JSON.stringify({
  symbols: [
    { proName: "OANDA:XAUUSD", title: "Gold" },
    { proName: "FX:EURUSD", title: "EUR/USD" },
    { proName: "FX:GBPUSD", title: "GBP/USD" },
    { proName: "FOREXCOM:SPXUSD", title: "S&P 500" },
    { proName: "FOREXCOM:NSXUSD", title: "Nasdaq" },
    { proName: "BITSTAMP:BTCUSD", title: "Bitcoin" },
  ],
  showSymbolLogo: true,
  colorTheme: "dark",
  isTransparent: true,
  // "adaptive" was letting TradingView decide per container width — wide
  // desktop containers had room to fit every symbol inline, so it picked
  // a static, non-scrolling layout there (mobile's narrower width forced
  // the scrolling ticker layout instead). Forcing "regular" always uses
  // the continuously-scrolling ticker-tape behavior, on any screen size.
  displayMode: "regular",
  locale: "en",
});

export default function MarketsTicker() {
  return (
    <TradingViewWidget
      scriptSrc="https://s3.tradingview.com/external-embedding/embed-widget-ticker-tape.js"
      configJson={CONFIG}
      height={58}
    />
  );
}
