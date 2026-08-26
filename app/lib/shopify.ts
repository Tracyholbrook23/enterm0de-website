export type StorefrontProduct = {
  id: string;
  handle: string;
  title: string;
  description: string;
  featuredImage: { url: string; altText: string | null } | null;
  images: Array<{ url: string; altText: string | null }>;
  price: { amount: string; currencyCode: string };
  variants: Array<{
    id: string;
    title: string;
    availableForSale: boolean;
    price: { amount: string; currencyCode: string };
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

export async function getProducts(store: StoreKey, buyerIp?: string): Promise<StorefrontProduct[]> {
  const data = await shopifyFetch<{
    products: {
      nodes: Array<{
        id: string;
        handle: string;
        title: string;
        description: string;
        featuredImage: StorefrontProduct["featuredImage"];
        images: { nodes: StorefrontProduct["images"] };
        priceRange: { minVariantPrice: StorefrontProduct["price"] };
        variants: { nodes: StorefrontProduct["variants"] };
      }>;
    };
  }>(
    store,
    `
    query MarketplaceProducts {
      products(first: 24, sortKey: CREATED_AT, reverse: true) {
        nodes {
          id
          handle
          title
          description
          featuredImage { url altText }
          images(first: 10) { nodes { url altText } }
          priceRange { minVariantPrice { amount currencyCode } }
          variants(first: 50) {
            nodes { id title availableForSale price { amount currencyCode } }
          }
        }
      }
    }
  `,
    undefined,
    buyerIp,
  );

  return data.products.nodes.map((product) => ({
    ...product,
    price: product.priceRange.minVariantPrice,
    variants: product.variants.nodes,
    images: product.images.nodes,
  }));
}
