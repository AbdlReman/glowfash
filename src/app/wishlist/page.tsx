import React from "react";
import PageHeader from "@/components/sections/page-header";
import WishlistGrid from "@/components/sections/wishlist-grid";

export default function WishlistPage() {
  return (
    <React.Fragment>
      <PageHeader heading="Wishlist" breadcrumb={[ { label: "Home", href: "/" }, { label: "Wishlist" }, ]}/>
      <main className="relative grow flex flex-col overflow-x-hidden">
        <WishlistGrid />
      </main>
    </React.Fragment>
  );
}
