import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHeader from "@/components/sections/page-header";
import BlogDetailsView from "./blog-details-view";
import JsonLd from "@/components/seo/json-ld";
import { BLOG_POSTS, getBlogPost } from "@/data/blog";
import { breadcrumbJsonLd, createPageMetadata } from "@/lib/seo";
import { SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/site";

export async function generateStaticParams() {
  return BLOG_POSTS.flatMap((post) => [
    { id: post.slug },
    { id: String(post.id) },
  ]);
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const post = getBlogPost(id);

  if (!post) {
    return { title: "Blog", robots: { index: false, follow: false } };
  }

  return createPageMetadata({
    absoluteTitle: `${post.seoTitle} | ${SITE_NAME}`,
    description: post.seoDescription,
    path: `/blog/${post.slug}`,
    image: post.coverImageUrl,
    imageAlt: post.title,
    type: "article",
  });
}

export default async function BlogDetailsPage({ params }: PageProps) {
  const resolvedParams = await params;
  const post = getBlogPost(resolvedParams.id);

  if (!post) {
    notFound();
  }

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.seoDescription,
    image: [absoluteUrl(post.coverImageUrl)],
    datePublished: post.isoDate,
    dateModified: post.isoDate,
    author: {
      "@type": "Organization",
      name: post.author.name,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/logo.png"),
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/blog/${post.slug}`,
    },
    keywords: post.tags.join(", "),
  };

  return (
    <React.Fragment>
      <JsonLd data={articleJsonLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ])}
      />
      <PageHeader slim />
      <main className="relative grow flex flex-col overflow-x-hidden">
        <BlogDetailsView slug={post.slug} />
      </main>
    </React.Fragment>
  );
}
