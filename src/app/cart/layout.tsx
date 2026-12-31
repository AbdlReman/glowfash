import { createNoIndexMetadata } from "@/lib/seo";

export const metadata = createNoIndexMetadata("Shopping Cart", "/cart");

export default function CartLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
