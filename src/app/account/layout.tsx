import { createNoIndexMetadata } from "@/lib/seo";

export const metadata = createNoIndexMetadata("My Account", "/account");

export default function AccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
