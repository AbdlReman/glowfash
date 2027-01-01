"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { ScrollReveal, getDelayClass } from "@/components/ui/scroll-reveal";
import { Section, SectionHead, SectionContent } from "@/components/layout/section";
import ProductCard from "@/components/cards/product-card";
import { PRODUCTS, type Product } from "@/data/shop";
import CartModal from "@/components/modals/cart-modal";
import patternBgA from "@/images/decoration/pattern-bg-a.png";

const FEATURED_PRODUCTS = PRODUCTS.filter((product) => product.slug).slice(0, 4);

type FeaturedProductsProps = {
  gap?: "default" | "top" | "bottom" | "none";
  className?: string;
  products?: Product[];
};

export default function FeaturedProducts({ gap = "default", className, products = FEATURED_PRODUCTS }: FeaturedProductsProps) {
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <>
      <Section gap={gap} className={cn("bg-primary-lighter relative overflow-hidden", className)}>
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-28">
          <Image src={patternBgA} width={2068} height={928} alt="Pattern Background" className="absolute inset-0 object-cover object-center size-full" />
        </div>
        <SectionHead>
          <div className="container">
            <div className="row text-center">
              <div className="column-12">
                <ScrollReveal mode="fade" direction="bottom" delay={100}>
                  <div className="font-cursive text-primary text-2xl md:text-3xl lg:text-4xl mb-3 font-normal capitalize">
                    New Arrivals
                  </div>
                </ScrollReveal>
                <ScrollReveal mode="fade" direction="bottom" delay={200}>
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-darker uppercase">
                    BRILLIANT DESIGN AND UNIQUE ELEGANCE
                  </h2>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </SectionHead>
        <SectionContent>
          <div className="container">
            <div className="row g-6">
              {products.map((product, index) => (
                <div key={product.id} className="column-12 sm:column-6 xl:column-3">
                  <ScrollReveal mode="fade" direction="bottom" className={cn("h-full", getDelayClass(index))} >
                    <ProductCard product={product} onAddToCart={() => setCartOpen(true)} />
                  </ScrollReveal>
                </div>
              ))}
            </div>
          </div>
        </SectionContent>
      </Section>
      <CartModal open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
