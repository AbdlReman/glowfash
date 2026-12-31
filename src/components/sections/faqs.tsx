"use client";

import { cn } from "@/lib/utils";
import { ScrollReveal, getDelayClass } from "@/components/ui/scroll-reveal";
import { Section, SectionContent } from "@/components/layout/section";
import { FAQ_CATEGORIES } from "@/data/faq";

type FaqsProps = {
  gap?: "default" | "top" | "bottom" | "none";
  className?: string;
};

export default function Faqs({ gap = "default", className }: FaqsProps) {
  return (
    <Section gap={gap} className={cn("bg-white", className)}>
      <SectionContent>
        <div className="container">
          <div className="row gy-10 lg:gy-16 xl:gy-22">
            {FAQ_CATEGORIES.map((category, catIdx) => (
              <div key={category.id} className="column-12 md:column-6 text-start">
                <ScrollReveal mode="fade" direction="bottom" className={cn("flex flex-col gap-6 lg:gap-10", getDelayClass(catIdx))}  >
                  <div className="">
                    <h2 className="font-serif text-2xl lg:text-3xl leading-none font-bold text-darker uppercase mb-3">
                      {category.title}
                    </h2>
                    <p className="text-sm md:text-lg text-darker leading-relaxed">
                      {category.description}
                    </p>
                  </div>
                  <div className="flex flex-col gap-4">
                    {category.items.map((item, itemIdx) => (
                      <div key={itemIdx} className="bg-white border border-lighter p-6 flex flex-col gap-4 rounded-xl">
                        <div className="font-sans-serif text-base lg:text-xl font-medium text-darker">
                          {item.question}
                        </div>
                        <p className="text-sm md:text-base text-body leading-relaxed">
                          {item.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </ScrollReveal>
              </div>
            ))}
          </div>
        </div>
      </SectionContent>
    </Section>
  );
}
