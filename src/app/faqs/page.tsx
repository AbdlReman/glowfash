import React from "react";
import PageHeader from "@/components/sections/page-header";
import Faqs from "@/components/sections/faqs";
import JsonLd from "@/components/seo/json-ld";
import { FAQ_CATEGORIES } from "@/data/faq";
import { breadcrumbJsonLd, createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "FAQs",
  description:
    "Find Glowfash answers about orders, shipping, returns, exchanges, and jewelry care.",
  path: "/faqs",
});

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_CATEGORIES.flatMap((category) =>
    category.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    }))
  ),
};

export default function FaqPage() {
  return (
    <React.Fragment>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "FAQ", path: "/faqs" }])} />
      <JsonLd data={faqJsonLd} />
      <PageHeader heading="Frequently Asked Questions." smallerHeading breadcrumb={[ { label: "Home", href: "/" }, { label: "FAQ" }, ]}/>
      <main className="relative grow flex flex-col overflow-x-hidden">
        <Faqs />
      </main>
    </React.Fragment>
  );
}
