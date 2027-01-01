import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHeader from "@/components/sections/page-header";
import ProductDetailsView from "@/app/shop/[id]/product-details-view";
import JsonLd from "@/components/seo/json-ld";
import { PRODUCTS, getProductImageSrc, sortStorefrontProducts } from "@/data/shop";
import { getPublicProductBySlug, getPublicProducts } from "@/lib/catalog";
import { breadcrumbJsonLd, createPageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export async function generateStaticParams() {
  return PRODUCTS.filter((product) => product.slug).map((product) => ({
    slug: product.slug as string,
  }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = PRODUCTS.find((item) => item.slug === slug);

  if (!product) {
    return { title: "Product", robots: { index: false, follow: false } };
  }

  return createPageMetadata({
    title: product.name,
    description: product.description,
    path: `/product/${product.slug}`,
    image: getProductImageSrc(product.image),
    imageAlt: product.name,
  });
}

export default async function ProductSlugPage({ params }: PageProps) {
  const { slug } = await params;
  const product = await getPublicProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = sortStorefrontProducts(
    (await getPublicProducts()).filter((item) => item.id !== product.id)
  ).slice(0, 4);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: [absoluteUrl(getProductImageSrc(product.image))],
    sku: product.sku,
    brand: {
      "@type": "Brand",
      name: product.brand,
    },
    offers: {
      "@type": "Offer",
      url: absoluteUrl(`/product/${product.slug}`),
      priceCurrency: "USD",
      price: product.numericPrice,
      availability: product.stock > 0 && product.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviewsCount,
    },
  };

  return (
    <React.Fragment>
      <JsonLd data={productJsonLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Shop", path: "/shop" },
          { name: product.name, path: `/product/${product.slug}` },
        ])}
      />
      <PageHeader slim />
      <main className="relative grow flex flex-col overflow-x-hidden">
        <ProductDetailsView product={product} relatedProducts={relatedProducts} />
      </main>
    </React.Fragment>
  );
}
