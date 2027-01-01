import React from "react";
import Hero2 from "@/components/sections/hero-two";
import Categories from "@/components/sections/categories";
import FeaturedProducts from "@/components/sections/featured-products";
import CTA from "@/components/sections/cta";
import Blog from "@/components/sections/blog";
import ServicesValue from "@/components/sections/services-value";
import WhyUs from "@/components/sections/why-us";
import { createPageMetadata } from "@/lib/seo";
import { SITE_DESCRIPTION, SITE_TITLE } from "@/lib/site";
import { getPublicProducts } from "@/lib/catalog";
import { sortStorefrontProducts } from "@/data/shop";

export const metadata = createPageMetadata({
  absoluteTitle: SITE_TITLE,
  description: SITE_DESCRIPTION,
  path: "/",
});

export default async function Home() {
  const products = await getPublicProducts();
  const featured = sortStorefrontProducts(products.filter((product) => product.slug)).slice(0, 4);

  return (
    <React.Fragment>
      <Hero2 />
      <main className="relative grow flex flex-col overflow-x-hidden">
        <Categories promo={true} />
        <FeaturedProducts products={featured} />
        <WhyUs />
        <CTA />
        <Blog gap="top" />
        <ServicesValue />
      </main>
    </React.Fragment>
  );
}
