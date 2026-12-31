import React from "react";
import PageHeader from "@/components/sections/page-header";
import BlogGrid from "@/components/sections/blog-grid";
import JsonLd from "@/components/seo/json-ld";
import { breadcrumbJsonLd, createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Jewelry Blog",
  description:
    "Read Glowfash jewelry guides on styling, care, gifts, and trends for rings, earrings, necklaces, and bracelets.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <React.Fragment>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }])} />
      <PageHeader heading="Our Blog" breadcrumb={[ { label: "Home", href: "/" }, { label: "Blog" }, ]}/>
      <main className="relative grow flex flex-col overflow-x-hidden">
        <BlogGrid />
      </main>
    </React.Fragment>
  );
}
