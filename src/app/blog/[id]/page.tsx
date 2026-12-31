import React from "react";
import PageHeader from "@/components/sections/page-header";
import BlogDetailsView from "./blog-details-view";
import { BLOG_POSTS } from "@/data/blog";

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    id: post.id.toString(),
  }));
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function BlogDetailsPage({ params }: PageProps) {
  const resolvedParams = await params;
  const postId = parseInt(resolvedParams.id, 10) || 2;

  return (
    <React.Fragment>
      <PageHeader slim />
      <main className="relative grow flex flex-col overflow-x-hidden">
        <BlogDetailsView postId={postId} />
      </main>
    </React.Fragment>
  );
}
