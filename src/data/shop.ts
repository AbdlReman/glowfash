import type { StaticImageData } from "next/image";
import { CJ_PRODUCTS } from "@/data/cj-catalog";
import categoryA from "@/images/category-a.jpg";
import categoryB from "@/images/category-b.jpg";
import categoryC from "@/images/category-c.jpg";
import categoryD from "@/images/category-d.jpg";
import productA from "@/images/product-a.jpg";
import productB from "@/images/product-b.jpg";
import productC from "@/images/product-c.jpg";
import productD from "@/images/product-d.jpg";
import productE from "@/images/product-e.jpg";
import productF from "@/images/product-f.jpg";
import productG from "@/images/product-g.jpg";
import productH from "@/images/product-h.jpg";
import productI from "@/images/product-i.jpg";
import productJ from "@/images/product-j.jpg";
import productK from "@/images/product-k.jpg";
import productL from "@/images/product-l.jpg";
import productM from "@/images/product-m.jpg";
import productN from "@/images/product-n.jpg";
import productO from "@/images/product-o.jpg";

const PRODUCT_IMAGES = [
  productA,
  productB,
  productC,
  productD,
  productE,
  productF,
  productG,
  productH,
  productI,
  productJ,
  productK,
  productL,
  productM,
  productN,
  productO,
];

export interface ProductColor {
  name: string;
  hex: string;
}

export type ProductImage = StaticImageData | string;

export interface ProductVariant {
  label: string;
  image?: string;
  stock: number;
  available: boolean;
}

export interface Product {
  id: number;
  slug?: string;
  name: string;
  rating: number;
  reviewsCount: number;
  price: string;
  numericPrice: number;
  compareAtPrice?: number;
  category: string;
  brand: string;
  inStock: boolean;
  stock: number;
  usStock?: number;
  variants?: ProductVariant[];
  sku: string;
  colors: ProductColor[];
  sizes: string[];
  material?: string;
  optionLabel?: string;
  shipsIn?: string;
  shortDesc: string;
  description: string;
  image: ProductImage;
  gallery: ProductImage[];
}

export interface CategoryFilter {
  id: string;
  label: string;
  count: number;
}

export interface ShopCategory {
  label: string;
  count: string;
  href: string;
  image: ProductImage;
}

export interface StockFilter {
  id: string;
  label: string;
  count?: number;
}

export interface SizeGuide {
  title: string;
  hint: string;
  columns: string[];
  rows: string[][];
}

export const METAL_COLORS = {
  yellowGold: { name: "Yellow Gold", hex: "#D4AF37" },
  roseGold: { name: "Rose Gold", hex: "#B76E79" },
  whiteGold: { name: "White Gold", hex: "#D9D9D9" },
  silver: { name: "Silver", hex: "#C0C0C0" },
} as const;

const RING_SIZES = ["5", "6", "7", "8", "9"];
const BRACELET_SIZES = ['6.5"', '7"', '7.5"', '8"'];
const NECKLACE_SIZES = ['16"', '18"', '20"'];
const ONE_SIZE = ["One Size"];

