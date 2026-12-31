"use client";

import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import CollectionPromo from "@/components/cards/collection-promo";
import heroBgA from "@/images/hero-bg-a.jpg";

type HeroProps = {
  className?: string;
  wrapperClassName?: string;
};

export default function Hero({ className }: HeroProps) {
  return (
    <header className={cn("relative flex flex-col pt-(--menubar-height)", className)}>
      <div className="absolute inset-0 overflow-hidden pointer-events-none bg-darker">
        <Image src={heroBgA} priority alt="Jewellery Collection Background" className="absolute inset-0 object-cover object-center w-full h-full" />
        <div className="absolute inset-0 bg-dark/70"></div>
      </div>
      <div className={cn("flex-1 flex items-center w-full pt-14 pb-16 sm:pt-20 sm:pb-24 md:pt-26 md:pb-30 lg:pt-32 lg:pb-40 xl:pt-40 xl:pb-48 2xl:pt-47.5 2xl:pb-57.5")}>
        <div className="container">
          <div className="row">
            <div className="2xl:column-12">
              <ScrollReveal mode="fade" direction="bottom" delay={200}>
                <p className="font-cursive text-primary-lighter text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-[1.17] mb-2 font-normal">
                  Simple & Elegant
                </p>
              </ScrollReveal>
              <ScrollReveal mode="fade" direction="bottom" delay={300}>
                <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-[6.25rem] leading-[1.12] font-bold text-white tracking-wide uppercase mb-3 md:mb-6 lg:mb-8">
                  GLAMOROUS & ELEGANT GEMSTONE JEWELRY
                </h1>
              </ScrollReveal>
              <ScrollReveal mode="fade" direction="bottom" delay={400}>
                <div className="flex flex-wrap items-center gap-5">
                  <Button variant="default" size="xl" nativeButton={false} render={<Link href="/shop"/>}
                  >
                    Shop This Collection
                  </Button>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full relative z-10">
        <div className="h-1/2 absolute bottom-0 inset-x-0 bg-white"></div>
        <div className="container">
          <ScrollReveal mode="scale" scaleFrom={95} scaleTo={100} delay={450} delayOS={100}>
            <CollectionPromo />
          </ScrollReveal>
        </div>
      </div>
    </header>
  );
}
