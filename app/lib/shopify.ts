export type StorefrontProduct = {
  id: string;
  handle: string;
  title: string;
  description: string;
  featuredImage: { url: string; altText: string | null } | null;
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

function getShopifyConfig() {
  const domain = process.env.SHOPIFY_STORE_DOMAIN;
  const token = process.env.SHOPIFY_STOREFRONT_PRIVATE_TOKEN;

  if (!domain || !token) {
    throw new Error("Shopify storefront credentials are not configured.");
  }

  return { domain, token };
}

export async function shopifyFetch<T>(
  query: string,
  variables?: Record<string, unknown>,
  buyerIp?: string,
) {
  const { domain, token } = getShopifyConfig();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    "Shopify-Storefront-Private-Token": token,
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

export async function getProducts(buyerIp?: string): Promise<StorefrontProduct[]> {
  const data = await shopifyFetch<{
    products: {
      nodes: Array<{
        id: string;
        handle: string;
        title: string;
        description: string;
        featuredImage: StorefrontProduct["featuredImage"];
        priceRange: { minVariantPrice: StorefrontProduct["price"] };
        variants: { nodes: StorefrontProduct["variants"] };
      }>;
    };
  }>(`
    query SenegalProducts {
      products(first: 24, sortKey: CREATED_AT, reverse: true) {
        nodes {
          id
          handle
          title
          description
          featuredImage { url altText }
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
  }));
}
