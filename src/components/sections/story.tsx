"use client";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { Section, SectionContent } from "@/components/layout/section";
import VideoPopup from "@/components/ui/video-popup";
import { PlayFill } from "@/components/icons";
import { STORY_FEATURES } from "@/data/story";
import patternBgA from "@/images/decoration/pattern-bg-a.png";
import storyCover from "@/images/story-cover.jpg"

type StoryProps = {
  gap?: "default" | "top" | "bottom" | "none";
  className?: string;
};

export default function Story({ gap = "default", className }: StoryProps) {
  return (
    <Section gap={gap} className={cn("bg-darkest", className)}>
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-50">
        <Image src={patternBgA} width={2068} height={928} alt="Pattern Background" className="absolute inset-0 object-cover object-center size-full" />
      </div>
      <SectionContent>
        <div className="container">
          <div className="row g-10 lg:g-12">
            <div className="column-12 lg:column-6 ">
              <ScrollReveal delay={100} className="relative w-full xl:me-12 group overflow-hidden h-full">
                <Image src={storyCover} alt="Heritage Model Showcase" className="object-cover object-center w-full h-full max-lg:max-h-130 group-hover:scale-105 transition-transform duration-300 ease-in-out" />
                <VideoPopup childClassName="inline-flex align-middle absolute inset-0 flex items-center justify-center" video="https://www.youtube.com/embed/3fKqCTe_hVI">
                  <span className="inline-flex items-center justify-center relative rounded-full cursor-pointer overflow-hidden border-2 border-white/70 group-hover:bg-white size-17.5 transition-colors">
                    <PlayFill className="size-10 fill-white group-hover:fill-primary transition-colors" />
                  </span>
                </VideoPopup>
              </ScrollReveal>
            </div>
            <div className="column-12 lg:column-6 self-center">
              <div className="text-block  flex flex-col items-start">
                <ScrollReveal mode="fade" direction="bottom" delay={100}>
                  <div className="font-cursive text-primary text-2xl md:text-3xl lg:text-4xl mb-3 md:mb-5 font-normal capitalize">Our Story</div>
                </ScrollReveal>
                <ScrollReveal mode="fade" direction="bottom" delay={150}>
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white uppercase mb-3 md:mb-5">HERITAGE OF UNCOMPROMISED QUALITY</h2>
                </ScrollReveal>
                <ScrollReveal mode="fade" direction="bottom" delay={200}>
                  <p className="text-white/80 text-sm md:text-base leading-relaxed  mb-3 md:mb-5">Every AURA piece begins as a sketch and ends in the hands of a master goldsmith with decades of training. We source our gold and diamonds through fully traceable, ethical channels, and back every creation with a promise of lifetime care — because a piece built to be passed down deserves nothing less.</p>
                </ScrollReveal>
                <ScrollReveal mode="fade" direction="bottom" delay={250}>
                  <div className="flex flex-col gap-7.5 pt-4">
                    {STORY_FEATURES.map((feat, index) => {
                      const Icon = feat.icon;
                      return (
                        <div key={index} className="flex items-center gap-4.5">
                          <div className="bg-primary/10 text-primary size-14 rounded-full flex items-center justify-center">
                            <Icon className="size-6 fill-primary" />
                          </div>
                          <div>
                            <h5 className="text-lg lg:text-xl font-semibold text-white mb-1.5">{feat.title}</h5>
                            <div className="text-base font-normal text-white/70">{feat.description}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </div>
      </SectionContent>
    </Section>
  );
}
