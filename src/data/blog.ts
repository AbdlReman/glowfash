import type { StaticImageData } from "next/image";
import blogA from "@/images/blog-a.jpg";
import blogB from "@/images/blog-b.jpg";
import blogC from "@/images/blog-c.jpg";
import blogD from "@/images/blog-d.jpg";
import blogE from "@/images/blog-e.jpg";
import blogF from "@/images/blog-f.jpg";

export interface BlogPost {
  id: number;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  image: StaticImageData;
  secondaryImage: StaticImageData;
  author: {
    name: string;
    role: string;
  };
  tags: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 1,
    title: "Elegant Charms: Embracing the Essence of Classic Style",
    date: "JANUARY 19, 2024",
    category: "FASHION",
    excerpt:
      "Our goal has always been to motivate, encourage and release our fellow creatives to do their thing...",
    image: blogA,
    secondaryImage: blogB,
    author: {
      name: "Javier Morales",
      role: "Jewelry Stylist",
    },
    tags: [
      "Baher",
      "Baby Needs",
      "Beauty",
      "Cosmetic Care",
      "Minimal",
      "Organic",
      "Jewelry",
      "Simple",
      "Fashion",
    ],
  },
  {
    id: 2,
    title: "Radiant Adornments: Adding Glamour to Your Ensemble",
    date: "APRIL 19, 2025",
    category: "EARRINGS",
    excerpt:
      "Our goal has always been to motivate, encourage and release our fellow creatives to do their thing...",
    image: blogB,
    secondaryImage: blogC,
    author: {
      name: "Javier Morales",
      role: "Fashion Editor",
    },
    tags: [
      "Baher",
      "Baby Needs",
      "Beauty",
      "Cosmetic Care",
      "Minimal",
      "Organic",
      "Jewelry",
      "Simple",
      "Fashion",
    ],
  },
  {
    id: 3,
    title: "Choosing Sterling Silver as a Wedding Gift",
    date: "JUN 19, 2024",
    category: "SILVER",
    excerpt:
      "Our goal has always been to motivate, encourage and release our fellow creatives to do their thing...",
    image: blogC,
    secondaryImage: blogD,
    author: {
      name: "Javier Morales",
      role: "Content Director",
    },
    tags: [
      "Baher",
      "Baby Needs",
      "Beauty",
      "Cosmetic Care",
      "Minimal",
      "Organic",
      "Jewelry",
      "Simple",
      "Fashion",
    ],
  },
  {
    id: 4,
    title: "Let's relax, our bath products have arrived.",
    date: "JANUARY 19, 2024",
    category: "LIFESTYLE",
    excerpt:
      "Our goal has always been to motivate, encourage and release our fellow creatives to do their thing...",
    image: blogD,
    secondaryImage: blogE,
    author: {
      name: "Javier Morales",
      role: "Jewelry Stylist",
    },
    tags: [
      "Baher",
      "Baby Needs",
      "Beauty",
      "Cosmetic Care",
      "Minimal",
      "Organic",
      "Jewelry",
      "Simple",
      "Fashion",
    ],
  },
  {
    id: 5,
    title: "September Trends: Woman Winter Trends",
    date: "APRIL 19, 2025",
    category: "TRENDS",
    excerpt:
      "Our goal has always been to motivate, encourage and release our fellow creatives to do their thing...",
    image: blogE,
    secondaryImage: blogF,
    author: {
      name: "Javier Morales",
      role: "Fashion Editor",
    },
    tags: [
      "Baher",
      "Baby Needs",
      "Beauty",
      "Cosmetic Care",
      "Minimal",
      "Organic",
      "Jewelry",
      "Simple",
      "Fashion",
    ],
  },
  {
    id: 6,
    title: "Elegant Charms: Embracing the Essence of Classic Style",
    date: "JUN 19, 2024",
    category: "CHARMS",
    excerpt:
      "Our goal has always been to motivate, encourage and release our fellow creatives to do their thing...",
    image: blogF,
    secondaryImage: blogA,
    author: {
      name: "Javier Morales",
      role: "Content Director",
    },
    tags: [
      "Baher",
      "Baby Needs",
      "Beauty",
      "Cosmetic Care",
      "Minimal",
      "Organic",
      "Jewelry",
      "Simple",
      "Fashion",
    ],
  },
  {
    id: 7,
    title: "The Art of Layering: Necklaces That Tell a Story",
    date: "MARCH 12, 2025",
    category: "NECKLACES",
    excerpt:
      "Discover how to combine delicate chains, pendants, and chokers into a layered look that feels intentional rather than cluttered.",
    image: blogC,
    secondaryImage: blogA,
    author: {
      name: "Elena Voss",
      role: "Senior Stylist",
    },
    tags: ["Layering", "Necklaces", "Gold", "Everyday", "Styling", "Minimal"],
  },
  {
    id: 8,
    title: "Why Lab-Grown Diamonds Are Reshaping Modern Luxury",
    date: "AUGUST 3, 2024",
    category: "DIAMONDS",
    excerpt:
      "From ethical sourcing to identical brilliance, lab-grown stones are redefining what conscious luxury looks like in the 21st century.",
    image: blogE,
    secondaryImage: blogD,
    author: {
      name: "Marcus Chen",
      role: "Gemologist",
    },
    tags: ["Diamonds", "Sustainability", "Ethical", "Engagement", "Luxury"],
  },
  {
    id: 9,
    title: "Pearls Beyond Tradition: Styling for Every Generation",
    date: "NOVEMBER 28, 2024",
    category: "PEARLS",
    excerpt:
      "Freshwater, Akoya, or South Sea—learn how contemporary designers are giving pearls a bold, youthful edge without losing their heritage.",
    image: blogB,
    secondaryImage: blogF,
    author: {
      name: "Amelia Hart",
      role: "Fashion Writer",
    },
    tags: ["Pearls", "Heritage", "Modern", "Earrings", "Bridal", "Classic"],
  },
  {
    id: 10,
    title: "Building a Capsule Jewelry Wardrobe in Five Pieces",
    date: "FEBRUARY 7, 2025",
    category: "GUIDES",
    excerpt:
      "A curated edit of five versatile essentials—hoops, a signet ring, a tennis bracelet, studs, and a pendant—that cover every occasion.",
    image: blogA,
    secondaryImage: blogE,
    author: {
      name: "Javier Morales",
      role: "Jewelry Stylist",
    },
    tags: ["Capsule", "Essentials", "Rings", "Bracelets", "Guide", "Minimal"],
  },
  {
    id: 11,
    title: "Rose Gold vs. Yellow Gold: Finding Your Metal Match",
    date: "MAY 21, 2024",
    category: "METALS",
    excerpt:
      "Skin undertones, wardrobe palettes, and lifestyle all play a role in choosing between warm yellow gold and the soft blush of rose gold.",
    image: blogD,
    secondaryImage: blogB,
    author: {
      name: "Elena Voss",
      role: "Senior Stylist",
    },
    tags: ["Rose Gold", "Yellow Gold", "Metals", "Skin Tone", "Rings"],
  },
  {
    id: 12,
    title: "Statement Earrings for Evening Events: A Stylist's Playbook",
    date: "OCTOBER 15, 2025",
    category: "EARRINGS",
    excerpt:
      "From chandelier drops to sculptural cuffs, we break down how to pair bold ear pieces with updos, off-shoulder gowns, and sleek ponytails.",
    image: blogF,
    secondaryImage: blogC,
    author: {
      name: "Amelia Hart",
      role: "Fashion Writer",
    },
    tags: ["Earrings", "Evening", "Statement", "Events", "Gala", "Bold"],
  },
  {
    id: 13,
    title: "Caring for Fine Jewelry: What Your At-Home Routine Is Missing",
    date: "JULY 9, 2024",
    category: "CARE",
    excerpt:
      "Proper storage, gentle cleaning, and knowing when to visit a bench jeweler can add decades of life to heirloom-quality pieces.",
    image: blogA,
    secondaryImage: blogD,
    author: {
      name: "Marcus Chen",
      role: "Gemologist",
    },
    tags: ["Care", "Maintenance", "Storage", "Cleaning", "Heirloom", "Tips"],
  },
  {
    id: 14,
    title: "Engagement Ring Trends We Are Watching in 2026",
    date: "JANUARY 2, 2026",
    category: "BRIDAL",
    excerpt:
      "East-west settings, mixed-metal bands, and colored gemstones are leading the next wave of proposal-ready designs this season.",
    image: blogE,
    secondaryImage: blogA,
    author: {
      name: "Javier Morales",
      role: "Content Director",
    },
    tags: ["Bridal", "Engagement", "Trends", "2026", "Rings", "Proposal"],
  },
];
