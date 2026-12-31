import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHeader from "@/components/sections/page-header";
import BlogDetailsView from "./blog-details-view";
import { BLOG_POSTS, getBlogPost } from "@/data/blog";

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
    return { title: "Blog" };
  }

  return {
    title: post.seoTitle,
    description: post.seoDescription,
    openGraph: {
      title: post.seoTitle,
      description: post.seoDescription,
      images: [{ url: post.coverImageUrl, alt: post.title }],
    },
  };
}

export default async function BlogDetailsPage({ params }: PageProps) {
  const resolvedParams = await params;
  const post = getBlogPost(resolvedParams.id);

  if (!post) {
    notFound();
  }

  return (
    <React.Fragment>
      <PageHeader slim />
      <main className="relative grow flex flex-col overflow-x-hidden">
        <BlogDetailsView slug={post.slug} />
      </main>
    </React.Fragment>
  );
}
