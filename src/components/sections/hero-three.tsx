"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { Button } from "@/components/ui/button";
import heroBgA from "@/images/hero-bg-v3a.jpg";
import heroA from "@/images/hero-a.jpg"
import { Star } from "../icons";

export default function Hero3() {
  return (
    <header className="relative flex flex-col pt-(--menubar-height)">
      <div className="absolute inset-0 overflow-hidden pointer-events-none bg-darker">
        <Image src={heroBgA} priority alt="Jewellery Collection Background" className="absolute inset-0 object-cover object-center w-full h-full" />
        <div className="absolute inset-0 bg-dark/70"></div>
      </div>
      <div className="py-16 sm:py-20 md:py-28 2xl:py-45">
        <div className="container">
          <div className="row g-12">
            <div className="column-12 lg:column-7">
              <div className="2xl:pe-10">

                <ScrollReveal mode="fade" direction="bottom" delay={200}>
                  <div className="font-cursive text-primary-lighter text-2xl md:text-3xl lg:text-4xl xl:text-5xl leading-[1.17] mb-3 font-normal">
                    Handcrafted Perfection
                  </div>
                </ScrollReveal>
                <ScrollReveal mode="fade" direction="bottom" delay={300}>
                  <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-[5.625rem] leading-[1.12] font-bold text-white mb-4">
                    Elegance Sculpted in Timeless Gold & Diamonds.
                  </h1>
                </ScrollReveal>
                <ScrollReveal mode="fade" direction="bottom" delay={300}>
                  <p className="text-white text-base sm:text-lg md:text-xl leading-relaxed mb-6 sm:mb-8 lg:mb-12.5">Discover bespoke 18K gold and GIA-certified diamond creations tailored for your most cherished milestones.</p>
                </ScrollReveal>
                <ScrollReveal mode="fade" direction="bottom" delay={400}>
                  <div className="flex flex-wrap items-center">
                    <Button variant="default" size="xl" nativeButton={false} render={<Link href="/shop" />}>
                      Shop This Collection
                    </Button>
                  </div>
                </ScrollReveal>

                <ScrollReveal mode="fade" direction="bottom" delay={500}>
                  <ul className="w-full grid grid-cols-3 gap-3 sm:flex sm:items-center sm:gap-10 mt-6 sm:mt-8 lg:mt-12.5">
                    <li>
                      <h5 className="mb-1.5 sm:mb-3 text-2xl sm:text-3xl/none font-semibold text-primary">100%</h5>
                      <div className="text-xs sm:text-sm/snug font-medium text-white">Certified Ethical Gold</div>
                    </li>
                    <li>
                      <h5 className="mb-1.5 sm:mb-3 text-2xl sm:text-3xl/none font-semibold text-primary">22yrs</h5>
                      <div className="text-xs sm:text-sm/snug font-medium text-white">Master Craftsmanship</div>
                    </li>
                    <li>
                      <h5 className="mb-1.5 sm:mb-3 text-2xl sm:text-3xl/none font-semibold text-primary">4.9/5</h5>
                      <div className="text-xs sm:text-sm/snug font-medium text-white">Client Satisfaction</div>
                    </li>
                  </ul>
                </ScrollReveal>
              </div>
            </div>
            <div className="column-12 lg:column-5">
              <ScrollReveal mode="scale" scaleFrom={95} scaleTo={100} delay={300} className="relative w-full h-full flex justify-center lg:justify-end">
                <div className="relative w-full h-full max-lg:max-h-130">
                  <Image src={heroA} alt="Luxury Pearl Showcase" className="object-cover object-center w-full h-full" />
                  <div className="absolute top-4 inset-e-4 sm:top-8 sm:inset-e-8 xl:-inset-e-8 lg:-inset-e-6 bg-darker/80 backdrop-blur-lg py-3 px-3.5 sm:py-4 sm:px-5 border border-white/10 text-white flex gap-3">
                    <div className="bg-primary/10 text-primary size-9 rounded-full flex items-center justify-center">
                      <Star className="size-4 fill-primary" />
                    </div>
                    <div className="">
                      <div className="text-sm font-normal text-white"> 4.9 / 5 Rating </div>
                      <div className="text-xs font-normal text-white/50"> 2,400+ Reviews </div>
                    </div>
                  </div>
                  <div className="absolute bottom-4 inset-e-4 sm:bottom-8 sm:inset-e-8 bg-darker/80 backdrop-blur-xl p-3 sm:p-4 border border-white/10 text-white text-center">
                    <span className="font-serif text-2xl lg:text-3xl font-bold text-primary uppercase tracking-widest block mb-0.5">
                      GIA
                    </span>
                    <div className="text-[10px] font-normal">
                      COLORLESS DIAMONDS
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
