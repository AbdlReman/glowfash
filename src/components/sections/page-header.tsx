"use client";

import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import pageHeader from "@/images/hero-bg-v2a.jpg";

interface BreadcrumbItemData {
  label: ReactNode;
  href?: string;
}

interface PageHeaderProps {
  heading?: string;
  breadcrumb?: BreadcrumbItemData[];
  className?: string;
  smallerHeading?: boolean;
  slim?: boolean;
}

export default function PageHeader({ heading, smallerHeading = false, breadcrumb = [], slim = false, className }: PageHeaderProps) {
  return (
    <header className={cn("relative flex flex-col pt-(--menubar-height)", className)}>
      <div className="absolute inset-0 overflow-hidden pointer-events-none bg-darker rounded-[inherit]">
        <Image src={pageHeader} width={1920} height={992} alt="Background" className="absolute inset-0 object-cover object-center w-full h-full" />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>
      {!slim && <div className="relative py-12 lg:py-20 xl:py-27.5">
        <div className="container">
          <div className="row">
            <div className="xl:column-12">
              <ScrollReveal mode="fade" direction="bottom" delay={100} className="flex flex-col items-center justify-center gap-4">
                <Breadcrumb>
                  <BreadcrumbList>
                    {breadcrumb.map((item, index) => (
                      <Fragment key={`${index}-${typeof item.label === "string" ? item.label : "item"}`}>
                        <BreadcrumbItem>
                          {item.href ? (
                            <BreadcrumbLink render={<Link href={item.href} />}>
                              {item.label}
                            </BreadcrumbLink>
                          ) : (
                            <BreadcrumbPage>{item.label}</BreadcrumbPage>
                          )}
                        </BreadcrumbItem>

                        {index < breadcrumb.length - 1 && <BreadcrumbSeparator />}
                      </Fragment>
                    ))}
                  </BreadcrumbList>
                </Breadcrumb>
                <h1 className={cn("text-3xl font-bold text-white md:text-4xl lg:text-5xl xl:text-6xl leading-[1.1] text-pretty", smallerHeading ? "" : "2xl:text-[5rem]")}>{heading}</h1>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </div>}
    </header>
  );
}
