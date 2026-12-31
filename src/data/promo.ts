export interface PromoCardItem {
  id: string;
  tagline?: string;
  title: string;
  subtitle?: string;
  buttonText: string;
  buttonHref: string;
  bgColor?: string;
  buttonVariant?: "outline" | "primary";
}

export const PROMO_CARDS: PromoCardItem[] = [
  {
    id: "luxury-collection",
    tagline: "Explore New",
    title: "LUXURY COLLECTION",
    buttonText: "READ MORE",
    buttonHref: "/shop",
    bgColor: "bg-white",
    buttonVariant: "outline",
  },
  {
    id: "sale-promo",
    title: "UP TO 60% OFF",
    subtitle: "All Sterling & Diamond Rings",
    buttonText: "SHOP NOW",
    buttonHref: "/shop",
    bgColor: "bg-[#FCF8F2]",
    buttonVariant: "primary",
  },
];
