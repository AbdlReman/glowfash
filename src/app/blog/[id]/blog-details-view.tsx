"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { Button } from "@/components/ui/button";
import { Twitter, Linkedin, Reddit, FacebookF, Instagram, ChevronLeft } from "@/components/icons";
import { getBlogPost } from "@/data/blog";
import { Section, SectionContent, SectionHead } from "@/components/layout/section";
import avatarA from "@/images/avatar-a.jpg";

interface BlogDetailsViewProps {
  slug: string;
}

const SHARE_LINKS = [
  { label: "X (Twitter)", href: "#", Icon: Twitter },
  { label: "LinkedIn", href: "#", Icon: Linkedin },
  { label: "Reddit", href: "#", Icon: Reddit },
  { label: "Facebook", href: "#", Icon: FacebookF },
  { label: "Instagram", href: "#", Icon: Instagram },
] as const;

function decodeHtml(value: string) {
  return value
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&times;/g, "×")
    .replace(/&nbsp;/g, " ")
    .trim();
}

function extractToc(html: string) {
  return [...html.matchAll(/<h2\s+id="([^"]+)"[^>]*>([\s\S]*?)<\/h2>/gi)].map(
    (match) => ({
      id: match[1],
      label: decodeHtml(match[2]),
    })
  );
}

export default function BlogDetailsView({ slug }: BlogDetailsViewProps) {
  const post = getBlogPost(slug);
  const tocItems = useMemo(
    () => (post ? extractToc(post.contentHtml) : []),
    [post]
  );
  const [activeSection, setActiveSection] = useState<string>(tocItems[0]?.id ?? "");

  useEffect(() => {
    if (!tocItems.length) return;

    const sections = tocItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean) as HTMLElement[];

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top
          );

        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: [0, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [tocItems]);

  if (!post) {
    return null;
  }

  return (
    <Section>
      <SectionHead>
        <div className="container">
          <div className="row justify-center">
            <div className="2xl:column-8">
              <ScrollReveal mode="fade" direction="bottom" delay={100}>
                <div className="flex justify-center">
                  <Link href="/blog" className="text-sm font-normal text-darker hover:text-primary transition-colors inline-flex items-center gap-1 mb-6 lg:mb-8 tracking-tighter">
                    <ChevronLeft className="size-5 fill-current" />
                    <span>All Blogs</span>
                  </Link>
                </div>
              </ScrollReveal>

              <ScrollReveal mode="fade" direction="bottom" delay={150} className="text-center max-w-4xl mx-auto" >
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-darker uppercase tracking-[0.04em] leading-tight mb-3">
                  {post.title}
                </h1>
                <p className="text-base sm:text-lg text-body mb-4 lg:mb-7.5 leading-relaxed">
                  {post.excerpt}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
                  <div className="flex items-center gap-4.5">
                    <div className="relative size-10 rounded-full overflow-hidden shrink-0">
                      <Image src={avatarA} alt={post.author.name} className="object-cover h-full w-full"/>
                    </div>
                    <span className="font-normal text-base text-body">
                      {post.author.name}
                    </span>
                  </div>
                  <span className="text-darker/20 hidden sm:inline" aria-hidden>
                    |
                  </span>
                  <span className="tracking-wide">{post.date}</span>
                  <span className="text-darker/20 hidden sm:inline" aria-hidden>
                    |
                  </span>
                  <span className="font-semibold text-primary uppercase tracking-[0.12em]">
                    {post.category}
                  </span>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </SectionHead>
      <SectionContent>
        <div className="container">

          <div className="row gy-10 items-start justify-center">
            <div className="column-12 lg:column-8 2xl:column-7 text-start">
              <ScrollReveal mode="fade" direction="bottom" delay={200} className="2xl:pe-12.5">
                <div className="relative w-full aspect-[16/9] overflow-hidden mb-10 bg-primary-lighter">
                  <Image src={post.image} priority fill alt={post.title} className="object-cover object-center"/>
                </div>

                <article
                  className="blog-article"
                  dangerouslySetInnerHTML={{ __html: post.contentHtml }}
                />

                <div className="flex flex-wrap items-center gap-2.5 mt-10">
                  <h5 className="text-base lg:text-lg font-bold text-darker tracking-[0.16em] uppercase w-full">
                    Tags
                  </h5>
                  {post.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1.5 bg-white border border-lighter text-xs font-medium text-dark/70 hover:border-primary hover:text-primary transition-colors cursor-pointer rounded-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </ScrollReveal>
            </div>

            <aside className="column-12 lg:column-4 2xl:column-3">
              <div className="lg:sticky lg:top-36 flex flex-col gap-8">
                <ScrollReveal mode="fade" direction="bottom" delay={300} className="flex flex-col gap-3">
                  <h4 className="text-lg lg:text-xl font-bold text-darker uppercase tracking-[-0.02em]">
                    Share This Article
                  </h4>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-3">
                    {SHARE_LINKS.map(({ label, href, Icon }) => (
                      <a key={label} href={href} className="inline-flex items-center gap-2 text-xs font-medium text-dark/70 hover:text-primary transition-colors">
                        <Icon className="size-3.5 fill-current shrink-0" />
                        <span>{label}</span>
                      </a>
                    ))}
                  </div>
                </ScrollReveal>

                {tocItems.length > 0 && (
                  <ScrollReveal mode="fade" direction="bottom" delay={400} className="flex flex-col gap-4" >
                    <h4 className="text-lg lg:text-xl font-bold text-darker uppercase tracking-[-0.02em]">
                      On This Page
                    </h4>
                    <nav className="flex flex-col" aria-label="On this page">
                      {tocItems.map((item) => {
                        const isActive = activeSection === item.id;
                        return (
                          <a key={item.id} href={`#${item.id}`} className={cn( "text-base leading-snug py-2 pl-3 border-l-2 transition-colors", isActive ? "border-primary text-primary font-semibold" : "border-lighter text-body hover:text-primary" )}>
                            {item.label}
                          </a>
                        );
                      })}
                    </nav>
                  </ScrollReveal>
                )}

                <ScrollReveal mode="fade" direction="bottom" delay={500}>
                  <div className="bg-primary px-5 py-6">
                    <h4 className="text-base md:text-lg font-bold text-darker uppercase tracking-[-0.02em] mb-3">
                      Shop the Collection
                    </h4>
                    <p className="text-sm text-darker leading-relaxed mb-6">
                      Discover Glowfash jewelry selected for everyday luxury and meaningful gifting.
                    </p>
                    <Button variant="light" full size="xl" nativeButton={false} render={<Link href="/shop" />} >
                      Shop Now
                    </Button>
                  </div>
                </ScrollReveal>
              </div>
            </aside>
          </div>
        </div>
      </SectionContent>
    </Section>
  );
}
