"use client";

import Image from "next/image";
import { ScrollReveal, getDelayClass } from "@/components/ui/scroll-reveal";
import { Section, SectionContent } from "@/components/layout/section";
import ctaB from "@/images/cta-b.jpg"
import { cn } from "@/lib/utils";
import { VALUES } from "@/data/services";

type ServicesValueProps = {
  gap?: "default" | "top" | "bottom" | "none";
  className?: string;
};

export default function ServicesValue({ gap = "default", className }: ServicesValueProps) {
  return (
    <Section gap={gap} className={cn("bg-white overflow-hidden", className)}>
      <SectionContent>
        <div className="container">
          <ScrollReveal mode="scale" scaleFrom={98} scaleTo={100} delay={100} className="w-full relative overflow-hidden">
            <Image src={ctaB} alt="Hands wearing fine jewelry banner" className="object-cover object-center" />
          </ScrollReveal>
        </div>
      </SectionContent>
      <SectionContent>
        <div className="container">
          <div className="row g-8 text-center justify-center">
            {VALUES.map((val, index) => {
              const Icon = val.icon;
              return (
                <div key={index} className="column-12 md:column-4">
                  <ScrollReveal mode="fade" direction="bottom" className={cn("flex flex-col items-center gap-4.5 max-w-sm mx-auto", getDelayClass(index))} >
                    <Icon className="size-10 text-darker fill-none" />
                    <div className="flex flex-col gap-1.5">
                      <h3 className="text-lg lg:text-2xl leading-snug font-bold text-darker uppercase">
                        {val.title}
                      </h3>
                      <p className="text-body text-sm lg:text-lg leading-relaxed">
                        {val.description}
                      </p>
                    </div>
                  </ScrollReveal>
                </div>
              );
            })}
          </div>
        </div>
      </SectionContent>
    </Section>
  );
}
