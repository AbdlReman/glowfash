"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { Section, SectionContent } from "@/components/layout/section";
import { cn } from "@/lib/utils";
import ctaImage from "@/images/cta-a.jpg"
import patternBgA from "@/images/decoration/pattern-bg-a.png";

type CTAProps = {
  gap?: "default" | "top" | "bottom" | "none";
  className?: string;
};

export default function CTA({ gap = "none", className }: CTAProps) {
  return (
    <Section gap={gap} className={cn("overflow-hidden bg-primary-lighter", className)}>
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-28">
        <Image src={patternBgA} width={2068} height={928} alt="Pattern Background" className="absolute inset-0 object-cover object-center size-full" />
      </div>
      <SectionContent>
        <div className="container">
          <div className="row gy-0 justify-between">
            <div className="column-12 lg:column-6 self-center">
              <div className="text-block lg:pe-6 xl:pe-12 py-15 sm:py-20 lg:py-12">
                <ScrollReveal mode="fade" direction="bottom" delay={100}>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-darker uppercase mb-4 leading-tight">
                    Chic Petal Perfection
                  </h2>
                </ScrollReveal>
                <ScrollReveal mode="fade" direction="bottom" delay={200}>
                  <p className="text-body text-base md:text-lg font-normal leading-relaxed mb-6 lg:mb-8">
                    Jewelry Is Favored By Both Men And Women Because It Shows Luxury &amp; Class; Own Aesthetic Taste, Affirming Position...
                  </p>
                </ScrollReveal>
                <ScrollReveal mode="fade" direction="bottom" delay={300}>
                  <div className="mt-10 lg:mt-17.5">
                    <Button variant="outline-dark" size="lg" nativeButton={false} render={<Link href="/shop" />} >
                      Shop Now
                    </Button>
                  </div>
                </ScrollReveal>
              </div>
            </div>
            <div className="column-12 lg:column-5 2xl:column-4">
              <div className="relative h-64 sm:h-80 md:h-96 lg:h-full lg:max-h-130 w-screen max-lg:overlap-row lg:w-[42vw] 2xl:w-[40vw] max-lg:mx-auto lg:-ms-3 overflow-hidden">
                <Image src={ctaImage} alt="Gold rings with delicate floral accents" className="object-cover object-center h-full w-full" />
              </div>
            </div>
          </div>
        </div>
      </SectionContent>
    </Section>
  );
}
