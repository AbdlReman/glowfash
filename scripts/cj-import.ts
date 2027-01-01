import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { getProduct } from "../src/lib/cj-core";
import { loadEnvFiles } from "./load-env";

loadEnvFiles();

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 60);
}

async function downloadImage(url: string, dest: string) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to download ${url}`);
  }
  const buffer = Buffer.from(await response.arrayBuffer());
  await writeFile(dest, buffer);
}

async function main() {
  const sku = process.argv[2];
  if (!sku) {
    console.error("Usage: npm run cj:import -- <CJ_SKU>");
    process.exit(1);
  }

  const product = await getProduct({ productSku: sku });
  if (!product) {
    throw new Error(`No CJ product found for ${sku}`);
  }

  const slug = slugify(product.productNameEn || sku);
  const images = product.productImageSet?.length
    ? product.productImageSet
    : product.bigImage
      ? [product.bigImage]
      : [];

  await mkdir(path.join(process.cwd(), "public", "products"), { recursive: true });
  const savedImages: string[] = [];

  for (const [index, imageUrl] of images.entries()) {
    const filename = `${slug}-${index + 1}.jpg`;
    await downloadImage(imageUrl, path.join(process.cwd(), "public", "products", filename));
    savedImages.push(`/products/${filename}`);
  }

  const draft = {
    slug,
    name: product.productNameEn,
    images: savedImages,
    active: false,
    pricing: { mode: "markup", multiplier: 8, minPrice: 24, roundTo: 0.99 },
    supplier: {
      name: "CJ",
      pid: product.pid,
      productSku: product.productSku,
      cost: product.sellPrice,
    },
  };

  const draftPath = path.join(process.cwd(), "data", `draft-${slug}.json`);
  await mkdir(path.dirname(draftPath), { recursive: true });
  await writeFile(draftPath, JSON.stringify(draft, null, 2), "utf8");
  console.log(`Imported draft ${slug} to ${draftPath}. Edit the copy, then set active: true.`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
