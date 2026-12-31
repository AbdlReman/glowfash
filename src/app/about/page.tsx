import React from "react";
import PageHeader from "@/components/sections/page-header";
import About from "@/components/sections/about";
import CTA from "@/components/sections/cta";
import Company from "@/components/sections/company";
import Testimonials from "@/components/sections/testimonials";
import JsonLd from "@/components/seo/json-ld";
import { breadcrumbJsonLd, createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "About Us",
  description:
    "Learn about Glowfash, a jewelry store focused on elegant gold, pearl, and diamond pieces with a premium shopping experience.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <React.Fragment>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About Us", path: "/about" }])} />
      <PageHeader heading="About Us" breadcrumb={[ { label: "Home", href: "/" }, { label: "About Us" }, ]}/>
      <main className="relative grow flex flex-col overflow-x-hidden">
        <About gap="top" />
        <Company />
        <CTA />
        <Testimonials className="bg-white" />
      </main>
    </React.Fragment>
  );
}
