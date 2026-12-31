import React from "react";
import Hero2 from "@/components/sections/hero-two";
import Categories from "@/components/sections/categories";
import FeaturedProducts from "@/components/sections/featured-products";
import CTA from "@/components/sections/cta";
import Blog from "@/components/sections/blog";
import ServicesValue from "@/components/sections/services-value";
import WhyUs from "@/components/sections/why-us";

export default function Home() {
  return (
    <React.Fragment>
      <Hero2 />
      <main className="relative grow flex flex-col overflow-x-hidden">
        <Categories promo={true} />
        <FeaturedProducts />
        <WhyUs />
        <CTA />
        <Blog gap="top" />
        <ServicesValue />
      </main>
    </React.Fragment>
  );
}
