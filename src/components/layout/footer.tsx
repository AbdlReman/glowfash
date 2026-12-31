"use client";

import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { FacebookCircle, TwitterRound, PinterestCircle, DiscordFill, Mail, MapPin } from "@/components/icons";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import logo from "@/images/logo-dark2x.png";
import { Button } from "../ui/button";
import { Input } from "@/components/ui/input";
import floralC from "@/images/decoration/floral-c.png";
import floralD from "@/images/decoration/floral-d.png";
import { CONTACT_INFO } from "@/data/contact";


type FooterProps = {
  className?: string;
};

const QUICK_MENU = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Shop", href: "/shop" },
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact" },
];

export default function Footer({ className }: FooterProps) {
  return (
    <footer className={cn("relative bg-primary-lighter text-dark border border-primary/5 overflow-hidden z-10", className)}>
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <Image src={floralC} alt="" className="absolute bottom-0 left-0" />
        <Image src={floralD} alt="" className="absolute top-0 right-0" />
      </div>
      <div className="py-16 md:py-20 lg:py-24">
        <div className="container">
          <div className="row gy-8 justify-between">
            <ScrollReveal mode="fade" direction="bottom" delay={100} className="column-12 lg:column-4 text-start">
              <div className="flex flex-col gap-6">
                <Link href="/" className="group flex items-center shrink-0" aria-label="home">
                  <Image src={logo} width={195} height={36} alt="Glowfash" className="h-9 w-auto" />
                </Link>
                <p className="text-body text-lg/relaxed">
                  At <strong className="text-darker font-medium">Glowfash</strong>, we believe that jewelry is more than an accessory—it is an extension of your identity, a celebration of moments, and a reflection of timeless beauty.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal mode="fade" direction="bottom" delay={200} className="column-12 sm:column-6 lg:column-2">
              <div className="flex flex-col gap-6">
                <h5 className="text-lg lg:text-xl font-bold text-darker uppercase">Quick Menu</h5>
                <ul className="flex flex-col">
                  {QUICK_MENU.map((item, index) => (
                    <li key={index}>
                      <Link href={item.href} className="text-body text-base/loose hover:text-primary transition-colors">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
            <ScrollReveal mode="fade" direction="bottom" delay={300} className="column-12 sm:column-6 lg:column-4">
              <div className="flex flex-col gap-6">
                <h5 className="text-lg lg:text-xl font-bold text-darker uppercase">Join Our Newsletter</h5>
                <form className="flex w-full min-w-0 transition-colors" onSubmit={(e) => e.preventDefault()}>
                  <Input type="email" placeholder="Enter Your Email" className="grow border-e-0 min-w-0" full={false} required/>
                  <Button type="submit">
                    Subscribe
                  </Button>
                </form>
                <ul className="flex items-center gap-2.5">
                  <li>
                    <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="group flex items-center justify-center size-8 border border-lighter rounded-full hover:bg-primary hover:border-primary transition-all" aria-label="Facebook">
                      <FacebookCircle className="size-4 fill-darker group-hover:fill-white transition-colors" />
                    </a>
                  </li>
                  <li>
                    <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="group flex items-center justify-center size-8 border border-lighter rounded-full hover:bg-primary hover:border-primary transition-all" aria-label="X (Twitter)">
                      <TwitterRound className="size-4 fill-darker group-hover:fill-white transition-colors" />
                    </a>
                  </li>
                  <li>
                    <a href="https://discord.com" target="_blank" rel="noopener noreferrer" className="group flex items-center justify-center size-8 border border-lighter rounded-full hover:bg-primary hover:border-primary transition-all" aria-label="Discord">
                      <DiscordFill className="size-4 fill-darker group-hover:fill-white transition-colors" />
                    </a>
                  </li>
                  <li>
                    <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" className="group flex items-center justify-center size-8 border border-lighter rounded-full hover:bg-primary hover:border-primary transition-all" aria-label="Pinterest">
                      <PinterestCircle className="size-4 fill-darker group-hover:fill-white transition-colors" />
                    </a>
                  </li>
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
      <div className="border-t border-darker/10 py-6 bg-darker/02">
        <div className="container">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 gap-y-3">
            <p className="text-darker text-sm lg:text-base">
              &copy; 2026 <strong className="font-semibold">Glowfash</strong> All Rights Reserved.
            </p>
            <div className="flex flex-col sm:flex-row max-lg:-ms-1 flex-wrap sm:items-center gap-x-6 gap-y-2 text-darker/80 text-sm lg:text-base">
              <div className="flex items-center gap-2">
                <MapPin className="size-4.5 lg:size-6 fill-primary-dark" />
                <span>8819 Ohio St. South Gate, CA 90280</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="size-4.5 lg:size-6 fill-primary-dark" />
                <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-primary transition-colors">{CONTACT_INFO.email}</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
