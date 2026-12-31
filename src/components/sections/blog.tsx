"use client";

import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { ScrollReveal, getDelayClass } from "@/components/ui/scroll-reveal";
import { Section, SectionHead, SectionContent } from "@/components/layout/section";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselDots,
} from "@/components/ui/carousel";
import { BLOG_POSTS } from "@/data/blog";

type BlogProps = {
  gap?: "default" | "top" | "bottom" | "none";
  className?: string;
};

export default function Blog({ gap = "default", className }: BlogProps) {
  const homePosts = BLOG_POSTS.slice(0, 3);

  return (
    <Section gap={gap} className={className}>
      <SectionHead>
        <div className="container">
          <div className="row text-center">
            <div className="column-12">
              <ScrollReveal mode="fade" direction="bottom" delay={100}>
                <div className="font-cursive text-primary text-2xl md:text-3xl lg:text-4xl mb-3 font-normal capitalize">
                  Our Blog
                </div>
              </ScrollReveal>
              <ScrollReveal mode="fade" direction="bottom" delay={200}>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-darker uppercase">
                  CHECK OUT OUR FASHION STORIES
                </h2>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </SectionHead>
      <SectionContent>
        <div className="container">
          <Carousel className="w-full relative" autoplay={true} opts={{ align: "start", scrollMode: "page", breakpoints: { "(min-width: 1200px)": { active: false, }, }, }}>
            <CarouselContent className="-ml-7.5">
              {homePosts.map((post, index) => (
                <CarouselItem key={post.slug} className="pl-7.5 basis-1/1 md:basis-1/2 xl:basis-1/3 group">
                  <ScrollReveal mode="fade" direction="bottom" className={cn("flex flex-col cursor-pointer", getDelayClass(index))}>
                    <Link href={`/blog/${post.slug}`} className="flex flex-col h-full">
                      <div className="relative w-full aspect-[4/3] overflow-hidden mb-8">
                        <Image src={post.image} fill alt={post.title} className="object-cover object-center group-hover:scale-105 transition-transform duration-500" />
                      </div>
                      <span className="text-sm lg:text-base font-normal text-dark/50 mb-1.5"> {post.date} </span>
                      <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-darker group-hover:text-primary transition-colors line-clamp-2 leading-snug mb-4"> {post.title} </h3>
                      <p className="text-sm lg:text-base text-body leading-normal line-clamp-2"> {post.excerpt} </p>
                    </Link>
                  </ScrollReveal>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselDots variant="primary" className="pt-10 pb-1.5 xl:hidden" />
          </Carousel>
        </div>
      </SectionContent>
    </Section>
  );
}
