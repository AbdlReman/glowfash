import { CJ_PRODUCTS } from "@/data/cj-catalog";
import { CJ_SUPPLIERS } from "@/data/cj-supplier";
import { saveCatalogProduct, saveSupplierSync, readCatalogStore } from "@/lib/catalog-store";
import { getProduct, type CjVariant } from "@/lib/cj-core";

const LETTER_PRODUCTS = new Set(["initial-letter-necklace", "initial-love-knot-bracelet"]);
const RING_PRODUCTS = new Set(["moissanite-cushion-ring", "opal-vintage-ring"]);
const STYLE_PRODUCTS = new Set(["mini-gold-claw-clips"]);
const SET_PRODUCTS = new Set(["zircon-gem-jewelry-set"]);

function toNumber(value: number | string | undefined) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function variantKeyText(variant: CjVariant) {
  return (variant.variantKey ?? "").toLowerCase().trim();
}

function isNonGoldVariant(variant: CjVariant) {
  const text = variantKeyText(variant);
  if (!text) return false;
  if (text.includes("white gold") || text.includes("rose gold") || text.includes("rose-gold")) {
    return true;
  }
  return /(^|[\s\-_/])(silver|black|blue|rose|pink|red|green|white|steel)([\s\-_/]|$)/.test(text);
}

function isGoldVariant(variant: CjVariant) {
  const text = variantKeyText(variant);
  if (isNonGoldVariant(variant)) return false;
  return text.includes("gold") || text.includes("golden") || text.includes("yellow") || text.length === 0;
}

function extractLetter(variant: CjVariant) {
  const source = (variant.variantKey ?? "").trim();
  const match = source.match(/^([A-Za-z])$/) || source.match(/(?:^|[\s\-_/])([A-Za-z])(?:$|[\s\-_/])/);
  return match?.[1]?.toUpperCase() ?? null;
}

const HK_TO_US: Record<string, string> = {
  "8": "5",
  "9": "5",
  "10": "6",
  "11": "6",
  "12": "6",
  "13": "7",
  "14": "7",
  "15": "8",
  "16": "8",
  "17": "9",
};

function extractRingSize(variant: CjVariant) {
  const source = variant.variantKey ?? "";
  const hk = source.match(/hk\s*(\d+)\s*$/i);
  if (hk) return HK_TO_US[hk[1]] ?? null;
  const match = source.match(/(?:no\.?\s*|us\s*)?(5|6|7|8|9)\s*$/i);
  return match?.[1] ?? null;
}

function summarizeVariant(variant: CjVariant, label?: string) {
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
    label: label || variant.variantKey || variant.variantNameEn || "Gold",
    image: variant.variantImage,
    cost: toNumber(variant.variantSellPrice),
    stock,
    usStock,
    cnStock,
    available: stock >= 5,
  };
}

function uniqueByLabel(variants: ReturnType<typeof summarizeVariant>[]) {
  const unique = new Map<string, ReturnType<typeof summarizeVariant>>();
  for (const variant of variants) {
    const existing = unique.get(variant.label);
    if (!existing || variant.stock > existing.stock) {
      unique.set(variant.label, variant);
    }
  }
  return [...unique.values()];
}

function selectSellableVariants(slug: string, variants: CjVariant[], preferredVariantSku?: string) {
  if (LETTER_PRODUCTS.has(slug)) {
    const letters = variants
      .filter((variant) => !isNonGoldVariant(variant))
      .map((variant) => {
        const letter = extractLetter(variant);
        return letter ? summarizeVariant(variant, letter) : null;
      })
      .filter((variant): variant is NonNullable<typeof variant> => Boolean(variant));

    return uniqueByLabel(letters).sort((a, b) => a.label.localeCompare(b.label));
  }

  if (RING_PRODUCTS.has(slug)) {
    const preferred = preferredVariantSku
      ? variants.find((variant) => variant.variantSku === preferredVariantSku)
      : undefined;
    const preferredKey = (preferred?.variantKey ?? "").toLowerCase();
    const stylePrefix = preferredKey.replace(/(?:no\.?\s*)?(?:5|6|7|8|9|10|11|12)\s*$/i, "").trim();

    const goldSizes = variants
      .filter((variant) => {
        if (isNonGoldVariant(variant)) return false;
        const key = variantKeyText(variant);
        if (stylePrefix) return key.startsWith(stylePrefix) || isGoldVariant(variant);
        return isGoldVariant(variant) || Boolean(extractRingSize(variant));
      })
      .map((variant) => {
        const size = extractRingSize(variant);
        return size ? summarizeVariant(variant, size) : null;
      })
      .filter((variant): variant is NonNullable<typeof variant> => Boolean(variant));

    if (goldSizes.length > 0) {
      return uniqueByLabel(goldSizes).sort((a, b) => Number(a.label) - Number(b.label) || a.label.localeCompare(b.label));
    }
  }

  if (STYLE_PRODUCTS.has(slug)) {
    return variants
      .filter((variant) => !isNonGoldVariant(variant))
      .map((variant) => summarizeVariant(variant, variant.variantKey || variant.variantNameEn || "Style"));
  }

  if (SET_PRODUCTS.has(slug)) {
    const setVariant =
      variants.find((variant) => /three piece set/i.test(variant.variantKey ?? "")) ||
      variants.find((variant) => /^set$/i.test(variant.variantKey ?? "")) ||
      variants.find(isGoldVariant);
    return setVariant ? [summarizeVariant(setVariant, "Set")] : [];
  }

  if (preferredVariantSku) {
    const preferred = variants.find((variant) => variant.variantSku === preferredVariantSku);
    if (preferred && !isNonGoldVariant(preferred)) {
      return [summarizeVariant(preferred)];
    }
  }

  const gold = variants.filter(isGoldVariant).map((variant) => summarizeVariant(variant));
  if (gold.length > 0) return gold;

  return variants.filter((variant) => !isNonGoldVariant(variant)).map((variant) => summarizeVariant(variant));
}

function isOffShelf(status: string | number | undefined) {
  const value = String(status ?? "").toLowerCase();
  if (!value || value === "3") return false;
  return value === "0" || value === "offline" || value === "removed" || value === "offshelf";
}

export async function syncProduct(slug: string) {
  const product = CJ_PRODUCTS.find((item) => item.slug === slug);
  const supplier = CJ_SUPPLIERS.find((item) => item.slug === slug);
  if (!product || !supplier) {
    throw new Error(`Unknown CJ product: ${slug}`);
  }

  const store = await readCatalogStore();
  const saved = store.suppliers[slug];
  const lookupSku = saved?.productSku ?? supplier.sku;
  const cjProduct = await getProduct({
    pid: saved?.pid,
    productSku: lookupSku,
  });

  if (!cjProduct) {
    throw new Error(`CJ product not found for ${slug}`);
  }

  const sellable = selectSellableVariants(
    slug,
    cjProduct.variants ?? [],
    supplier.preferredVariantSku ?? supplier.sku
  );
  const stock = sellable.reduce((sum, variant) => sum + variant.stock, 0);
  const available = !isOffShelf(cjProduct.status) && (sellable.length === 0 ? stock >= 5 : sellable.some((variant) => variant.available));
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
