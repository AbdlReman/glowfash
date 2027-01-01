"use client";

import Link from "next/link";
import Image from "next/image";
import { ScrollReveal, getDelayClass } from "@/components/ui/scroll-reveal";
import { Section, SectionHead, SectionContent } from "@/components/layout/section";
import CollectionPromo from "@/components/cards/collection-promo";
import { cn } from "@/lib/utils";
import { SHOP_CATEGORIES } from "@/data/shop";

type CategoriesProps = {
  gap?: "default" | "top" | "bottom" | "none";
  className?: string;
  promo?: boolean
};

export default function Categories({ gap = "default", promo = false, className }: CategoriesProps) {
  return (
    <Section gap={gap} className={className}>
      <SectionHead>
        <div className="container">
          <div className="row text-center">
            <div className="column-12">
              <ScrollReveal mode="fade" direction="bottom" delay={100}>
                <div className="font-cursive text-primary text-2xl md:text-3xl lg:text-4xl mb-3 font-normal capitalize">
                  Shop Collection
                </div>
              </ScrollReveal>
              <ScrollReveal mode="fade" direction="bottom" delay={200}>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-darker uppercase">
                  Shop by categories
                </h2>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </SectionHead>
      <SectionContent>
        <div className="container">
          <div className="row g-6 md:g-8">
            {SHOP_CATEGORIES.map((cat, index) => (
              <div key={index} className="column-12 sm:column-6 lg:column-3">
                <ScrollReveal mode="fade" direction="bottom" className={cn("group overflow-hidden", getDelayClass(index))} >
                  <Link href={cat.href} className="relative w-full block aspect-[4/5] overflow-hidden">
                    <Image src={cat.image} alt={cat.label} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute bottom-6 sm:bottom-10 text-center inset-x-0 flex justify-center">
                      <h6 className="bg-white text-base font-bold text-darker uppercase w-max px-5 py-2.5"> {cat.label} </h6>
                    </div>
                  </Link>
                </ScrollReveal>
              </div>
            ))}
          </div>
        </div>
      </SectionContent>

      {promo && <SectionContent gap="medium">
        <div className="container">
          <ScrollReveal mode="scale" scaleFrom={95} scaleTo={100} delay={500} delayOS={100}>
            <CollectionPromo />
          </ScrollReveal>
        </div>
      </SectionContent>}
    </Section>
  );
}
