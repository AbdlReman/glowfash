import React from "react";
import PageHeader from "@/components/sections/page-header";
import { OrderTracking } from "@/components/sections/order-tracking";

export default function OrderTrackingPage() {
  return (
    <React.Fragment>
      <PageHeader slim />
      <main className="relative grow flex flex-col overflow-x-hidden">
        <OrderTracking />
      </main>
    </React.Fragment>
  );
}
