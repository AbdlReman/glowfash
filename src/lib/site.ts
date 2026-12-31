export const SITE_URL = "https://glowfash.com";
export const SITE_NAME = "Glowfash";
export const SITE_TITLE = "Glowfash | Fine Jewelry Store";
export const SITE_DESCRIPTION =
  "Shop Glowfash fine jewelry: gold rings, diamond earrings, pearl necklaces, and bracelets crafted for everyday elegance and special occasions.";
export const SITE_EMAIL = "info@glowfash.com";
export const SITE_PHONE = "1-800-222-4545";
export const SITE_ADDRESS = "123 Street New York City, United States Of America NY 10001";
export const GTM_ID = "GTM-KRVJ6Q3L";

export function absoluteUrl(path = "/") {
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }

  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}
