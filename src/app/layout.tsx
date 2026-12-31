import type { Metadata } from "next";
import { Montserrat, Outfit } from "next/font/google";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import { TooltipProvider } from "@/components/ui/tooltip";
import Preloader from "@/components/ui/preloader";
import "@/css/globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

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
    <html lang="en" className={`${montserrat.variable} ${outfit.variable} h-full antialiased`}>
      <body suppressHydrationWarning={true} className={`${montserrat.className} prose-heading:text- min-h-full flex flex-col text-body`}>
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
