import { createNoIndexMetadata } from "@/lib/seo";

export const metadata = createNoIndexMetadata("Order Tracking", "/order-tracking");

export default function OrderTrackingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
