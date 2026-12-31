"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { Button } from "@/components/ui/button";
import { Twitter, Linkedin, Reddit, FacebookF, Instagram, ChevronLeft } from "@/components/icons";
import { BLOG_POSTS, BlogPost } from "@/data/blog";
import { Section, SectionContent, SectionHead } from "@/components/layout/section";
import avatarA from "@/images/avatar-a.jpg";

interface BlogDetailsViewProps {
  postId: number;
}

const TOC_ITEMS = [
  { id: "introduction", label: "Introduction" },
  {
    id: "golden-ratio",
    label: "The Golden Ratio: Modern Elegance in Fine Gold",
  },
  {
    id: "day-to-night",
    label: "Day-to-Night Transitions: Subtle Radiance",
  },
  {
    id: "statement-pieces",
    label: "Statement Pieces: Choosing Your Focal Point",
  },
  {
    id: "personal-expression",
    label: "The Art of Personal Expression",
  },
] as const;

const SHARE_LINKS = [
  { label: "X (Twitter)", href: "#", Icon: Twitter },
  { label: "LinkedIn", href: "#", Icon: Linkedin },
  { label: "Reddit", href: "#", Icon: Reddit },
  { label: "Facebook", href: "#", Icon: FacebookF },
  { label: "Instagram", href: "#", Icon: Instagram },
] as const;

