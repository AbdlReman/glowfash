import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHeader from "@/components/sections/page-header";
import ProductDetailsView from "./product-details-view";
import JsonLd from "@/components/seo/json-ld";
import { PRODUCTS } from "@/data/shop";
import { breadcrumbJsonLd, createPageMetadata } from "@/lib/seo";
import { SITE_NAME, absoluteUrl } from "@/lib/site";

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    id: product.id.toString(),
  }));
}

interface PageProps {
  params: Promise<{ id: string }>;
}

function getProduct(id: string) {
  const productId = Number.parseInt(id, 10);
  return PRODUCTS.find((product) => product.id === productId);
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    return { title: "Product", robots: { index: false, follow: false } };
  }

  return createPageMetadata({
    title: product.name,
    description: `Shop ${product.name} by ${product.brand} at ${SITE_NAME}. ${product.category} jewelry priced at ${product.price}.`,
    path: `/shop/${product.id}`,
    image: product.image.src,
    imageAlt: product.name,
  });
}

export default async function ProductDetailPage({ params }: PageProps) {
  const resolvedParams = await params;
  const product = getProduct(resolvedParams.id);

  if (!product) {
    notFound();
  }

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: `${product.name} by ${product.brand} from ${SITE_NAME}.`,
    image: [absoluteUrl(product.image.src)],
    sku: String(product.id),
    brand: {
      "@type": "Brand",
      name: product.brand,
    },
    offers: {
      "@type": "Offer",
      url: absoluteUrl(`/shop/${product.id}`),
      priceCurrency: "USD",
      price: product.numericPrice,
      availability: product.inStock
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
          { name: product.name, path: `/shop/${product.id}` },
        ])}
      />
      <PageHeader slim />
      <main className="relative grow flex flex-col overflow-x-hidden">
        <ProductDetailsView productId={product.id} />
      </main>
    </React.Fragment>
  );
}
