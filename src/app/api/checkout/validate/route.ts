import { getPublicProducts } from "@/lib/catalog";

export async function POST(request: Request) {
  const body = (await request.json()) as {
    items?: Array<{ id: number; quantity?: number }>;
  };
  const products = await getPublicProducts();
  const blocked: Array<{ id: number; reason: string }> = [];

  for (const item of body.items ?? []) {
    const product = products.find((entry) => entry.id === item.id);
    if (!product) {
      blocked.push({ id: item.id, reason: "Product is unavailable" });
      continue;
    }
    if (!product.inStock || product.stock < (item.quantity ?? 1)) {
      blocked.push({ id: item.id, reason: "Out of stock" });
    }
  }

  if (blocked.length > 0) {
    return Response.json({ ok: false, blocked }, { status: 409 });
  }

  return Response.json({ ok: true });
}
