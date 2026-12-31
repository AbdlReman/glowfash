import React from "react";
import PageHeader from "@/components/sections/page-header";
import Faqs from "@/components/sections/faqs";

export default function FaqPage() {
  return (
    <React.Fragment>
      <PageHeader heading="Frequently Asked Questions." smallerHeading breadcrumb={[ { label: "Home", href: "/" }, { label: "FAQ" }, ]}/>
      <main className="relative grow flex flex-col overflow-x-hidden">
        <Faqs />
      </main>
    </React.Fragment>
  );
}
