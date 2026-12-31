"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { Section, SectionContent } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

import contactCover from "@/images/contact-cover.jpg"

type ContactFormProps = {
  gap?: "default" | "top" | "bottom" | "none";
  className?: string;
};

export default function ContactForm({ gap = "default", className }: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    serviceType: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Action handler or notification
  };

  return (
    <Section gap={gap} className={cn("bg-white", className)}>
      <SectionContent>
        <div className="container">
          <div className="row g-12 justify-between">
            <div className="column-12 lg:column-6 2xl:column-5">
              <ScrollReveal mode="scale" scaleFrom={95} scaleTo={100} delay={100} className="relative w-full h-full overflow-hidden">
                <Image src={contactCover} alt="Jewellery Model Showcase" className="object-cover object-center size-full max-lg:max-h-130" />
              </ScrollReveal>
            </div>
            <div className="column-12 lg:column-6 self-center">
              <ScrollReveal mode="fade" direction="bottom" delay={200} className="flex flex-col">
                <h2 className="text-3xl sm:text-4xl md:text-5xl  leading-tight font-bold text-darker uppercase mb-6">
                  SEND US YOUR QUESTIONS!
                </h2>
                <p className="text-base text-body leading-relaxed mb-6 lg:mb-10">
                  Have a question about our services or want to share your feedback? Drop us a line below and we will reply soon!
                </p>
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="row g-4">
                    <div className="column-12 sm:column-6 flex flex-col gap-2">
                      <label className="text-base font-normal text-darker">
                        Your Name
                      </label>
                      <Input type="text" placeholder="Enter your name" value={formData.name} required onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                    </div>
                    <div className="column-12 sm:column-6 flex flex-col gap-2">
                      <label className="text-base font-normal text-darker">
                        Your Email
                      </label>
                      <Input type="email" placeholder="Enter your email" value={formData.email} required onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
                    </div>
                  </div>
                  <div className="row g-4">
                    <div className="column-12 sm:column-6 flex flex-col gap-2">
                      <label className="text-base font-normal text-darker">
                        Your Phone
                      </label>
                      <Input type="tel" placeholder="+1 2345 6789 29" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
                    </div>
                    <div className="column-12 sm:column-6 flex flex-col gap-2">
                      <label className="text-base font-normal text-darker">
                        Service Type
                      </label>
                      <Select value={formData.serviceType} onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}>
                        <option value="">Select Service</option>
                        <option value="custom">Custom Jewelry Design</option>
                        <option value="repair">Jewelry Repair & Care</option>
                        <option value="consultation">
                          General Consultation
                        </option>
                      </Select>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-base font-normal text-darker">
                      Message
                    </label>
                    <Textarea rows={4} placeholder="Enter your message" value={formData.message} className="resize-none" required onChange={(e) => setFormData({ ...formData, message: e.target.value })} />
                  </div>
                  <Button type="submit" size="xl" className="self-start mt-2">
                    Send Message
                  </Button>
                </form>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </SectionContent>
    </Section>
  );
}
