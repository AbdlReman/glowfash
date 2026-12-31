import type { StaticImageData } from "next/image";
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

export interface Product {
  id: number;
  name: string;
  rating: number;
  reviewsCount: number;
  price: string;
  numericPrice: number;
  category: string;
  brand: string;
  inStock: boolean;
  image: StaticImageData;
  gallery: StaticImageData[];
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
  image: StaticImageData;
}

export interface StockFilter {
  id: string;
  label: string;
  count?: number;
}

export interface ProductDetailSpecs {
  sku: string;
  categories: string;
  brand: string;
  availability: string;
  sizes: string[];
  colors: string[];
  priceAmount: string;
  carePrice: string;
  wishlistAdds: string;
  shortDesc: string;
  itemDetails: {
    brand: string;
    productCode: string;
    reference: string;
    type: string;
    rewardPoints: number;
    color: string;
    condition: string;
    availability: string;
  };
  careInstructions: string;
}

export const SHOP_CATEGORIES: ShopCategory[] = [
  { label: "Necklaces", count: "12 Items", href: "/shop?category=necklaces", image: categoryA },
  { label: "Earrings", count: "18 Items", href: "/shop?category=earrings", image: categoryB },
  { label: "Bracelets", count: "8 Items", href: "/shop?category=bracelets", image: categoryC },
  { label: "Rings", count: "15 Items", href: "/shop?category=rings", image: categoryD },
];

export const CATEGORY_FILTERS: CategoryFilter[] = [
  { id: "all", label: "All categories", count: 16 },
  { id: "bracelets", label: "Bracelets", count: 4 },
  { id: "earrings", label: "Earrings", count: 4 },
  { id: "rings", label: "Rings", count: 4 },
  { id: "necklaces", label: "Necklaces", count: 3 },
  { id: "charms", label: "Charms", count: 1 },
];

export const BRAND_FILTERS: string[] = [
  "Guess",
  "Chopard",
  "Graff",
  "Chaumet",
  "Bvlgari",
  "Boucheron",
  "Harry Winston",
];

export const STOCK_FILTERS: StockFilter[] = [
  { id: "instock", label: "In stock", count: 14 },
  { id: "outofstock", label: "Out of stock", count: 2 },
];

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Birthstone Diamond Bracelet",
    rating: 5,
    reviewsCount: 14,
    price: "$85.00",
    numericPrice: 85,
    category: "bracelets",
    brand: "Chopard",
    inStock: true,
    image: PRODUCT_IMAGES[0],
    gallery: [PRODUCT_IMAGES[0], PRODUCT_IMAGES[1], PRODUCT_IMAGES[2], PRODUCT_IMAGES[3]],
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
    inStock: true,
    image: PRODUCT_IMAGES[1],
    gallery: [PRODUCT_IMAGES[1], PRODUCT_IMAGES[2], PRODUCT_IMAGES[3], PRODUCT_IMAGES[4]],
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
    inStock: true,
    image: PRODUCT_IMAGES[2],
    gallery: [PRODUCT_IMAGES[2], PRODUCT_IMAGES[3], PRODUCT_IMAGES[4], PRODUCT_IMAGES[5]],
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
    inStock: true,
    image: PRODUCT_IMAGES[3],
    gallery: [PRODUCT_IMAGES[3], PRODUCT_IMAGES[4], PRODUCT_IMAGES[5], PRODUCT_IMAGES[6]],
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
    inStock: true,
    image: PRODUCT_IMAGES[4],
    gallery: [PRODUCT_IMAGES[4], PRODUCT_IMAGES[5], PRODUCT_IMAGES[6], PRODUCT_IMAGES[7]],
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
    inStock: true,
    image: PRODUCT_IMAGES[5],
    gallery: [PRODUCT_IMAGES[5], PRODUCT_IMAGES[6], PRODUCT_IMAGES[7], PRODUCT_IMAGES[8]],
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
    inStock: true,
    image: PRODUCT_IMAGES[6],
    gallery: [PRODUCT_IMAGES[6], PRODUCT_IMAGES[7], PRODUCT_IMAGES[8], PRODUCT_IMAGES[9]],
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
    inStock: true,
    image: PRODUCT_IMAGES[7],
    gallery: [PRODUCT_IMAGES[7], PRODUCT_IMAGES[8], PRODUCT_IMAGES[9], PRODUCT_IMAGES[10]],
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
    inStock: true,
    image: PRODUCT_IMAGES[8],
    gallery: [PRODUCT_IMAGES[8], PRODUCT_IMAGES[9], PRODUCT_IMAGES[10], PRODUCT_IMAGES[11]],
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
    inStock: true,
    image: PRODUCT_IMAGES[9],
    gallery: [PRODUCT_IMAGES[9], PRODUCT_IMAGES[10], PRODUCT_IMAGES[11], PRODUCT_IMAGES[12]],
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
    inStock: true,
    image: PRODUCT_IMAGES[10],
    gallery: [PRODUCT_IMAGES[10], PRODUCT_IMAGES[11], PRODUCT_IMAGES[12], PRODUCT_IMAGES[13]],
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
    image: PRODUCT_IMAGES[11],
    gallery: [PRODUCT_IMAGES[11], PRODUCT_IMAGES[12], PRODUCT_IMAGES[13], PRODUCT_IMAGES[14]],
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
    inStock: true,
    image: PRODUCT_IMAGES[12],
    gallery: [PRODUCT_IMAGES[12], PRODUCT_IMAGES[13], PRODUCT_IMAGES[14], PRODUCT_IMAGES[0]],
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
    inStock: true,
    image: PRODUCT_IMAGES[13],
    gallery: [PRODUCT_IMAGES[13], PRODUCT_IMAGES[14], PRODUCT_IMAGES[0], PRODUCT_IMAGES[1]],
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
    inStock: true,
    image: PRODUCT_IMAGES[14],
    gallery: [PRODUCT_IMAGES[14], PRODUCT_IMAGES[0], PRODUCT_IMAGES[1], PRODUCT_IMAGES[2]],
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
    image: PRODUCT_IMAGES[14],
    gallery: [PRODUCT_IMAGES[14], PRODUCT_IMAGES[0], PRODUCT_IMAGES[1], PRODUCT_IMAGES[2]],
  },
];

export const DEFAULT_PRODUCT_SPECS: ProductDetailSpecs = {
  sku: "U2022",
  categories: "Earrings, Sapphire",
  brand: "Pandora",
  availability: "25 In Stock",
  sizes: ["S", "M", "L"],
  colors: ["#E8D5C4", "#F2B6A0", "#A8C5D4", "#30737C", "#7E907B"],
  priceAmount: "$450.00",
  carePrice: "$39",
  wishlistAdds: "32,145 Adds",
  shortDesc:
    "Must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system, and expound.",
  itemDetails: {
    brand: "Nia Fashion",
    productCode: "Product 20",
    reference: "4566566666562",
    type: "Earrings",
    rewardPoints: 500,
    color: "Gray",
    condition: "New",
    availability: "In Stock",
  },
  careInstructions:
    "Store pieces in a soft pouch away from moisture. Wipe gently with a lint-free cloth after wear. Avoid contact with perfume, lotion, and harsh chemicals to preserve the finish.",
};

export const RELATED_PRODUCTS: Product[] = PRODUCTS.slice(0, 4);
