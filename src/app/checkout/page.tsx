import React from "react";
import PageHeader from "@/components/sections/page-header";
import { Checkout } from "@/components/sections/checkout";

export default function CheckoutPage() {
  return (
    <React.Fragment>
      <PageHeader slim />
      <main className="relative grow flex flex-col overflow-x-hidden">
        <Checkout />
      </main>
    </React.Fragment>
  );
}
