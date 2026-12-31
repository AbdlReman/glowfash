"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ScrollReveal, getDelayClass } from "@/components/ui/scroll-reveal";
import { Pagination, paginate } from "@/components/ui/pagination";
import { Section, SectionHead, SectionContent } from "@/components/layout/section";
import { BLOG_POSTS } from "@/data/blog";

const ITEMS_PER_PAGE = 6;

type BlogGridProps = {
  gap?: "default" | "top" | "bottom" | "none";
  className?: string;
};

export default function BlogGrid({ gap = "default", className }: BlogGridProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const gridRef = useRef<HTMLDivElement>(null);

  const { items: paginatedPosts, totalPages, page: safePage } = useMemo(
    () => paginate(BLOG_POSTS, currentPage, ITEMS_PER_PAGE),
    [currentPage]
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <Section gap={gap} className={cn("bg-white", className)}>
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
        <div className="container" ref={gridRef}>
          <div className="row g-8">
            {paginatedPosts.map((post, index) => (
              <div key={post.slug} className="column-12 sm:column-6 lg:column-4">
                <ScrollReveal mode="fade" direction="bottom" className={cn("group flex flex-col bg-white overflow-hidden text-start h-full cursor-pointer", getDelayClass(index))}>
                  <Link href={`/blog/${post.slug}`} className="flex flex-col h-full">
                    <div className="relative w-full aspect-[4/3] overflow-hidden bg-primary-lighter mb-4 shadow-sm group-hover:shadow-md transition-all duration-300">
                      <Image src={post.image} fill alt={post.title} className="object-cover object-center group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <span className="text-[11px] font-bold text-dark/50 uppercase tracking-widest mb-1.5">
                      {post.date}
                    </span>
                    <h3 className="font-serif text-base sm:text-lg font-semibold text-darker group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-dark/70 leading-relaxed line-clamp-2 mt-2">
                      {post.excerpt}
                    </p>
                  </Link>
                </ScrollReveal>
              </div>
            ))}
          </div>
          <Pagination page={safePage} totalPages={totalPages} className="mt-8 lg:mt-12" onPageChange={handlePageChange} />
        </div>
      </SectionContent>
    </Section>
  );
}
