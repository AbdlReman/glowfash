import React from "react";
import PageHeader from "@/components/sections/page-header";
import BlogGrid from "@/components/sections/blog-grid";

export default function BlogPage() {
  return (
    <React.Fragment>
      <PageHeader heading="Our Blog" breadcrumb={[ { label: "Home", href: "/" }, { label: "Blog" }, ]}/>
      <main className="relative grow flex flex-col overflow-x-hidden">
        <BlogGrid />
      </main>
    </React.Fragment>
  );
}
