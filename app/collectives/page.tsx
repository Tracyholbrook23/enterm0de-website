import type { Metadata } from "next";
import MarketplacePage from "../senegal/MarketplacePage";

export const metadata: Metadata = {
  title: "MØDE Collectives | MØDE",
  description:
    "Shop MØDE Collectives — authentic sneakers, streetwear, and jerseys. 100% authentic, zero replicas.",
};

export default function CollectivesPage() {
  return <MarketplacePage initialTab="collectives" />;
}
