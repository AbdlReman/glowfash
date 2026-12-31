import React from "react";
import PageHeader from "@/components/sections/page-header";
import { ShoppingCart } from "@/components/sections/shopping-cart";

export default function FullCartPage() {
  return (
    <React.Fragment>
      <PageHeader slim />
      <main className="relative grow flex flex-col overflow-x-hidden">
        <ShoppingCart />
      </main>
    </React.Fragment>
  );
}
