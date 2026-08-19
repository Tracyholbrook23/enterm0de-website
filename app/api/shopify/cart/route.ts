import { shopifyFetch, type StoreKey } from "../../../lib/shopify";

type CartLine = { merchandiseId: string; quantity: number };

export async function POST(request: Request) {
  let lines: CartLine[];
  let store: StoreKey;

  try {
    const body = (await request.json()) as { lines?: CartLine[]; store?: string };
    store = body.store === "collectives" ? "collectives" : "senegal";
    lines = body.lines?.filter(
      (line) =>
        typeof line.merchandiseId === "string" &&
        Number.isInteger(line.quantity) &&
        line.quantity > 0 &&
        line.quantity <= 99,
    ) ?? [];
  } catch {
    return Response.json({ error: "Invalid cart request." }, { status: 400 });
  }

  if (!lines.length || lines.length > 50) {
    return Response.json({ error: "Your cart is empty or invalid." }, { status: 400 });
  }

  try {
    const data = await shopifyFetch<{
      cartCreate: {
        cart: { checkoutUrl: string } | null;
        userErrors: Array<{ message: string }>;
      };
    }>(
      store,
      `
        mutation CreateCart($input: CartInput!) {
          cartCreate(input: $input) {
            cart { checkoutUrl }
            userErrors { message }
          }
        }
      `,
      { input: { lines } },
    );

    const error = data.cartCreate.userErrors[0]?.message;
    if (error || !data.cartCreate.cart?.checkoutUrl) {
      return Response.json({ error: error ?? "Unable to start checkout." }, { status: 400 });
    }

    return Response.json({ checkoutUrl: data.cartCreate.cart.checkoutUrl });
  } catch {
    return Response.json({ error: "Unable to connect to checkout. Please try again." }, { status: 502 });
  }
}
