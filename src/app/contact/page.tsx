import React from "react";
import PageHeader from "@/components/sections/page-header";
import ContactForm from "@/components/sections/contact-form";
import ServicesValue from "@/components/sections/services-value";
import ContactDetails from "@/components/sections/contact-details";
import JsonLd from "@/components/seo/json-ld";
import { breadcrumbJsonLd, createPageMetadata } from "@/lib/seo";
import { SITE_EMAIL } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "Contact Us",
  description: `Contact Glowfash at ${SITE_EMAIL} for jewelry questions, orders, and customer support.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <React.Fragment>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Contact Us", path: "/contact" }])} />
      <PageHeader heading="Contact Us" breadcrumb={[ { label: "Home", href: "/" }, { label: "Contact Us" }, ]}/>
      <main className="relative grow flex flex-col overflow-x-hidden">
        <ContactForm gap="top" />
        <ServicesValue gap="top" />
        <ContactDetails />
      </main>
    </React.Fragment>
  );
}
