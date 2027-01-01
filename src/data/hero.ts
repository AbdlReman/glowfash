import type { StaticImageData } from "next/image";
import heroBgV2A from "@/images/hero-bg-v2a.jpg";
import heroBgV2B from "@/images/hero-bg-v2b.jpg";
import heroBgV2C from "@/images/hero-bg-v2c.jpg";

export interface HeroSlide {
  id: number;
  subtitle: string;
  title: string;
  description: string;
  buttonText: string;
  buttonHref: string;
  bgImage: StaticImageData;
  align?: "left" | "center";
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 1,
    subtitle: "Simple & Elegant",
    title: "Embrace the Golden Standard of Elegance",
    description: "Designed to bring effortless sophistication to your everyday style.",
    buttonText: "Shop This Collection",
    buttonHref: "/shop",
    bgImage: heroBgV2A,
    align: "left",
  },
  {
    id: 2,
    subtitle: "Simple & Elegant",
    title: "The Radiance of Gold Tone, Redefined",
    description: "A reflection of timeless grace designed for the modern woman.",
    buttonText: "Shop This Collection",
    buttonHref: "/shop",
    bgImage: heroBgV2C,
    align: "center",
  },
  {
    id: 3,
    subtitle: "Simple & Elegant",
    title: "Gold Plated, Timeless Grace",
    description: "Designed to bring effortless sophistication to your everyday style.",
    buttonText: "Shop Now",
    buttonHref: "/shop",
    bgImage: heroBgV2B,
    align: "left",
  },
];
