import "server-only";

import { connection } from "next/server";
import { PRODUCTS, sortStorefrontProducts, type Product } from "@/data/shop";
import { readCatalogStore } from "@/lib/catalog-store";

function money(value: number) {
  return `$${value.toFixed(2)}`;
}

export async function getPublicProducts(): Promise<Product[]> {
  await connection();
  const store = await readCatalogStore();

  return sortStorefrontProducts(PRODUCTS.map((product) => {
    if (!product.slug) return product;
    const overlay = store.products[product.slug];
    if (!overlay) return product;

    const numericPrice = overlay.price ?? product.numericPrice;
    const variants = overlay.variants.map((variant) => ({
      label: variant.label,
      stock: variant.stock,
      available: variant.available,
    }));
    const usStock = overlay.variants.reduce((sum, variant) => sum + variant.usStock, 0);
    const sizeLike = variants.length > 0 && variants.every((variant) => /^\d+$/.test(variant.label));
    const exposeVariants =
      product.optionLabel === "Letter" ||
      product.optionLabel === "Style" ||
      (product.category === "rings" && sizeLike);

    return {
      ...product,
      stock: overlay.stock,
      inStock: overlay.inStock && overlay.stock > 0,
      usStock,
      variants: exposeVariants && variants.length > 0 ? variants : product.variants,
      numericPrice,
      price: money(numericPrice),
      compareAtPrice: overlay.compareAtPrice ?? product.compareAtPrice,
    };
  }));
}

export async function getPublicProductBySlug(slug: string) {
  const products = await getPublicProducts();
  return products.find((product) => product.slug === slug);
}

export async function getPublicProductById(id: number) {
  const products = await getPublicProducts();
  return products.find((product) => product.id === id);
}
