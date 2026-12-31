"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ScrollReveal, getDelayClass } from "@/components/ui/scroll-reveal";
import { Section, SectionContent } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import ProductCard from "@/components/cards/product-card";
import CartModal from "@/components/modals/cart-modal";
import { PRODUCTS, Product } from "@/data/shop";

type WishlistGridProps = {
  gap?: "default" | "top" | "bottom" | "none";
  className?: string;
};

export default function WishlistGrid({ gap = "default", className }: WishlistGridProps) {
  const [wishlistItems, setWishlistItems] = useState<Product[]>([
    PRODUCTS[0],
    PRODUCTS[1],
    PRODUCTS[2],
    PRODUCTS[4],
  ]);
  const [cartOpen, setCartOpen] = useState(false);

  const removeItem = (id: number) => {
    setWishlistItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <>
      <Section gap={gap} className={cn("bg-white", className)}>
        <SectionContent>
          <div className="container">
            {wishlistItems.length > 0 ? (
              <div className="row g-6">
                {wishlistItems.map((item, index) => (
                  <div key={item.id} className="column-12 sm:column-6 lg:column-3">
                    <ScrollReveal mode="fade" direction="bottom" className={cn("h-full", getDelayClass(index))}>
                      <ProductCard product={item} showReviews isWishlisted onToggleWishlist={removeItem} onAddToCart={() => setCartOpen(true)}
                        className="h-full"
                      />
                    </ScrollReveal>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-16 text-center text-dark/60 flex flex-col items-center gap-4">
                <p className="font-serif text-lg text-darker">Your wishlist is currently empty.</p>
                <Button nativeButton={false} render={<Link href="/shop" />}>
                  Explore Collection
                </Button>
              </div>
            )}
          </div>
        </SectionContent>
      </Section>
      <CartModal open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
