import type { Metadata } from "next";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import { TooltipProvider } from "@/components/ui/tooltip";
import Preloader from "@/components/ui/preloader";
import "@/css/globals.css";

export const metadata: Metadata = {
  title: {
    default: "Glowfash - Elegant Jewelry Store",
    template: "%s | Glowfash - Elegant Jewelry Store",
  },
  description: "Glowfash is a modern jewelry store with a luxury design and a premium visual experience.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`h-full antialiased`}>
      <body suppressHydrationWarning={true} className={`prose-heading:text- min-h-full flex flex-col text-body`}>
        <Preloader />
        <TooltipProvider>
          <Navbar />
          {children}
          <Footer />
        </TooltipProvider>
      </body>
    </html>
  );
}
