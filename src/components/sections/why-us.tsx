"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { Section, SectionContent } from "@/components/layout/section";
import cover from "@/images/why-cover.jpg"
import thumb from "@/images/why-thumb.jpg"
import whyA from "@/images/why-a.jpg"
import whyB from "@/images/why-b.jpg"

import { artOfGold, radianceInGold } from "@/data/why-us";

function FeatureList({ items }: { items: typeof artOfGold }) {
  return (
    <ul className="flex flex-col gap-6">
      {items.map((item) => (
        <li key={item.title} className="flex items-start gap-3">
          <span className="size-2 bg-primary rounded-full shrink-0 mt-2" />
          <div>
            <h3 className="text-base xl:text-xl font-bold text-darker uppercase mb-1.5">
              {item.title}
            </h3>
            <p className="text-body text-sm xl:text-base leading-relaxed">{item.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

type WhyUsProps = {
  gap?: "default" | "top" | "bottom" | "none";
  className?: string;
};

export default function WhyUs({ gap = "default", className }: WhyUsProps) {
  return (
    <Section id="why-us" gap={gap} className={className}>
      <SectionContent>
        <div className="container">
          <div className="row max-lg:gy-12 items-center">
            <div className="column-12">
              <ScrollReveal mode="fade" direction="bottom" delay={100}>
                <Image src={cover} alt="" className="w-full h-auto" />
              </ScrollReveal>
            </div>
            <div className="column-4 offset-1 sm:column-3">
              <ScrollReveal mode="fade" direction="bottom" delay={150} className="mt-[-50%] relative z-10">
                <Image src={thumb} alt="" className="w-full h-auto" />
              </ScrollReveal>
            </div>
            <div className="column-12 lg:column-7 sm:column-8 min-[440px]:column-7">
              <ScrollReveal mode="fade" direction="bottom" delay={200} className="pb-0! pt-6 px-6 xl:p-8">
                <p className="text-sm sm:text-base xl:text-lg font-medium text-pretty">Our signature fine gold collection is thoughtfully curated to highlight your natural allure without overwhelming your personal aesthetic.</p>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </SectionContent>
      <SectionContent gap="large">
        <div className="container">
          <div className="row max-lg:gy-12 items-center justify-between lg:flex-row-reverse">
            <div className="column-12 md:column-9 lg:column-6 xl:column-5">
              <ScrollReveal mode="fade" direction="bottom" delay={250}>
                <div className="ps-5.5 relative">
                  <div className="absolute inset-s-0 inset-e-6 top-15 bottom-5 border border-lighter"></div>
                  <Image src={whyA} alt="" className="w-full h-auto relative" />
                </div>
              </ScrollReveal>
            </div>
            <div className="lg:column-6">
              <div className="text-block lg:pe-6">
                <ScrollReveal mode="fade" direction="bottom" delay={100}>
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-darker uppercase mb-4 leading-tight">
                    The Art of Fine Gold
                  </h2>
                </ScrollReveal>
                <ScrollReveal mode="fade" direction="bottom" delay={150}>
                  <p className="text-body text-base xl:text-lg font-normal leading-relaxed mb-6 lg:mb-8">
                    Every piece in our collection is more than just jewelry—it&apos;s a masterpiece sculpted with patience, passion, and precision. From raw 18K &amp; 22K pure gold to hand-polished perfection.
                  </p>
                </ScrollReveal>
                <ScrollReveal mode="fade" direction="bottom" delay={200}>
                  <FeatureList items={artOfGold} />
                </ScrollReveal>
              </div>
            </div>
          </div>
        </div>
      </SectionContent>
      <SectionContent gap="large">
        <div className="container">
          <div className="row max-lg:gy-12 items-center justify-between">
            <div className="column-12 md:column-9 lg:column-6 xl:column-5">
              <ScrollReveal mode="fade" direction="bottom" delay={250}>
                <div className="pe-5.5 relative">
                  <div className="absolute inset-s-5 inset-e-0 top-15 bottom-5 border border-lighter"></div>
                  <Image src={whyB} alt="" className="w-full h-auto relative" />
                </div>
              </ScrollReveal>
            </div>
            <div className="lg:column-6">
              <div className="text-block lg:pe-6">
                <ScrollReveal mode="fade" direction="bottom" delay={100}>
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-darker uppercase mb-4 leading-tight">
                    Radiance in Gold
                  </h2>
                </ScrollReveal>
                <ScrollReveal mode="fade" direction="bottom" delay={150}>
                  <p className="text-body text-base xl:text-lg font-normal leading-relaxed mb-6 lg:mb-8">
                    Pure gold carries an undeniable glow—one that captures light, attention, and emotion. Our Radiance in Gold collection celebrates the timeless allure of 18K and 22K hallmarked gold, transformed into breathtaking silhouettes that amplify your inner elegance. Wear it not just as jewelry, but as your signature statement.
                  </p>
                </ScrollReveal>
                <ScrollReveal mode="fade" direction="bottom" delay={200}>
                  <FeatureList items={radianceInGold} />
                </ScrollReveal>
              </div>
            </div>
          </div>
        </div>
      </SectionContent>
    </Section>
  );
}