export const SIZE_GUIDES: Record<string, SizeGuide> = {
  rings: {
    title: "Ring Size Guide",
    hint: "Measure the inner diameter of a ring that already fits, or wrap a strip of paper around the finger and match the length below.",
    columns: ["US Size", "Diameter", "Circumference"],
    rows: [
      ["5", "15.7 mm", "49.3 mm"],
      ["6", "16.5 mm", "51.9 mm"],
      ["7", "17.3 mm", "54.4 mm"],
      ["8", "18.1 mm", "57.0 mm"],
      ["9", "18.9 mm", "59.5 mm"],
    ],
  },
  bracelets: {
    title: "Bracelet Size Guide",
    hint: "Measure your wrist with a soft tape, then add 0.5 inch for a comfortable fit.",
    columns: ["Size", "Wrist", "Bracelet Length"],
    rows: [
      ['6.5"', '6.0"', '6.5"'],
      ['7"', '6.5"', '7"'],
      ['7.5"', '7.0"', '7.5"'],
      ['8"', '7.5"', '8"'],
    ],
  },
  necklaces: {
    title: "Necklace Size Guide",
    hint: "Choose the length based on where you want the necklace to sit.",
    columns: ["Length", "Fit", "Best For"],
    rows: [
      ['16"', "Choker / collar", "High necklines"],
      ['18"', "Classic everyday", "Most outfits"],
      ['20"', "Below the collarbone", "Layering"],
    ],
  },
  earrings: {
    title: "Earring Size Guide",
    hint: "These earrings are sold as one size and are designed for pierced ears.",
    columns: ["Size", "Fit"],
    rows: [["One Size", "Standard pierced fit"]],
  },
  charms: {
    title: "Charm Size Guide",
    hint: "Charms are one size and can be worn on a bracelet or necklace chain.",
    columns: ["Size", "Fit"],
    rows: [["One Size", "Fits standard charm bracelets and chains"]],
  },
  anklets: {
    title: "Anklet Size Guide",
    hint: "Anklets are sold as one size with a comfortable everyday fit.",
    columns: ["Size", "Fit"],
    rows: [["One Size", "Standard anklet length"]],
  },
  sets: {
    title: "Set Size Guide",
    hint: "Jewelry sets include matching pieces sold together. Rings follow US sizes 5 through 9 when a ring is included.",
    columns: ["Piece", "Fit"],
    rows: [
      ["Necklace / choker", "Adjustable or one size"],
      ["Earrings", "Standard pierced fit"],
      ["Ring", "US sizes 5-9"],
    ],
  },
  "hair-accessories": {
    title: "Hair Accessory Size Guide",
    hint: "Hair clips are one size and designed for everyday styling.",
    columns: ["Size", "Fit"],
    rows: [["One Size", "Standard hair clip fit"]],
  },
  watches: {
    title: "Watch Size Guide",
    hint: "These watches have a jewelry-style bracelet strap made for a comfortable wrist fit.",
    columns: ["Size", "Fit"],
    rows: [["One Size", "Adjustable bracelet strap"]],
  },
  accessories: {
    title: "Accessory Size Guide",
    hint: "This accessory is one size.",
    columns: ["Size", "Fit"],
    rows: [["One Size", "Standard size"]],
  },
};

export function getSizeGuide(category: string): SizeGuide {
  return SIZE_GUIDES[category] ?? SIZE_GUIDES.earrings;
}

export function isProductAvailable(product: Pick<Product, "inStock" | "stock">) {
  return product.inStock && product.stock > 0;
}

function storefrontRank(product: Pick<Product, "inStock" | "stock" | "slug">) {
  if (!isProductAvailable(product)) return 2;
  if (!product.slug) return 1;
  return 0;
}

export function sortStorefrontProducts<T extends Pick<Product, "inStock" | "stock" | "slug">>(products: T[]) {
  return [...products].sort((a, b) => storefrontRank(a) - storefrontRank(b));
}

export function getProductAvailability(product: Product) {
  if (!isProductAvailable(product)) {
    return "Out of Stock";
  }

  if (product.stock < 10) {
    return `Only ${product.stock} left`;
  }

  if (product.stock > 50) {
    return "In Stock";
  }

  return `${product.stock} In Stock`;
}

export function getProductHref(product: Pick<Product, "id" | "slug">) {
  return product.slug ? `/product/${product.slug}` : `/shop/${product.id}`;
}

export function getProductImageSrc(image: ProductImage) {
  return typeof image === "string" ? image : image.src;
}

export function formatCompareAtPrice(product: Product) {
  if (!product.compareAtPrice || product.compareAtPrice <= product.numericPrice) {
    return null;
  }

  return `$${product.compareAtPrice.toFixed(2)}`;
}

const SHOP_CATEGORY_DEFS: Array<Omit<ShopCategory, "count"> & { id: string }> = [
  { id: "necklaces", label: "Necklaces", href: "/shop?category=necklaces", image: categoryA },
  { id: "earrings", label: "Earrings", href: "/shop?category=earrings", image: categoryB },
  { id: "bracelets", label: "Bracelets", href: "/shop?category=bracelets", image: categoryC },
  { id: "rings", label: "Rings", href: "/shop?category=rings", image: categoryD },
  { id: "anklets", label: "Anklets", href: "/shop?category=anklets", image: "/products/double-heart-anklet.jpg" },
  { id: "sets", label: "Sets", href: "/shop?category=sets", image: "/products/zircon-gem-jewelry-set.jpg" },
  { id: "hair-accessories", label: "Hair Accessories", href: "/shop?category=hair-accessories", image: "/products/pearl-tassel-hair-clip.jpg" },
  { id: "watches", label: "Watches", href: "/shop?category=watches", image: "/products/vintage-oval-gold-watch.jpg" },
  { id: "accessories", label: "Accessories", href: "/shop?category=accessories", image: "/products/gold-jewelry-tray.jpg" },
];


export const CARE_INSTRUCTIONS =
  "Store pieces in a soft pouch away from moisture. Wipe gently with a lint-free cloth after wear. Avoid contact with perfume, lotion, and harsh chemicals to preserve the finish.";

