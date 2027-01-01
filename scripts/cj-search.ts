import { searchProducts } from "../src/lib/cj-core";
import { loadEnvFiles } from "./load-env";

loadEnvFiles();

async function main() {
  const keyword = process.argv.slice(2).join(" ").trim();
  if (!keyword) {
    console.error('Usage: npm run cj:search -- "gold hoop earrings"');
    process.exit(1);
  }

  const result = await searchProducts(keyword, 1);
  const list = result.list ?? [];
  for (const item of list.slice(0, 20)) {
    console.log(`${item.productSku ?? "unknown"} | $${item.sellPrice ?? "?"} | ${item.productNameEn ?? ""}`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
