import type { StaticImageData } from "next/image";
import posts from "./blog-posts.json";
import cover0 from "@/images/jan/Shoot-Sep25-Amsterdam-41.jpg";
import cover1 from "@/images/jan/Accessorize_It_All-_How_Rings_Complete_Your_Style_Story.jpg";
import cover2 from "@/images/jan/Necklace_Sets_That_Steal_the_Spotlight_Because_You_Deserve_Nothing_Less_04b2ce65-0b00-4ad9-908f-3cc0ff6712f0.png";
import cover3 from "@/images/jan/img114.jpg";
import cover4 from "@/images/jan/Valentine_s_Day_Gift_Guide.png";
import cover5 from "@/images/jan/small-hoop-earrings-with-pearls.jpg";
import cover6 from "@/images/jan/Shoot-Okt25-Amsterdam-01.jpg";
import cover7 from "@/images/jan/Wrist_Wonders_by_Estele-_How_to_Wear_Bracelets_with_Sophistication_and_Style.png";
import cover8 from "@/images/jan/Gorgeous_Earrings_that_Will_Look_Wow_on_Every_Indian_Girl-Estele_Edition.png";
import cover9 from "@/images/jan/Shoot-Sep25-Amsterdam-33.jpg";
import cover10 from "@/images/jan/Shoot-Aug25-Parijs-41.jpg";
import cover11 from "@/images/jan/Golden_Moments-_Estele_s_Sophisticated_Necklaces_to_Dazzle_and_Adore_2ea2d581-9358-4b49-b64a-ca30b7e54d37.jpg";
import cover12 from "@/images/jan/Your_Perfect_Wedding_Day_Starts_with_Sparkling_Jewelry_Choices.jpg";
import cover13 from "@/images/jan/Shoot-Sep25-Gorssel-14.jpg";
import cover14 from "@/images/jan/Top_Fashion_Jewellery_Trends_for_2025_Every_Woman_Should_Know_5db3e4dc-f4d6-4a85-b924-776d735fa05e.jpg";
import cover15 from "@/images/jan/Your_Big_Day_Deserves_the_Big_Sparkle-_Explore_Estele_s_Wedding_Jewellery.png";
import cover16 from "@/images/jan/Elegant jewelry gift ideas display.png";
import cover17 from "@/images/jan/Gold jewelry trends and heritage.png";
import cover18 from "@/images/jan/valentine day gift guide Jan 22, 2026, 10_23_18 AM.png";
import cover19 from "@/images/jan/Valentine's necklaces for him22-jan.png";
import cover20 from "@/images/jan/Valentine day jewley gifts Jan 22, 2026, 10_20_40 AM.png";
import cover21 from "@/images/jan/valintineJan 22, 2026, 09_53_50 AM.png";
import cover22 from "@/images/jan/jewelry-brands-Jan-29-2026.jpg";
import cover23 from "@/images/jan/jewelry-guide-en-2026.png";
import cover24 from "@/images/may/lisa-goals-ring-may-2026.png";

export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  date: string;
  isoDate: string;
  category: string;
  excerpt: string;
  contentHtml: string;
  image: StaticImageData;
  coverImageUrl: string;
  seoTitle: string;
  seoDescription: string;
  author: {
    name: string;
    role: string;
  };
  tags: string[];
}

const COVER_IMAGES: StaticImageData[] = [
  cover0,
  cover1,
  cover2,
  cover3,
  cover4,
  cover5,
  cover6,
  cover7,
  cover8,
  cover9,
  cover10,
  cover11,
  cover12,
  cover13,
  cover14,
  cover15,
  cover16,
  cover17,
  cover18,
  cover19,
  cover20,
  cover21,
  cover22,
  cover23,
  cover24,
];

function formatDate(isoDate: string) {
  return new Date(`${isoDate}T00:00:00`)
    .toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    })
    .toUpperCase();
}

export const BLOG_POSTS: BlogPost[] = posts
  .map((post, index) => ({
    id: post.id,
    slug: post.slug,
    title: post.title,
    date: formatDate(post.date),
    isoDate: post.date,
    category: post.category.toUpperCase(),
    excerpt: post.excerpt,
    contentHtml: post.contentHtml,
    image: COVER_IMAGES[index],
    coverImageUrl: post.coverImageUrl,
    seoTitle: post.seoTitle,
    seoDescription: post.seoDescription,
    author: {
      name: "Glowfash",
      role: "Jewelry Editor",
    },
    tags: post.tags,
  }))
  .sort((a, b) => (a.isoDate < b.isoDate ? 1 : -1));

export function getBlogPost(idOrSlug: string) {
  return BLOG_POSTS.find(
    (post) => post.slug === idOrSlug || String(post.id) === idOrSlug
  );
}