const CATALOG_PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Birthstone Diamond Bracelet",
    rating: 5,
    reviewsCount: 14,
    price: "$85.00",
    numericPrice: 85,
    category: "bracelets",
    brand: "Chopard",
    inStock: false,
    stock: 0,
    sku: "GF-BR-001",
    colors: [METAL_COLORS.roseGold],
    sizes: BRACELET_SIZES,
    shortDesc: "A rose gold birthstone bracelet with a vivid center stone and a refined everyday shine.",
    description: "This birthstone bracelet is finished in rose gold with a bright center stone and delicate surrounding sparkle. It is designed for daily wear and special occasions, with a comfortable fit across four bracelet lengths.",
    image: PRODUCT_IMAGES[0],
    gallery: [PRODUCT_IMAGES[0]],
  },
  {
    id: 2,
    name: "Gold Jewel Topaz Earrings",
    rating: 5,
    reviewsCount: 22,
    price: "$90.00",
    numericPrice: 90,
    category: "earrings",
    brand: "Bvlgari",
    inStock: false,
    stock: 0,
    sku: "GF-ER-002",
    colors: [METAL_COLORS.silver],
    sizes: ONE_SIZE,
    shortDesc: "Silver-tone earrings with a luminous pearl drop and a clean, polished finish.",
    description: "These earrings feature a silver-tone setting and a single pearl drop. The lightweight design sits close to the ear and is made for both daytime and evening wear.",
    image: PRODUCT_IMAGES[1],
    gallery: [PRODUCT_IMAGES[1]],
  },
  {
    id: 3,
    name: "Gold Stillness Pearl Hoops",
    rating: 5,
    reviewsCount: 19,
    price: "$85.00",
    numericPrice: 85,
    category: "earrings",
    brand: "Graff",
    inStock: false,
    stock: 0,
    sku: "GF-ER-003",
    colors: [METAL_COLORS.yellowGold],
    sizes: ONE_SIZE,
    shortDesc: "Yellow gold earrings set with a clear center stone and green accent gems.",
    description: "Yellow gold earrings with a bright center stone and green halo accents. The balanced silhouette works with both casual and dressed-up looks.",
    image: PRODUCT_IMAGES[2],
    gallery: [PRODUCT_IMAGES[2]],
  },
  {
    id: 4,
    name: "Pearl and Crystal Necklace",
    rating: 5,
    reviewsCount: 31,
    price: "$120.00",
    numericPrice: 120,
    category: "necklaces",
    brand: "Chaumet",
    inStock: false,
    stock: 0,
    sku: "GF-NK-004",
    colors: [METAL_COLORS.roseGold],
    sizes: NECKLACE_SIZES,
    shortDesc: "A rose gold necklace with a teal crystal drop framed by a sparkling halo.",
    description: "This necklace pairs rose gold metal with a teal crystal pendant. Choose from three lengths to wear it as a classic everyday piece or a slightly longer layered style.",
    image: PRODUCT_IMAGES[3],
    gallery: [PRODUCT_IMAGES[3]],
  },
  {
    id: 5,
    name: "Gold Diamond Halo Ring",
    rating: 5,
    reviewsCount: 8,
    price: "$290.00",
    numericPrice: 290,
    category: "rings",
    brand: "Guess",
    inStock: false,
    stock: 0,
    sku: "GF-RG-005",
    colors: [METAL_COLORS.silver],
    sizes: RING_SIZES,
    shortDesc: "A silver-tone halo ring with a polished heart motif and crystal detail.",
    description: "A silver-tone halo ring with a polished heart motif and fine crystal accents. Select a ring size from the size guide for a secure, comfortable fit.",
    image: PRODUCT_IMAGES[4],
    gallery: [PRODUCT_IMAGES[4]],
  },
  {
    id: 6,
    name: "Gold Vermeil Live in Light Ring",
    rating: 5,
    reviewsCount: 12,
    price: "$185.00",
    numericPrice: 185,
    category: "rings",
    brand: "Boucheron",
    inStock: false,
    stock: 0,
    sku: "GF-RG-006",
    colors: [METAL_COLORS.yellowGold],
    sizes: RING_SIZES,
    shortDesc: "A warm yellow gold ring with a toggle-inspired silhouette.",
    description: "A yellow gold vermeil ring with a bold, light-catching form. Use the ring size guide to choose the right fit before ordering.",
    image: PRODUCT_IMAGES[5],
    gallery: [PRODUCT_IMAGES[5]],
  },
  {
    id: 7,
    name: "The Solstice 18k Yellow Gold Ring",
    rating: 5,
    reviewsCount: 45,
    price: "$1,250.00",
    numericPrice: 1250,
    category: "rings",
    brand: "Harry Winston",
    inStock: false,
    stock: 0,
    sku: "GF-RG-007",
    colors: [METAL_COLORS.yellowGold],
    sizes: RING_SIZES,
    shortDesc: "An 18k yellow gold ring with a clustered, luminous setting.",
    description: "The Solstice ring is crafted in yellow gold with a clustered setting that catches light from every angle. Available in US sizes 5 through 9.",
    image: PRODUCT_IMAGES[6],
    gallery: [PRODUCT_IMAGES[6]],
  },
  {
    id: 8,
    name: "Akoya Pearl & Diamond Pendant",
    rating: 5,
    reviewsCount: 16,
    price: "$450.00",
    numericPrice: 450,
    category: "necklaces",
    brand: "Chopard",
    inStock: false,
    stock: 0,
    sku: "GF-NK-008",
    colors: [METAL_COLORS.yellowGold],
    sizes: NECKLACE_SIZES,
    shortDesc: "Layered yellow gold necklaces with pearl and crystal pendants.",
    description: "A yellow gold pendant necklace with pearl and crystal details. Available in 16, 18, and 20 inch lengths for different necklines.",
    image: PRODUCT_IMAGES[7],
    gallery: [PRODUCT_IMAGES[7]],
  },
  {
    id: 9,
    name: "Radiant Emerald Cut Solitaire Ring",
    rating: 5,
    reviewsCount: 28,
    price: "$890.00",
    numericPrice: 890,
    category: "rings",
    brand: "Graff",
    inStock: false,
    stock: 0,
    sku: "GF-RG-009",
    colors: [METAL_COLORS.yellowGold, METAL_COLORS.whiteGold],
    sizes: RING_SIZES,
    shortDesc: "A two-tone gold solitaire ring with a crystal-set center.",
    description: "This solitaire ring combines yellow gold and white gold tones with a crystal-set center. Choose a ring size from the guide for a comfortable fit.",
    image: PRODUCT_IMAGES[8],
    gallery: [PRODUCT_IMAGES[8]],
  },
  {
    id: 10,
    name: "Rose Gold Celestial Charm",
    rating: 4,
    reviewsCount: 9,
    price: "$65.00",
    numericPrice: 65,
    category: "charms",
    brand: "Guess",
    inStock: false,
    stock: 0,
    sku: "GF-CH-010",
    colors: [METAL_COLORS.silver],
    sizes: ONE_SIZE,
    shortDesc: "A silver-tone charm set with pearls and a floral silhouette.",
    description: "A silver-tone charm with pearl centers and crystal detailing. One size, designed to clip onto a bracelet or necklace chain.",
    image: PRODUCT_IMAGES[9],
    gallery: [PRODUCT_IMAGES[9]],
  },
  {
    id: 11,
    name: "Pavé Diamond Chain Link Bracelet",
    rating: 5,
    reviewsCount: 37,
    price: "$320.00",
    numericPrice: 320,
    category: "bracelets",
    brand: "Bvlgari",
    inStock: false,
    stock: 0,
    sku: "GF-BR-011",
    colors: [METAL_COLORS.silver],
    sizes: BRACELET_SIZES,
    shortDesc: "A silver-tone chain-link bracelet with crystal sparkle.",
    description: "A silver-tone pavé bracelet with crystal sparkle and a polished finish. Select a bracelet length that matches your wrist measurement.",
    image: PRODUCT_IMAGES[10],
    gallery: [PRODUCT_IMAGES[10]],
  },
  {
    id: 12,
    name: "Sapphire Drop Chandelier Earrings",
    rating: 5,
    reviewsCount: 24,
    price: "$650.00",
    numericPrice: 650,
    category: "earrings",
    brand: "Chaumet",
    inStock: false,
    stock: 0,
    sku: "GF-ER-012",
    colors: [METAL_COLORS.roseGold],
    sizes: ONE_SIZE,
    shortDesc: "Rose gold chandelier earrings with a luminous drop silhouette.",
    description: "Rose gold chandelier earrings with a luminous drop silhouette. One size, designed for pierced ears and evening wear.",
    image: PRODUCT_IMAGES[11],
    gallery: [PRODUCT_IMAGES[11]],
  },
  {
    id: 13,
    name: "Vintage Filigree Gold Bangle",
    rating: 5,
    reviewsCount: 18,
    price: "$210.00",
    numericPrice: 210,
    category: "bracelets",
    brand: "Boucheron",
    inStock: false,
    stock: 0,
    sku: "GF-BR-013",
    colors: [METAL_COLORS.yellowGold],
    sizes: BRACELET_SIZES,
    shortDesc: "A yellow gold bangle with a vintage filigree-inspired finish.",
    description: "A yellow gold bangle with a vintage-inspired finish. Use the bracelet size guide to match your wrist measurement.",
    image: PRODUCT_IMAGES[12],
    gallery: [PRODUCT_IMAGES[12]],
  },
  {
    id: 14,
    name: "Tahitian Black Pearl Choker",
    rating: 5,
    reviewsCount: 15,
    price: "$980.00",
    numericPrice: 980,
    category: "necklaces",
    brand: "Harry Winston",
    inStock: false,
    stock: 0,
    sku: "GF-NK-014",
    colors: [METAL_COLORS.yellowGold],
    sizes: NECKLACE_SIZES,
    shortDesc: "A yellow gold choker with a close, polished fit.",
    description: "A yellow gold choker with a close, polished fit. Choose 16, 18, or 20 inches from the size guide.",
    image: PRODUCT_IMAGES[13],
    gallery: [PRODUCT_IMAGES[13]],
  },
  {
    id: 15,
    name: "Diamond Cluster Stud Earrings",
    rating: 5,
    reviewsCount: 33,
    price: "$410.00",
    numericPrice: 410,
    category: "earrings",
    brand: "Bvlgari",
    inStock: false,
    stock: 0,
    sku: "GF-ER-015",
    colors: [METAL_COLORS.silver],
    sizes: ONE_SIZE,
    shortDesc: "Silver-tone earrings with black pearl drops and crystal accents.",
    description: "Silver-tone stud-style earrings with a dark pearl drop. One size, made for pierced ears.",
    image: PRODUCT_IMAGES[14],
    gallery: [PRODUCT_IMAGES[14]],
  },
  {
    id: 16,
    name: "Art Deco Tennis Bracelet",
    rating: 5,
    reviewsCount: 40,
    price: "$1,450.00",
    numericPrice: 1450,
    category: "bracelets",
    brand: "Graff",
    inStock: false,
    stock: 0,
    sku: "GF-BR-016",
    colors: [METAL_COLORS.silver],
    sizes: BRACELET_SIZES,
    shortDesc: "An Art Deco tennis bracelet in silver-tone metal with crystal detailing.",
    description: "An Art Deco inspired tennis bracelet in silver-tone metal. Select a bracelet length and confirm the fit with the size guide.",
    image: PRODUCT_IMAGES[14],
    gallery: [PRODUCT_IMAGES[14]],
  },
];

