"use client";

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselDots,
} from "@/components/ui/carousel";
import { HERO_SLIDES } from "@/data/hero";

type Hero2Props = {
  className?: string;
  wrapperClassName?: string;
};

export default function Hero2({ className, wrapperClassName }: Hero2Props) {
  return (
    <header className={cn("relative overflow-hidden flex flex-col", className)}>
      <Carousel className="w-full relative" effect="fade" autoplay={false} opts={{ loop: true, align: "start", }}>
        <CarouselContent className="ml-0 h-full">
          {HERO_SLIDES.map((slide, index) => (
            <CarouselItem key={slide.id} className="pl-0">
              <div className="relative flex items-center pt-(--menubar-height) h-full">
                <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none bg-darker">
                  <Image src={slide.bgImage} priority={true} width={1920} height={992} alt="Background" className="absolute inset-0 object-cover object-top w-full h-full transition-all duration-1000 ease-out transform scale-130 md:scale-120 group-data-[direction=next]/slide:translate-x-8 group-data-[direction=prev]/slide:-translate-x-8 group-data-active/slide:translate-x-0 group-data-active/slide:scale-125 md:group-data-active/slide:scale-115 opacity-80 group-data-active/slide:opacity-100"/>
                  <div className="absolute inset-0 bg-black/40"></div>
                </div>
                <div className={cn( "relative z-10 w-full pt-16 pb-20 sm:pt-28 sm:pb-32 md:pt-36 md:pb-48 lg:pt-45 lg:pb-62.5", wrapperClassName )}>
                  <div className="container">
                    <div className={cn( "row", slide.align === "center" && "text-center justify-center" )}>
                      <div className={cn( slide.align === "center" ? "xl:column-11 lg:column-10" : slide.id === 3 ? "lg:column-8 md:column-9 sm:column-9" : "2xl:column-12" )}>
                        <p className="font-cursive text-primary-lighter text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-[1.17] mb-3 font-normal transition-all duration-700 ease-out transform translate-y-6 opacity-0 group-data-active/slide:translate-y-0 group-data-active/slide:opacity-100 group-data-active/slide:delay-100">
                          {slide.subtitle}
                        </p>
                        {index === 0 ? (
                          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-[6.25rem] leading-[1.12] font-bold text-white tracking-wide uppercase mb-4 transition-all duration-700 ease-out transform translate-y-8 opacity-0 group-data-active/slide:translate-y-0 group-data-active/slide:opacity-100 group-data-active/slide:delay-200">
                            {slide.title}
                          </h1>
                        ) : (
                          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-[6.25rem] leading-[1.12] font-bold text-white tracking-wide uppercase mb-4 transition-all duration-700 ease-out transform translate-y-8 opacity-0 group-data-active/slide:translate-y-0 group-data-active/slide:opacity-100 group-data-active/slide:delay-200">
                            {slide.title}
                          </h2>
                        )}
                        <p className="text-white text-base sm:text-lg md:text-xl leading-relaxed mb-6 sm:mb-8 lg:mb-12.5 transition-all duration-700 ease-out transform translate-y-8 opacity-0 group-data-active/slide:translate-y-0 group-data-active/slide:opacity-100 group-data-active/slide:delay-300">
                          {slide.description}
                        </p>
                        <div className={cn( "flex flex-wrap items-center transition-all duration-700 ease-out transform translate-y-8 opacity-0 group-data-active/slide:translate-y-0 group-data-active/slide:opacity-100 group-data-active/slide:delay-400", slide.align === "center" && "justify-center" )}>
                          <Button variant="default" size="xl" nativeButton={false} render={<Link href={slide.buttonHref}/>}
                          >
                            {slide.buttonText}
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        <CarouselDots className="absolute inset-x-0 bottom-8 sm:bottom-12 md:bottom-16 lg:bottom-22 xl:bottom-24 2xl:bottom-30 z-30" />
      </Carousel>
    </header>
  );
}
