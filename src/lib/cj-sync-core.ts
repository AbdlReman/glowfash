import { CJ_PRODUCTS } from "@/data/cj-catalog";
import { CJ_SUPPLIERS } from "@/data/cj-supplier";
import { saveCatalogProduct, saveSupplierSync, readCatalogStore } from "@/lib/catalog-store";
import { getProduct, type CjVariant } from "@/lib/cj-core";

function toNumber(value: number | string | undefined) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function isGoldVariant(variant: CjVariant) {
  const label = `${variant.variantKey ?? ""} ${variant.variantNameEn ?? ""} ${variant.variantSku ?? ""}`.toLowerCase();
  if (label.includes("silver") || label.includes("white gold") || label.includes("rose")) {
    return label.includes("gold") && !label.includes("white gold");
  }
  return label.includes("gold") || label.trim().length === 0;
}

function summarizeVariant(variant: CjVariant) {
  const inventories = variant.inventories ?? [];
  const stock = inventories.reduce((sum, item) => sum + (item.totalInventory ?? 0), 0);
  const usStock = inventories
    .filter((item) => item.countryCode === "US")
    .reduce((sum, item) => sum + (item.totalInventory ?? 0), 0);
  const cnStock = inventories
    .filter((item) => item.countryCode === "CN")
    .reduce((sum, item) => sum + (item.totalInventory ?? 0), 0);

  return {
    vid: variant.vid,
    variantSku: variant.variantSku,
    label: variant.variantKey || variant.variantNameEn || "Gold",
    image: variant.variantImage,
    cost: toNumber(variant.variantSellPrice),
    stock,
    usStock,
    cnStock,
    available: stock >= 5,
  };
}

function isOffShelf(status: string | number | undefined) {
  const value = String(status ?? "").toLowerCase();
  return value === "0" || value === "3" || value === "offline" || value === "removed" || value === "offshelf";
}

export async function syncProduct(slug: string) {
  const product = CJ_PRODUCTS.find((item) => item.slug === slug);
  const supplier = CJ_SUPPLIERS.find((item) => item.slug === slug);
  if (!product || !supplier) {
    throw new Error(`Unknown CJ product: ${slug}`);
  }

  const store = await readCatalogStore();
  const saved = store.suppliers[slug];
  const cjProduct = await getProduct({
    pid: saved?.pid,
    productSku: saved?.productSku ?? supplier.sku,
  });

  if (!cjProduct) {
    throw new Error(`CJ product not found for ${slug}`);
  }

  const variants = (cjProduct.variants ?? [])
    .filter(isGoldVariant)
    .map(summarizeVariant);
  const sellable = variants.length > 0 ? variants : (cjProduct.variants ?? []).map(summarizeVariant);
  const stock = sellable.reduce((sum, variant) => sum + variant.stock, 0);
  const available = !isOffShelf(cjProduct.status) && sellable.some((variant) => variant.available);
  const cost = toNumber(cjProduct.sellPrice) || supplier.cost;

  if (product.numericPrice < cost * 4) {
    console.warn(`Thin margin for ${slug}: retail ${product.numericPrice} vs cost ${cost}`);
  }

  await saveCatalogProduct({
    slug,
    stock: available ? stock : 0,
    inStock: available,
    price: product.numericPrice,
    compareAtPrice: product.compareAtPrice,
    variants: sellable,
    lastSyncedAt: new Date().toISOString(),
  });

  await saveSupplierSync(slug, {
    pid: cjProduct.pid,
    productSku: cjProduct.productSku,
    cost,
    lastSyncedAt: new Date().toISOString(),
    lastSyncStatus: "ok",
  });

  return {
    slug,
    stock: available ? stock : 0,
    inStock: available,
  };
}

export async function syncAll() {
  const synced: string[] = [];
  const failed: Array<{ slug: string; error: string }> = [];
  const outOfStock: string[] = [];

  for (const product of CJ_PRODUCTS) {
    const slug = product.slug as string;
    try {
      const result = await syncProduct(slug);
      synced.push(slug);
      if (!result.inStock) outOfStock.push(slug);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Sync failed";
      failed.push({ slug, error: message });
      await saveSupplierSync(slug, {
        lastSyncedAt: new Date().toISOString(),
        lastSyncStatus: "error",
        lastError: message,
      });
    }
  }

  return { synced, failed, outOfStock };
}
