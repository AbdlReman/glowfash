import { CJ_PRODUCTS } from "../src/data/cj-catalog";
import { saveCatalogProduct } from "../src/lib/catalog-store";
import { loadEnvFiles } from "./load-env";

loadEnvFiles();

async function main() {
  for (const product of CJ_PRODUCTS) {
    await saveCatalogProduct({
      slug: product.slug as string,
      stock: product.stock,
      inStock: product.inStock,
      price: product.numericPrice,
      compareAtPrice: product.compareAtPrice,
      variants: [],
      lastSyncedAt: undefined,
    });
  }

  console.log(`Seeded ${CJ_PRODUCTS.length} CJ products into the catalog store.`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
