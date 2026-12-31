"use client";

import React, { Suspense } from "react";
import PageHeader from "@/components/sections/page-header";
import ShopCatalog from "@/components/sections/shop-catalog";
import ServicesValue from "@/components/sections/services-value";

function ShopView() {
  return (
    <React.Fragment>
      <PageHeader heading="Shop" breadcrumb={[ { label: "Home", href: "/" }, { label: "Shop" }, ]}/>
      <main className="relative grow flex flex-col overflow-x-hidden">
        <ShopCatalog gap="top" />
        <ServicesValue />
      </main>
    </React.Fragment>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={null}>
      <ShopView />
    </Suspense>
  );
}
