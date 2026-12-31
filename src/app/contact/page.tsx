import React from "react";
import PageHeader from "@/components/sections/page-header";
import ContactForm from "@/components/sections/contact-form";
import ServicesValue from "@/components/sections/services-value";
import ContactDetails from "@/components/sections/contact-details";

export default function ContactPage() {
  return (
    <React.Fragment>
      <PageHeader heading="Contact Us" breadcrumb={[ { label: "Home", href: "/" }, { label: "Contact Us" }, ]}/>
      <main className="relative grow flex flex-col overflow-x-hidden">
        <ContactForm gap="top" />
        <ServicesValue gap="top" />
        <ContactDetails />
      </main>
    </React.Fragment>
  );
}
