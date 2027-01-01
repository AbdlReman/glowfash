import "server-only";

import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

export interface CatalogVariantState {
  vid?: string;
  variantSku?: string;
  label: string;
  image?: string;
  cost?: number;
  stock: number;
  usStock: number;
  cnStock: number;
  available: boolean;
}

export interface CatalogProductState {
  slug: string;
  stock: number;
  inStock: boolean;
  price?: number;
  compareAtPrice?: number;
  variants: CatalogVariantState[];
  lastSyncedAt?: string;
}

export interface CjTokenRecord {
  accessToken: string;
  accessTokenExpiry: string;
  refreshToken: string;
  refreshTokenExpiry: string;
}

interface CatalogStoreData {
  token?: CjTokenRecord;
  products: Record<string, CatalogProductState>;
  suppliers: Record<string, { pid?: string; productSku?: string; cost?: number; lastSyncedAt?: string; lastSyncStatus?: "ok" | "error"; lastError?: string }>;
}

const STORE_PATH = path.join(process.cwd(), "data", "catalog-overlay.json");

async function readFileStore(): Promise<CatalogStoreData> {
  try {
    const raw = await readFile(STORE_PATH, "utf8");
    return JSON.parse(raw) as CatalogStoreData;
  } catch {
    return { products: {}, suppliers: {} };
  }
}

async function writeFileStore(data: CatalogStoreData) {
  await mkdir(path.dirname(STORE_PATH), { recursive: true });
  await writeFile(STORE_PATH, JSON.stringify(data, null, 2), "utf8");
}

async function withMongo<T>(fn: (db: import("mongodb").Db) => Promise<T>): Promise<T | null> {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;

  try {
    const { MongoClient } = await import("mongodb");
    const client = new MongoClient(uri);
    await client.connect();
    try {
      return await fn(client.db("glowfash"));
    } finally {
      await client.close();
    }
  } catch {
    return null;
  }
}

export async function readCatalogStore(): Promise<CatalogStoreData> {
  const mongoData = await withMongo(async (db) => {
    const doc = await db.collection<CatalogStoreData & { _id: string }>("catalog").findOne({ _id: "overlay" });
    return doc ? { token: doc.token, products: doc.products ?? {}, suppliers: doc.suppliers ?? {} } : { products: {}, suppliers: {} };
  });

  return mongoData ?? readFileStore();
}

export async function writeCatalogStore(data: CatalogStoreData) {
  const wroteMongo = await withMongo(async (db) => {
    await db.collection<CatalogStoreData & { _id: string }>("catalog").updateOne(
      { _id: "overlay" },
      { $set: data },
      { upsert: true }
    );
    return true;
  });

  if (!wroteMongo) {
    await writeFileStore(data);
  }
}

export async function getCatalogToken() {
  const store = await readCatalogStore();
  return store.token;
}

export async function saveCatalogToken(token: CjTokenRecord) {
  const store = await readCatalogStore();
  store.token = token;
  await writeCatalogStore(store);
}

export async function saveCatalogProduct(state: CatalogProductState) {
  const store = await readCatalogStore();
  store.products[state.slug] = state;
  await writeCatalogStore(store);
}

export async function saveSupplierSync(
  slug: string,
  supplier: CatalogStoreData["suppliers"][string]
) {
  const store = await readCatalogStore();
  store.suppliers[slug] = { ...store.suppliers[slug], ...supplier };
  await writeCatalogStore(store);
}
