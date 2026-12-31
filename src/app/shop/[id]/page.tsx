import React from "react";
import PageHeader from "@/components/sections/page-header";
import ProductDetailsView from "./product-details-view";
import { PRODUCTS } from "@/data/shop";

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    id: product.id.toString(),
  }));
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductDetailPage({ params }: PageProps) {
  const resolvedParams = await params;
  const productId = parseInt(resolvedParams.id, 10) || 2;

  return (
    <React.Fragment>
      <PageHeader slim />
      <main className="relative grow flex flex-col overflow-x-hidden">
        <ProductDetailsView productId={productId} />
      </main>
    </React.Fragment>
  );
}
