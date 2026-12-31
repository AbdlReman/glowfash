"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { Section, SectionContent } from "@/components/layout/section";
import aboutA from "@/images/about-a.jpg"
import aboutB from "@/images/about-b.jpg"

type AboutProps = {
  gap?: "default" | "top" | "bottom" | "none";
  className?: string;
};

export default function About({ gap = "default", className }: AboutProps) {
  return (
    <Section gap={gap} className={className}>
      <SectionContent>
        <div className="container">
          <div className="row gy-8 items-center justify-between">
            <div className="lg:column-5 md:column-5">
              <ScrollReveal delay={100} className="relative pe-[25%] pb-[23%] lg:-me-10">
                <div className="absolute w-[62%] h-[68%] top-[19%] left-[24%] border-2 border-primary"></div>
                <Image src={aboutA} alt="Jewelry design process" className="relative object-cover" />
                <div className="w-[65%] absolute bottom-0 right-0">
                  <Image src={aboutB} alt="Woman wearing jewelry" className="object-cover" />
                </div>
              </ScrollReveal>
            </div>
            <div className="lg:column-6  md:column-7">
              <div className="flex flex-col">
                <ScrollReveal mode="fade" direction="bottom" delay={200}>
                  <div className="font-cursive text-primary-light text-2xl md:text-3xl lg:text-4xl xl:text-5xl leading-[1.17] font-normal mb-1.5"> About Us </div>
                </ScrollReveal>
                <ScrollReveal mode="fade" direction="bottom" delay={300}>
                  <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-darker uppercase mb-5 leading-tight">
                    EXPLORING THE BEAUTY OF ADORNMENTS
                  </h2>
                </ScrollReveal>
                <ScrollReveal mode="fade" direction="bottom" delay={400}>
                  <p className="text-body text-base lg:text-lg leading-loose mb-8">
                    At Glowfash, we create gemstone jewelry that captures unique personality and elegance. Our dedicated craftsmen bring decades of specialized expertise, shaping selected materials into timeless works of art that celebrate life's most precious moments.
                  </p>
                </ScrollReveal>
                <ScrollReveal mode="fade" direction="bottom" delay={500}>
                  <Button variant="default" size="lg" nativeButton={false} render={<Link href="/about" />}>
                    Read More
                  </Button>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </div>
      </SectionContent>
    </Section>
  );
}
