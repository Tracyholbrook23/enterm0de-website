"use client";

import TradingViewWidget from "../components/media/TradingViewWidget";

// Real, live market data via TradingView's free Market Overview widget —
// tabbed watchlist + chart, tinted to the trading page's cyan accent.
// Gold/XAUUSD (what Mo trades) leads both the Forex and Commodities tabs.
const CONFIG = JSON.stringify({
  colorTheme: "dark",
  dateRange: "12M",
  showChart: true,
  locale: "en",
  isTransparent: true,
  showSymbolLogo: true,
  showFloatingTooltip: false,
  width: "100%",
  height: "460",
  plotLineColorGrowing: "rgba(34, 211, 238, 1)",
  plotLineColorFalling: "rgba(34, 211, 238, 1)",
  gridLineColor: "rgba(255, 255, 255, 0.06)",
  scaleFontColor: "rgba(245, 245, 245, 0.5)",
  belowLineFillColorGrowing: "rgba(34, 211, 238, 0.12)",
  belowLineFillColorFalling: "rgba(34, 211, 238, 0.12)",
  belowLineFillColorGrowingBottom: "rgba(34, 211, 238, 0)",
  belowLineFillColorFallingBottom: "rgba(34, 211, 238, 0)",
  symbolActiveColor: "rgba(34, 211, 238, 0.12)",
  tabs: [
    {
      title: "Forex",
      symbols: [
        { s: "OANDA:XAUUSD", d: "Gold" },
        { s: "FX:EURUSD" },
        { s: "FX:GBPUSD" },
        { s: "FX:USDJPY" },
      ],
      originalTitle: "Forex",
    },
    {
      title: "Commodities",
      symbols: [
        { s: "OANDA:XAUUSD", d: "Gold" },
        { s: "OANDA:XAGUSD", d: "Silver" },
        { s: "TVC:USOIL", d: "Crude Oil" },
      ],
      originalTitle: "Commodities",
    },
    {
      title: "Crypto",
      symbols: [{ s: "BITSTAMP:BTCUSD" }, { s: "BITSTAMP:ETHUSD" }],
      originalTitle: "Crypto",
    },
    {
      title: "Indices",
      symbols: [
        { s: "FOREXCOM:SPXUSD", d: "S&P 500" },
        { s: "FOREXCOM:NSXUSD", d: "Nasdaq 100" },
        { s: "FOREXCOM:DJI", d: "Dow 30" },
      ],
      originalTitle: "Indices",
    },
  ],
});

export default function MarketOverview() {
  return (
    <TradingViewWidget
      scriptSrc="https://s3.tradingview.com/external-embedding/embed-widget-market-overview.js"
      configJson={CONFIG}
      height={460}
      className="overflow-hidden rounded-2xl border border-white/10"
    />
  );
}
