import type { Metadata } from "next";
import MarketplacePage from "./MarketplacePage";

export const metadata: Metadata = {
  title: "Senegal Marketplace | MØDE",
  description:
    "Shop MØDE Senegal Marketplace — authentic culture and craft imported directly from Senegal, West Africa.",
};

export default function SenegalPage() {
  return <MarketplacePage initialTab="senegal" />;
}
