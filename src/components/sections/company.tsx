"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { Section, SectionHead, SectionContent } from "@/components/layout/section";
import { cn } from "@/lib/utils";

import aboutC from "@/images/about-c.jpg"
import aboutD from "@/images/about-d.jpg"
import aboutE from "@/images/about-e.jpg"

type CompanyProps = {
  gap?: "default" | "top" | "bottom" | "none";
  className?: string;
};

export default function Company({ gap = "default", className }: CompanyProps) {
  return (
    <Section gap={gap} className={cn("bg-white", className)}>
      <SectionHead>
        <div className="container">
          <div className="row text-center">
            <div className="column-12">
              <ScrollReveal mode="fade" direction="bottom" delay={100}>
                <div className="font-cursive text-primary text-2xl md:text-3xl lg:text-4xl mb-3 font-normal capitalize">
                  Glowfash Company
                </div>
              </ScrollReveal>
              <ScrollReveal mode="fade" direction="bottom" delay={200}>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-darker uppercase">
                  PRECIOUS METALS
                </h2>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </SectionHead>
      <SectionContent>
        <div className="container">
          <div className="row g-8">
            <div className="column-12 md:column-6 lg:column-4">
              <ScrollReveal mode="fade" direction="bottom" delay={100} className="flex flex-col gap-8 justify-between h-full text-start">
                <div className="relative w-full overflow-hidden grow">
                  <Image src={aboutC} alt="Precious Metals Ring Detail" className="object-cover w-full h-full max-lg:max-h-130" />
                </div>
                <div>
                  <h3 className="text-2xl lg:text-3xl font-bold text-darker uppercase mb-4">
                    OUR VALUES
                  </h3>
                  <p className="text-body text-sm lg:text-base leading-relaxed">
                    The world is our home and we are called to leave it better than we found it. Everything we do, from creating sustainable products to building communities, is based on that principle. When you buy Glowfash jewelry, you’re supporting our artists and helping them make their lives, and the lives of their families, better.
                  </p>
                </div>
              </ScrollReveal>
            </div>
            <div className="column-12 md:column-6 lg:column-4 max-lg:hidden">
              <ScrollReveal mode="scale" scaleFrom={95} scaleTo={100} delay={200} className="w-full h-full relative overflow-hidden">
                <Image src={aboutD} alt="Glowfash Jewellery Model" className="object-cover object-center h-full"/>
              </ScrollReveal>
            </div>
            <div className="column-12 md:column-6 lg:column-4">
              <ScrollReveal mode="fade" direction="bottom" delay={300} className="flex flex-col lg:flex-col-reverse gap-8 justify-between h-full text-start">
                <div className="relative w-full overflow-hidden grow">
                  <Image src={aboutE} alt="Jewellery Philosophy Necklace" className="object-cover w-full h-full max-lg:max-h-130"/>
                </div>
                <div>
                  <h3 className="text-2xl lg:text-3xl font-bold text-darker uppercase mb-4">
                    OUR PHILOSOPHY
                  </h3>
                  <p className="text-body text-sm lg:text-base leading-relaxed">
                    Built on the idea that life is yours for the making, Glowfash is a modular fine jewelry brand that, in its modularity, empowers you to live exactly as you are in a world of limitless possibilities.
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </SectionContent>
    </Section>
  );
}
