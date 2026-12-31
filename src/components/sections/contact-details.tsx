"use client";

import { cn } from "@/lib/utils";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { Section, SectionContent } from "@/components/layout/section";
import { MapPin, Call, Mail } from "@/components/icons";
import { CONTACT_INFO } from "@/data/contact";

type ContactDetailsProps = {
  gap?: "default" | "top" | "bottom" | "none";
  className?: string;
};

export default function ContactDetails({ gap = "default", className }: ContactDetailsProps) {
  return (
    <Section gap={gap} className={className}>
      <SectionContent>
        <div className="container">
          <div className="row gy-8 justify-between">
            <div className="column-12 lg:column-5 text-start">
              <ScrollReveal mode="fade" direction="bottom" delay={100} className="flex flex-col max-w-xl">
                <p className="font-cursive text-primary text-3xl md:text-4xl italic mb-2 font-normal tracking-wide capitalize">
                  Contacts
                </p>
                <h2 className="text-3xl sm:text-4xl md:text-5xl leading-tight font-bold text-darker mb-4">
                  Get in touch with us
                </h2>
                <p className="text-base text-dark/70 leading-relaxed mb-8">
                  Let's build something meaningful together by combining creativity, strategy, and innovation to create impactful digital solutions that drive growth, strengthen brands.
                </p>
                <div className="flex flex-col">
                  <div className="flex items-start gap-4 border-b border-lighter py-5 ">
                    <div className="shrink-0">
                      <MapPin className="size-7 fill-primary-dark" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <h6 className="text-lg lg:text-xl font-bold text-darker uppercase tracking-wider">
                        Our Address
                      </h6>
                      <span className="text-base md:text-lg text-body leading-relaxed">
                        {CONTACT_INFO.address}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 border-b border-lighter py-5 ">
                    <div className="shrink-0">
                      <Call className="size-7 fill-primary-dark" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <h6 className="text-lg lg:text-xl font-bold text-darker uppercase tracking-wider">
                        Phone Number
                      </h6>
                      <a href={`tel:${CONTACT_INFO.phone.split(",")[0].trim()}`} className="text-base md:text-lg text-body leading-relaxed hover:text-primary transition-colors">
                        {CONTACT_INFO.phone}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 border-b border-lighter py-5 ">
                    <div className="shrink-0">
                      <Mail className="size-7 fill-primary-dark" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <h6 className="text-lg lg:text-xl font-bold text-darker uppercase tracking-wider">
                        Email Address
                      </h6>
                      <a href={`mailto:${CONTACT_INFO.email}`} className="text-base md:text-lg text-body leading-relaxed hover:text-primary transition-colors">
                        {CONTACT_INFO.email}
                      </a>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
            <div className="column-12 lg:column-6">
              <ScrollReveal mode="scale" scaleFrom={95} scaleTo={100} delay={200} className="relative w-full lg:h-full max-lg:h-100 overflow-hidden ">
                <iframe src={CONTACT_INFO.mapEmbedUrl} className="w-full h-full border-0" allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Glowfash Office Google Map"/>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </SectionContent>
    </Section>
  );
}
