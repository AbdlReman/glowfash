import { getCatalogToken, saveCatalogToken } from "@/lib/catalog-store";

const CJ_BASE = "https://developers.cjdropshipping.com/api2.0/v1";
const MIN_INTERVAL_MS = 1100;

let queue: Promise<void> = Promise.resolve();
let lastRequestAt = 0;

interface CjResponse<T> {
  code: number;
  result: boolean;
  message: string;
  data: T;
  requestId?: string;
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function enqueue<T>(task: () => Promise<T>): Promise<T> {
  const run = queue.then(task, task);
  queue = run.then(
    () => undefined,
    () => undefined
  );
  return run;
}

async function waitForRateLimit() {
  const elapsed = Date.now() - lastRequestAt;
  if (elapsed < MIN_INTERVAL_MS) {
    await sleep(MIN_INTERVAL_MS - elapsed);
  }
  lastRequestAt = Date.now();
}

async function parseCjResponse<T>(response: Response): Promise<T> {
  const payload = (await response.json()) as CjResponse<T>;
  if (payload.result === false || (payload.result == null && payload.code !== 200)) {
    console.error("CJ API error", {
      code: payload.code,
      message: payload.message,
      requestId: payload.requestId,
    });
    throw new Error(payload.message || "CJ request failed");
  }
  return payload.data;
}

async function cjHttp(path: string, init: RequestInit, token?: string) {
  await waitForRateLimit();
  const response = await fetch(`${CJ_BASE}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { "CJ-Access-Token": token } : {}),
      ...(init.headers ?? {}),
    },
  });
  return response;
}

async function requestToken() {
  const apiKey = process.env.CJ_API_KEY;
  if (!apiKey) {
    throw new Error("CJ_API_KEY is not configured");
  }

  const cached = await getCatalogToken();
  const now = Date.now();

  if (cached?.accessToken && new Date(cached.accessTokenExpiry).getTime() - 60_000 > now) {
    return cached.accessToken;
  }

  if (cached?.refreshToken && new Date(cached.refreshTokenExpiry).getTime() > now) {
    const refreshed = await cjHttp("/authentication/refreshAccessToken", {
      method: "POST",
      body: JSON.stringify({ refreshToken: cached.refreshToken }),
    });
    if (refreshed.ok) {
      const data = await parseCjResponse<{
        accessToken: string;
        accessTokenExpiryDate: string;
        refreshToken: string;
        refreshTokenExpiryDate: string;
      }>(refreshed);
      await saveCatalogToken({
        accessToken: data.accessToken,
        accessTokenExpiry: data.accessTokenExpiryDate,
        refreshToken: data.refreshToken,
        refreshTokenExpiry: data.refreshTokenExpiryDate,
      });
      return data.accessToken;
    }
  }

  const created = await cjHttp("/authentication/getAccessToken", {
    method: "POST",
    body: JSON.stringify({ apiKey }),
  });
  const data = await parseCjResponse<{
    accessToken: string;
    accessTokenExpiryDate: string;
    refreshToken: string;
    refreshTokenExpiryDate: string;
  }>(created);

  await saveCatalogToken({
    accessToken: data.accessToken,
    accessTokenExpiry: data.accessTokenExpiryDate,
    refreshToken: data.refreshToken,
    refreshTokenExpiry: data.refreshTokenExpiryDate,
  });

  return data.accessToken;
}

export async function getToken() {
  return requestToken();
}

export async function cjFetch<T>(path: string, init: RequestInit = {}, retry = true): Promise<T> {
  return enqueue(async () => {
    const token = await requestToken();
    const response = await cjHttp(path, init, token);

    if ((response.status === 429 || response.status >= 500) && retry) {
      await sleep(MIN_INTERVAL_MS);
      const retryResponse = await cjHttp(path, init, token);
      return parseCjResponse<T>(retryResponse);
    }

    return parseCjResponse<T>(response);
  });
}

export interface CjInventory {
  countryCode?: string;
  totalInventory?: number;
}

export interface CjVariant {
  vid: string;
  variantSku: string;
  variantNameEn?: string;
  variantKey?: string;
  variantImage?: string;
  variantSellPrice?: number | string;
  inventories?: CjInventory[];
}

export interface CjProduct {
  pid: string;
  productSku: string;
  productNameEn?: string;
  bigImage?: string;
  productImageSet?: string[];
  description?: string;
  sellPrice?: number | string;
  status?: string | number;
  variants?: CjVariant[];
}

export async function getProduct(query: {
  pid?: string;
  productSku?: string;
  variantSku?: string;
}): Promise<CjProduct | null> {
  const params = new URLSearchParams();
  if (query.pid) params.set("pid", query.pid);
  else if (query.productSku) params.set("productSku", query.productSku);
  else if (query.variantSku) params.set("variantSku", query.variantSku);

  try {
    const data = await cjFetch<CjProduct | null>(`/product/query?${params.toString()}`);
    if (data?.pid) return withInventories(data);
  } catch (error) {
    if (query.variantSku) throw error;
    if (!query.productSku && !query.pid) throw error;
  }

  if (query.pid && query.productSku) {
    const bySku = await getProduct({ productSku: query.productSku });
    if (bySku) return bySku;
  }

  if (query.productSku && !query.variantSku) {
    return getProduct({ variantSku: query.productSku });
  }

  return null;
}

interface CjPidInventory {
  variantInventories?: Array<{
    vid: string;
    inventory?: CjInventory[];
  }>;
}

async function withInventories(product: CjProduct) {
  const hasInventory = (product.variants ?? []).some((variant) =>
    (variant.inventories ?? []).some((item) => (item.totalInventory ?? 0) > 0)
  );
  if (hasInventory) return product;

  try {
    const stock = await cjFetch<CjPidInventory>(
      `/product/stock/getInventoryByPid?pid=${encodeURIComponent(product.pid)}`
    );
    const byVid = new Map(
      (stock.variantInventories ?? []).map((item) => [item.vid, item.inventory ?? []])
    );
    return {
      ...product,
      variants: (product.variants ?? []).map((variant) => ({
        ...variant,
        inventories: byVid.get(variant.vid) ?? variant.inventories,
      })),
    };
  } catch {
    return product;
  }
}

export async function searchProducts(keyword: string, page = 1) {
  const params = new URLSearchParams({
    keyWord: keyword,
    page: String(page),
    size: "20",
    orderBy: "1",
  });
  return cjFetch<{ list?: Array<{ productSku?: string; sellPrice?: string; productNameEn?: string }> }>(
    `/product/listV2?${params.toString()}`
  );
}
