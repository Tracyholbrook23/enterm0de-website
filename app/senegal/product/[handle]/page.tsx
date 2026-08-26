import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductByHandle, type StoreKey } from "../../../lib/shopify";
import { STORE_ACCENT, textAccent } from "../../marketplaceUtils";
import ProductDetailView from "./ProductDetailView";

type PageProps = {
  params: Promise<{ handle: string }>;
  searchParams: Promise<{ store?: string }>;
};

function resolveStore(storeParam: string | undefined): StoreKey {
  return storeParam === "collectives" ? "collectives" : "senegal";
}

export async function generateMetadata({ params, searchParams }: PageProps): Promise<Metadata> {
  const [{ handle }, { store: storeParam }] = await Promise.all([params, searchParams]);
  const store = resolveStore(storeParam);
  const product = await getProductByHandle(store, handle).catch(() => null);

  if (!product) {
    return { title: "Product Not Found — MØDE Marketplace" };
  }

  return {
    title: `${product.title} — MØDE Marketplace`,
    description: product.description ? product.description.slice(0, 160) : `Shop ${product.title} on MØDE Marketplace.`,
  };
}

export default async function ProductPage({ params, searchParams }: PageProps) {
  const [{ handle }, { store: storeParam }] = await Promise.all([params, searchParams]);
  const store = resolveStore(storeParam);
  const product = await getProductByHandle(store, handle).catch(() => null);

  if (!product) notFound();

  const accent = STORE_ACCENT[store];
  const storeLabel = store === "collectives" ? "MØDE Collectives" : "Senegal Marketplace";

  return (
    <main className="relative flex-1 pt-16 text-neutral-900">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_0%,rgba(230,72,60,0.06),transparent_35%),linear-gradient(180deg,#ffffff_0%,#f8f6f2_100%)]" />

      <nav aria-label="Breadcrumb" className="mx-auto max-w-6xl px-4 pt-8 sm:px-8">
        <ol className="flex flex-wrap items-center gap-2 font-body text-[11px] tracking-[0.14em] text-neutral-500">
          <li><Link href="/" className="hover:text-neutral-800">HOME</Link></li>
          <li aria-hidden>/</li>
          <li><Link href="/senegal" className="hover:text-neutral-800">MARKETPLACE</Link></li>
          <li aria-hidden>/</li>
          <li style={{ color: textAccent(accent) }}>{storeLabel.toUpperCase()}</li>
          <li aria-hidden>/</li>
          <li className="text-neutral-700">{product.title}</li>
        </ol>
      </nav>

      <ProductDetailView product={product} store={store} accent={accent} />
    </main>
  );
}