export default function BlogDetailsView({ postId }: BlogDetailsViewProps) {
  const post: BlogPost =
    BLOG_POSTS.find((p) => p.id === postId) || BLOG_POSTS[1];
  const [activeSection, setActiveSection] = useState<string>(TOC_ITEMS[0].id);

  useEffect(() => {
    const sections = TOC_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter(Boolean) as HTMLElement[];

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
  }, []);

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
                  In the realm of haute couture and fine craftsmanship, jewelry is
                  never merely an accessory—it is the final, exquisite stroke that
                  brings an outfit to life.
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
                <div className="relative w-full max-h-95 overflow-hidden mb-10 bg-primary-lighter">
                  <Image src={post.image} priority alt={post.title} className="object-cover object-center h-full w-full"/>
                </div>

                <article className="flex flex-col gap-10 text-sm text-body leading-[1.85]">
                  <section id="introduction" className="scroll-mt-32 flex flex-col gap-4">
                    <h2 className="text-xl sm:text-2xl font-semibold text-darker tracking-wide">
                      Introduction
                    </h2>
                    <p>
                      In the realm of haute couture and fine craftsmanship,
                      jewelry is never merely an accessory—it is the final,
                      exquisite stroke that brings an outfit to life. The right
                      piece possesses the extraordinary power to elevate a simple
                      silhouette into an iconic statement of elegance.
                    </p>
                    <p>
                      Whether you are preparing for a black-tie gala or an
                      intimate candlelit dinner, or simply looking to infuse
                      subtle brilliance into your everyday wardrobe, mastering the
                      art of fine adornment is the key to timeless sophistication.
                    </p>
                  </section>

                  <section id="golden-ratio" className="scroll-mt-32 flex flex-col gap-4">
                    <h2 className="text-xl sm:text-2xl font-semibold text-darker tracking-wide">
                      The Golden Ratio: Modern Elegance in Fine Gold
                    </h2>
                    <p>
                      Gold has remained the ultimate symbol of warmth, prestige,
                      and power across generations. To create a modern yet classic
                      look, focus on balance:
                    </p>
                    <ol className="list-decimal pl-5 flex flex-col gap-3 my-1">
                      <li>
                        <strong className="text-darker font-semibold">
                          Layering with Purpose:
                        </strong>{" "}
                        Pair lightweight, delicate chains of varying lengths with
                        a single solid gold pendant to create depth without
                        overwhelming your neckline.
                      </li>
                      <li>
                        <strong className="text-darker font-semibold">
                          Warmth Against Monochrome:
                        </strong>{" "}
                        Solid yellow gold setting creates a striking contrast
                        against minimalist black or neutral silk ensembles,
                        instantly elevating the overall luxury feel.
                      </li>
                    </ol>
                  </section>

                  <div className="relative w-full aspect-[16/9] overflow-hidden bg-primary-lighter">
                    <Image src={post.secondaryImage} fill alt="Jewellery Showcase Detail" className="object-cover object-center"/>
                  </div>

                  <section id="day-to-night" className="scroll-mt-32 flex flex-col gap-4">
                    <h2 className="text-xl sm:text-2xl font-semibold text-darker tracking-wide">
                      Day-to-Night Transitions: Subtle Radiance
                    </h2>
                    <p>
                      The most refined collections move effortlessly from morning
                      light to evening glow. Begin with refined studs or a slim
                      bracelet for daytime polish, then introduce a luminous
                      pendant or stacked rings as dusk arrives—each layer
                      amplifying presence without rewriting your silhouette.
                    </p>
                    <p>
                      Choose metals and stones that catch candlelight as readily
                      as daylight. Soft champagne diamonds, brushed gold, and
                      translucent gems keep the transition graceful, so your look
                      feels intentional from brunch through midnight.
                    </p>
                  </section>

                  <section id="statement-pieces" className="scroll-mt-32 flex flex-col gap-4">
                    <h2 className="text-xl sm:text-2xl font-semibold text-darker tracking-wide">
                      Statement Pieces: Choosing Your Focal Point
                    </h2>
                    <p>
                      Every memorable ensemble needs a single commanding note. Let
                      one sculptural earring, a bold cuff, or an architectural
                      collar necklace lead—then keep surrounding pieces quiet so
                      the hero can breathe.
                    </p>
                    <p>
                      Balance proportion with your neckline and frame. A dramatic
                      collar pairs best with clean shoulders; oversized drops
                      shine against pulled-back hair. When the focal piece is
                      chosen with intention, the rest of the look falls into place
                      with quiet confidence.
                    </p>
                  </section>

                  <blockquote className="bg-primary-lighter rounded-md px-6 sm:px-8 py-7 sm:py-8 my-2 flex flex-col gap-5">
                    <p className="text-base text-body leading-relaxed">
                      “We can easily manage if we will only take, each day, the
                      burden appointed to it. But the load will be too heavy for
                      us if we carry yesterday&apos;s burden over again today, and
                      then add the burden of the morrow before we are required to
                      bear it.”
                    </p>
                    <div className="flex items-center gap-3">
                      <span className="block w-10 h-px bg-darker/25" aria-hidden />
                      <cite className="not-italic text-base font-medium text-darker">
                        Sam Surta, Product Manager
                      </cite>
                    </div>
                  </blockquote>

                  <section id="personal-expression" className="scroll-mt-32 flex flex-col gap-4">
                    <h2 className="text-xl sm:text-2xl font-semibold text-darker">
                      The Art of Personal Expression
                    </h2>
                    <p>
                      Above all, fine jewelry is a reflection of your individual
                      story and taste. The most captivating ensemble is one worn
                      with absolute confidence. Choose pieces that resonate with
                      your personal aesthetic—whether that means clean, minimalist
                      gold contours or ornate, vintage-inspired diamond settings.
                    </p>
                  </section>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <h5 className="text-base lg:text-lg font-bold text-darker tracking-[0.16em] uppercase w-full">
                      Tags
                    </h5>
                    {post.tags.map((tag) => (
                      <span key={tag} className="px-3 py-1.5 bg-white border border-lighter text-xs font-medium text-dark/70 hover:border-primary hover:text-primary transition-colors cursor-pointer rounded-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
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

                <ScrollReveal mode="fade" direction="bottom" delay={400} className="flex flex-col gap-4" >
                  <h4 className="text-lg lg:text-xl font-bold text-darker uppercase tracking-[-0.02em]">
                    On This Page
                  </h4>
                  <nav className="flex flex-col" aria-label="On this page">
                    {TOC_ITEMS.map((item) => {
                      const isActive = activeSection === item.id;
                      return (
                        <a key={item.id} href={`#${item.id}`} className={cn( "text-base leading-snug py-2 pl-3 border-l-2 transition-colors", isActive ? "border-primary text-primary font-semibold" : "border-lighter text-body hover:text-primary" )}>
                          {item.label}
                        </a>
                      );
                    })}
                  </nav>
                </ScrollReveal>

                <ScrollReveal mode="fade" direction="bottom" delay={500}>
                  <div className="bg-primary px-5 py-6">
                    <h4 className="text-base md:text-lg font-bold text-darker uppercase tracking-[-0.02em] mb-3">
                      Never Miss a Lead Again
                    </h4>
                    <p className="text-sm text-darker leading-relaxed mb-6">
                      High-converting AI voice agents that talk like humans and book like pros
                    </p>
                    <Button variant="light" full size="xl" nativeButton={false} render={<Link href="/shop" />} >
                      Buy Now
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
