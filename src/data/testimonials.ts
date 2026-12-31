import type { StaticImageData } from "next/image";
import avatarA from "@/images/avatar-a.jpg";
import avatarB from "@/images/avatar-b.jpg";
import avatarC from "@/images/avatar-c.jpg";

export interface Testimonial {
  stars: number;
  quote: string;
  avatar: StaticImageData;
  name: string;
  role: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    stars: 5,
    quote:
      "The ring exceeded every expectation — the craftsmanship is extraordinary and the consultation felt truly personal.",
    avatar: avatarA,
    name: "Amelia R.",
    role: "Verified Buyer",
  },
  {
    stars: 5,
    quote:
      "From sketch to final piece, the AURA team made the bespoke process effortless. Worth every appointment.",
    avatar: avatarB,
    name: "Daniel K.",
    role: "Verified Buyer",
  },
  {
    stars: 5,
    quote:
      "A necklace that photographs beautifully and feels even better in person. The gold weight is noticeably substantial.",
    avatar: avatarC,
    name: "Priya S.",
    role: "Verified Buyer",
  },
  {
    stars: 5,
    quote:
      "The ring is stunning! Everyday I get so many compliments. It is such a timeless piece of art.",
    avatar: avatarA,
    name: "Amanda R.",
    role: "Verified Buyer",
  },
  {
    stars: 5,
    quote:
      "The customer service was amazing and the necklace arrived beautifully packaged. Will definitely order again!",
    avatar: avatarB,
    name: "David G.",
    role: "Verified Buyer",
  },
  {
    stars: 5,
    quote:
      "Excellent quality and fast shipping. The gold weight is solid and top craftsmanship.",
    avatar: avatarC,
    name: "Elena M.",
    role: "Verified Buyer",
  },
  {
    stars: 5,
    quote:
      "I wear the bracelet every day. It catches the light beautifully and feels as though it was made just for me.",
    avatar: avatarA,
    name: "Sofia L.",
    role: "Verified Buyer",
  },
  {
    stars: 5,
    quote:
      "The earrings arrived in the most exquisite packaging. A gift I was proud to give — and even prouder to wear.",
    avatar: avatarB,
    name: "James T.",
    role: "Verified Buyer",
  },
  {
    stars: 5,
    quote:
      "From the first consultation, I knew I was in expert hands. The finished piece is heirloom quality.",
    avatar: avatarC,
    name: "Maya H.",
    role: "Verified Buyer",
  },
];
