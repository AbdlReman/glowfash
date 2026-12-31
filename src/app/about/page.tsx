import React from "react";
import PageHeader from "@/components/sections/page-header";
import About from "@/components/sections/about";
import CTA from "@/components/sections/cta";
import Company from "@/components/sections/company";
import Testimonials from "@/components/sections/testimonials";

export default function AboutPage() {
  return (
    <React.Fragment>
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
