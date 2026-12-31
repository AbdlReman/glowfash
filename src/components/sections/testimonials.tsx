"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import { DELAY_50, ScrollReveal, getDelayClass } from "@/components/ui/scroll-reveal";
import { Section, SectionHead, SectionContent } from "@/components/layout/section";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselDots,
} from "@/components/ui/carousel";
import { StarFill } from "@/components/icons";
import patternBgA from "@/images/decoration/pattern-bg-a.png";

import { TESTIMONIALS } from "@/data/testimonials";

interface TestimonialsProps {
  gap?: "default" | "top" | "bottom" | "none";
  className?: string;
}

export default function Testimonials({ gap = "default", className }: TestimonialsProps) {
  return (
    <Section gap={gap} className={cn("relative", className ?? "bg-primary-lighter")}>
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-28">
        <Image src={patternBgA} width={2068} height={928} alt="Pattern Background" className="absolute inset-0 object-cover object-center size-full" />
      </div>
      <SectionHead>
        <div className="container">
          <div className="row text-center">
            <div className="column-12">
              <ScrollReveal mode="fade" direction="bottom" delay={100}>
                <div className="font-cursive text-primary text-2xl md:text-3xl lg:text-4xl mb-3 font-normal capitalize">
                  Client Stories
                </div>
              </ScrollReveal>
              <ScrollReveal mode="fade" direction="bottom" delay={200}>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-darker uppercase">
                  WORN & LOVED
                </h2>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </SectionHead>
      <SectionContent>
        <div className="container">
          <Carousel opts={{ loop: true, align: "start", scrollMode: "page", }} autoplay={{ delay: 5000, stopOnInteraction: true }}>
            <CarouselContent className="-ml-8" viewportClassName="py-4 px-4 -mx-4">
              {TESTIMONIALS.map((test, index) => (
                <CarouselItem key={index} className="pl-8 basis-full md:basis-1/2 lg:basis-1/3">
                  <ScrollReveal mode="fade" direction="bottom" className={cn("flex flex-col justify-between bg-white p-8 shadow-[0_0_16px_0] shadow-black/5 transition-shadow duration-300 h-full text-start", getDelayClass(index, DELAY_50, [3, 5]))}>
                    <div className="flex flex-col gap-5 mb-5">
                      <div className="flex items-center gap-1.5">
                        {[...Array(test.stars)].map((_, i) => (
                          <StarFill key={i} className="size-4.5 fill-warning" />
                        ))}
                      </div>
                      <p className="text-body text-sm md:text-base leading-relaxed">
                        {test.quote}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="relative size-10.5 rounded-full overflow-hidden shrink-0">
                        <Image src={test.avatar} alt={test.name} className="object-cover h-full w-full" />
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-base font-semibold text-darker">
                          {test.name}
                        </span>
                        <span className="text-xs text-body font-normal">
                          {test.role}
                        </span>
                      </div>
                    </div>
                  </ScrollReveal>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselDots className="mt-5" variant="primary" />
          </Carousel>
        </div>
      </SectionContent>
    </Section>
  );
}
