import { Mail, CallAlt, MapPinFill } from "@/components/icons";

export const CONTACT_INFO = [
  { icon: MapPinFill, text: "Outstanding service in New York City" },
  { icon: CallAlt, text: "+1 (123) 456-7890" },
  { icon: Mail, text: "info@glowfash.com" },
];

export const NAV_ITEMS = [
  { label: "Home", href: "/" },
  {
    label: "Shop",
    children: [
      { label: "Shop Catalog", href: "/shop" },
      { label: "Product Detail", href: "/shop/1" },
      { label: "Shopping Cart", href: "/cart" },
      { label: "Checkout", href: "/checkout" },
      { label: "Order Tracking", href: "/order-tracking" },
      { label: "Wishlist", href: "/wishlist" },
    ],
  },
  {
    label: "Pages",
    children: [
      { label: "About Us", href: "/about" },
      { label: "My Account", href: "/account" },
      {
        label: "Blog",
        children: [
          { label: "Blog Grid", href: "/blog" },
          { label: "Single Post", href: "/blog/lisa-goals-world-cup-ring-nova-flux" },
        ],
      },
      { label: "FAQs", href: "/faqs" },
    ],
  },
  { label: "Contact", href: "/contact" },
];
