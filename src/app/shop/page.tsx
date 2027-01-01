import React, { Suspense } from "react";
import PageHeader from "@/components/sections/page-header";
import ShopCatalog from "@/components/sections/shop-catalog";
import ServicesValue from "@/components/sections/services-value";
import JsonLd from "@/components/seo/json-ld";
import { breadcrumbJsonLd, createPageMetadata } from "@/lib/seo";
import { getPublicProducts } from "@/lib/catalog";

export const metadata = createPageMetadata({
  title: "Shop Jewelry",
  description:
    "Browse Glowfash jewelry: rings, earrings, necklaces, bracelets, anklets, watches, hair accessories, and gift sets in gold-tone styles.",
  path: "/shop",
});

async function ShopView() {
  const products = await getPublicProducts();

  return (
    <React.Fragment>
      <PageHeader heading="Shop" breadcrumb={[ { label: "Home", href: "/" }, { label: "Shop" }, ]}/>
      <main className="relative grow flex flex-col overflow-x-hidden">
        <ShopCatalog gap="top" products={products} />
        <ServicesValue />
      </main>
    </React.Fragment>
  );
}

export default function ShopPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Shop", path: "/shop" }])} />
      <Suspense fallback={null}>
        <ShopView />
      </Suspense>
    </>
  );
}
