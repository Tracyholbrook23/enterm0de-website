export type StorefrontProduct = {
  id: string;
  handle: string;
  title: string;
  description: string;
  productType: string;
  category: string | null;
  tags: string[];
  featuredImage: { url: string; altText: string | null } | null;
  images: Array<{ url: string; altText: string | null }>;
  price: { amount: string; currencyCode: string };
  /** Product-level option definitions (e.g. { name: "Color", values: ["Black",
   * "Orange", "Gold"] }) — used to detect a color-like option so the
   * storefront can render clickable color swatches instead of a plain
   * variant dropdown. */
  options: Array<{ name: string; values: string[] }>;
  variants: Array<{
    id: string;
    title: string;
    sku: string | null;
    availableForSale: boolean;
    price: { amount: string; currencyCode: string };
    compareAtPrice: { amount: string; currencyCode: string } | null;
    /** This variant's own option values, e.g. [{ name: "Color", value: "Black" }]. */
    selectedOptions: Array<{ name: string; value: string }>;
    /** The photo assigned to this specific variant in Shopify admin, if any —
     * lets the gallery jump to the matching photo when a color is picked. */
    image: { url: string; altText: string | null } | null;
  }>;
};

type ShopifyResponse<T> = {
  data?: T;
  errors?: Array<{ message: string }>;
};

const SHOPIFY_API_VERSION = "2026-01";

/** MØDE Marketplace is two separate Shopify stores under one page:
 * Senegal Marketplace (modesenegal.shop, live) and MØDE Collectives
 * (modecollectives.com, credentials not added yet). Each store key maps to
 * its own pair of env vars so they can go live independently. */
export type StoreKey = "senegal" | "collectives";

const STORE_ENV: Record<StoreKey, { domainVar: string; tokenVar: string }> = {
  senegal: {
    domainVar: "SHOPIFY_STORE_DOMAIN",
    tokenVar: "SHOPIFY_STOREFRONT_PRIVATE_TOKEN",
  },
  collectives: {
    domainVar: "SHOPIFY_COLLECTIVES_STORE_DOMAIN",
    tokenVar: "SHOPIFY_COLLECTIVES_STOREFRONT_PRIVATE_TOKEN",
  },
};

function getShopifyConfig(store: StoreKey) {
  const { domainVar, tokenVar } = STORE_ENV[store];
  const domain = process.env[domainVar];
  const token = process.env[tokenVar];

  if (!domain || !token) {
    throw new Error(`Shopify storefront credentials are not configured for "${store}" (expected ${domainVar} / ${tokenVar}).`);
  }

  return { domain, token };
}

export async function shopifyFetch<T>(
  store: StoreKey,
  query: string,
  variables?: Record<string, unknown>,
  buyerIp?: string,
) {
  const { domain, token } = getShopifyConfig(store);
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    "X-Shopify-Storefront-Access-Token": token,
  };
  if (buyerIp) {
    headers["Shopify-Storefront-Buyer-IP"] = buyerIp;
  }

  const response = await fetch(
    `https://${domain}/api/${SHOPIFY_API_VERSION}/graphql.json`,
    {
      method: "POST",
      headers,
      body: JSON.stringify({ query, variables }),
      next: { revalidate: 300 },
    },
  );

  if (!response.ok) {
    const bodyText = await response.text().catch(() => "");
    throw new Error(`Shopify could not be reached (${response.status}). ${bodyText}`.trim());
  }

  const result = (await response.json()) as ShopifyResponse<T>;
  if (result.errors?.length || !result.data) {
    throw new Error(result.errors?.[0]?.message ?? "Shopify returned an invalid response.");
  }

  return result.data;
}

/** Shared field selection so the list query and the single-product lookup
 * stay in sync — both need the same shape for StorefrontProduct. */
const PRODUCT_FIELDS = `
  id
  handle
  title
  description
  productType
  category { name }
  tags
  featuredImage { url altText }
  images(first: 10) { nodes { url altText } }
  priceRange { minVariantPrice { amount currencyCode } }
  options { name values }
  variants(first: 50) {
    nodes {
      id
      title
      availableForSale
      sku
      price { amount currencyCode }
      compareAtPrice { amount currencyCode }
      selectedOptions { name value }
      image { url altText }
    }
  }
`;

type RawProduct = {
  id: string;
  handle: string;
  title: string;
  description: string;
  productType: string;
  category: { name: string } | null;
  tags: string[];
  featuredImage: StorefrontProduct["featuredImage"];
  images: { nodes: StorefrontProduct["images"] };
  priceRange: { minVariantPrice: StorefrontProduct["price"] };
  options: StorefrontProduct["options"];
  variants: { nodes: StorefrontProduct["variants"] };
};

function normalizeProduct(product: RawProduct): StorefrontProduct {
  return {
    ...product,
    price: product.priceRange.minVariantPrice,
    variants: product.variants.nodes,
    images: product.images.nodes,
    category: product.category?.name ?? null,
  };
}

export async function getProducts(store: StoreKey, buyerIp?: string): Promise<StorefrontProduct[]> {
  const data = await shopifyFetch<{ products: { nodes: RawProduct[] } }>(
    store,
    `
    query MarketplaceProducts {
      products(first: 24, sortKey: CREATED_AT, reverse: true) {
        nodes {
          ${PRODUCT_FIELDS}
        }
      }
    }
  `,
    undefined,
    buyerIp,
  );

  return data.products.nodes.map(normalizeProduct);
}

export async function getProductByHandle(
  store: StoreKey,
  handle: string,
  buyerIp?: string,
): Promise<StorefrontProduct | null> {
  const data = await shopifyFetch<{ product: RawProduct | null }>(
    store,
    `
    query MarketplaceProduct($handle: String!) {
      product(handle: $handle) {
        ${PRODUCT_FIELDS}
      }
    }
  `,
    { handle },
    buyerIp,
  );

  return data.product ? normalizeProduct(data.product) : null;
}
