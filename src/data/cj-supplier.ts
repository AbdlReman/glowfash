export interface CjSupplierRecord {
  slug: string;
  name: "CJ Dropshipping";
  sku: string;
  cost: number;
  costRange?: string;
  url: string;
  ships: string;
  note?: string;
  pid?: string;
  productSku?: string;
  lastSyncedAt?: string;
  lastSyncStatus?: "ok" | "error";
  lastError?: string;
}

export const CJ_SUPPLIERS: CjSupplierRecord[] = [
  {
    slug: "love-shell-pendant-necklace",
    name: "CJ Dropshipping",
    sku: "CJLX194952201AZ",
    cost: 3.1,
    url: "https://cjdropshipping.com/product/high-grade-love-light-luxury-pendant-jewelry-stainless-steel-18k-gold-plating-vintage-shell-love-necklace-p-1747149694230339584.html",
    ships: "US warehouse, Jewel Shipping+ $2.48, 3-7 days",
  },
  {
    slug: "four-claw-zircon-pendant-necklace",
    name: "CJ Dropshipping",
    sku: "CJLX185548202BY",
    cost: 14.26,
    url: "https://cjdropshipping.com/product/classic-four-claw-diamond-necklace-high-grade-925-silver-plating-18k-gold-pendant-p-1706122436359491584.html",
    ships: "US warehouse, Jewel Shipping+ $2.51, 3-7 days",
    note: "CJ description lists material as plastic/metal; verify with a sample before selling",
  },
  {
    slug: "adjustable-pull-chain-necklace",
    name: "CJ Dropshipping",
    sku: "CJLX184668702BY",
    cost: 3.69,
    url: "https://cjdropshipping.com/product/pull-out-18k-gold-stainless-steel-necklace-for-women-p-1702143385122906112.html",
    ships: "China, LuWei Ordinary US $5.15, 4-8 days",
    note: "CJ default variant is labeled 'Gold Bracelet'; select the necklace variant when ordering",
  },
  {
    slug: "oval-link-necklace",
    name: "CJ Dropshipping",
    sku: "CJLX206379502BY",
    cost: 3.35,
    url: "https://cjdropshipping.com/product/18k-gold-stainless-steel-glossy-small-waist-oval-necklace-p-2406190612231613600.html",
    ships: "China, LuWei Ordinary US $5.15, 4-8 days",
  },
  {
    slug: "double-layer-zircon-bracelet",
    name: "CJ Dropshipping",
    sku: "CJSL202733701AZ",
    cost: 2.84,
    url: "https://cjdropshipping.com/product/18k-gold-double-layer-white-zircon-bracelet-p-1786692259937792000.html",
    ships: "China, LuWei Ordinary US $5.15, 4-8 days",
  },
  {
    slug: "pearl-chain-bracelet",
    name: "CJ Dropshipping",
    sku: "CJSL177249701AZ",
    cost: 3.44,
    costRange: "2.75-6.19",
    url: "https://cjdropshipping.com/product/fashion-18k-gold-stainless-steel-pearl-bracelet-for-women-p-1666001976083095552.html",
    ships: "China, LuWei Ordinary US $5.15, 4-8 days",
  },
  {
    slug: "margaux-freshwater-pearl-bracelet",
    name: "CJ Dropshipping",
    sku: "CJSL214915501AZ",
    cost: 3.32,
    costRange: "3.32-3.62",
    url: "https://cjdropshipping.com/product/margaux-freshwater-pearl-bracelet-trendy-stainless-steel-freshwater-pearl-round-bead-bracelet-men-women-gold-silver-color-waterproof-jewelry-p-2409281229331621500.html",
    ships: "China, LuWei Ordinary US $5.15, 4-8 days",
    note: "Choose the gold variant",
  },
  {
    slug: "diamond-cut-tennis-bracelet",
    name: "CJ Dropshipping",
    sku: "CJSL205792401AZ",
    cost: 2.37,
    url: "https://cjdropshipping.com/product/stainless-steel-bracelet-18k-gold-diamond-p-2406110738371614600.html",
    ships: "China, LuWei Ordinary US $5.15, 4-8 days",
  },
  {
    slug: "triangle-stud-earrings",
    name: "CJ Dropshipping",
    sku: "CJLX197335701AZ",
    cost: 3.18,
    url: "https://cjdropshipping.com/product/18k-gold-triangular-stud-earrings-ins-fashion-niche-style-retro-earrings-for-women-jewelry-p-1760299983775354880.html",
    ships: "China, LuWei Ordinary US $5.15, 4-8 days",
  },
  {
    slug: "double-drop-earrings",
    name: "CJ Dropshipping",
    sku: "CJST210034401AZ",
    cost: 0.7,
    url: "https://cjdropshipping.com/product/vintage-gold-color-glossy-metal-double-water-drop-shaped-earrings-for-women-minimalist-fashion-classic-jewelry-gifts-p-2408030208301607600.html",
    ships: "China, LuWei Ordinary US $5.15, 4-8 days",
  },
  {
    slug: "moon-flower-drop-earrings",
    name: "CJ Dropshipping",
    sku: "CJLX228798601AZ",
    cost: 1.19,
    url: "https://cjdropshipping.com/product/luxury-hollow-round-moon-rose-gold-silver-color-drop-earrings-for-women-micro-wax-inlay-natural-zircon-flower-bridal-wedding-daily-jewelry-for-women-p-2502100814461600200.html",
    ships: "China, LuWei Ordinary US $5.15, 4-8 days",
    note: "Choose the gold variant",
  },
  {
    slug: "shell-heart-earrings",
    name: "CJ Dropshipping",
    sku: "CJYD206450601AZ",
    cost: 4.26,
    url: "https://cjdropshipping.com/product/silver-vintage-gold-heart-shaped-earrings-shell-pattern-women-p-2406200544211606900.html",
    ships: "China, LuWei Ordinary US $5.15, 4-8 days",
    note: "Default CJ variant is White Gold Color; choose the gold variant",
  },
];