export const PRODUCTS: Product[] = [...CJ_PRODUCTS, ...CATALOG_PRODUCTS];

function countByCategory(category: string) {
  return PRODUCTS.filter((product) => product.category === category).length;
}

function formatItemCount(count: number) {
  return `${count} ${count === 1 ? "Item" : "Items"}`;
}

export const SHOP_CATEGORIES: ShopCategory[] = SHOP_CATEGORY_DEFS.map(({ id, ...category }) => ({
  ...category,
  count: formatItemCount(countByCategory(id)),
}));

export const CATEGORY_FILTERS: CategoryFilter[] = [
  { id: "all", label: "All categories", count: PRODUCTS.length },
  { id: "bracelets", label: "Bracelets", count: countByCategory("bracelets") },
  { id: "earrings", label: "Earrings", count: countByCategory("earrings") },
  { id: "rings", label: "Rings", count: countByCategory("rings") },
  { id: "necklaces", label: "Necklaces", count: countByCategory("necklaces") },
  { id: "anklets", label: "Anklets", count: countByCategory("anklets") },
  { id: "sets", label: "Sets", count: countByCategory("sets") },
  { id: "hair-accessories", label: "Hair Accessories", count: countByCategory("hair-accessories") },
  { id: "watches", label: "Watches", count: countByCategory("watches") },
  { id: "accessories", label: "Accessories", count: countByCategory("accessories") },
  { id: "charms", label: "Charms", count: countByCategory("charms") },
];

export const BRAND_FILTERS: string[] = [
  "Glowfash",
  "Guess",
  "Chopard",
  "Graff",
  "Chaumet",
  "Bvlgari",
  "Boucheron",
  "Harry Winston",
];

export const STOCK_FILTERS: StockFilter[] = [
  { id: "instock", label: "In stock", count: PRODUCTS.filter((product) => product.stock > 0).length },
  { id: "outofstock", label: "Out of stock", count: PRODUCTS.filter((product) => product.stock <= 0).length },
];

export const RELATED_PRODUCTS: Product[] = PRODUCTS.slice(0, 4);
