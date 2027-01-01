"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PRODUCTS, Product } from "@/data/shop";
import { Section, SectionContent } from "@/components/layout/section";
import { CheckoutSteps } from "@/components/sections/checkout-steps";
import { TRACKING_STEPS } from "@/data/order-tracking";

type CartItem = {
  product: Product;
  variant: string;
  quantity: number;
};

const INITIAL_ITEMS: CartItem[] = [
  { product: PRODUCTS.find((product) => product.id === 1) ?? PRODUCTS[0], variant: "18k Yellow Gold, Size 6", quantity: 1 },
  { product: PRODUCTS.find((product) => product.id === 2) ?? PRODUCTS[1], variant: "Rose Gold, Size 7", quantity: 1 },
];

type OrderTrackingProps = {
  gap?: "default" | "top" | "bottom" | "none";
  className?: string;
};

export function OrderTracking({ gap = "default", className }: OrderTrackingProps) {
  const [orderId, setOrderId] = useState<string>("#ORN-84920");
  const [email, setEmail] = useState<string>("");
  const [isSearched, setIsSearched] = useState<boolean>(true);
  const [items] = useState<CartItem[]>(INITIAL_ITEMS);

  const subtotal = items.reduce(
    (acc, item) => acc + item.product.numericPrice * item.quantity,
    0
  );

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearched(true);
  };

  return (
    <Section gap={gap} className={cn(className)}>
      <SectionContent>
        <div className="container max-w-4xl">
          <CheckoutSteps current="tracking" />

          <ScrollReveal mode="fade" direction="bottom" delay={200}>
            <div className="bg-primary-lighter p-6 lg:p-10 text-start mb-12">
              <p className="font-cursive text-primary text-2xl md:text-3xl mb-1 font-normal capitalize">Track Package</p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-darker uppercase tracking-wider mb-2">
                TRACK YOUR ORDER
              </h2>
              <p className="text-xs sm:text-sm text-dark/70 leading-relaxed mb-6 max-w-xl">
                To track your order please enter your Order ID in the box below and press the
                &ldquo;Track Order&rdquo; button. This was given to you on your receipt and in
                the confirmation email you should have received.
              </p>
              <form onSubmit={handleTrackSubmit} className="flex flex-col gap-6">
                <div className="row g-6">
                  <div className="column-12 sm:column-6 flex flex-col gap-2">
                    <label className="text-xs font-semibold text-darker uppercase tracking-wider">
                      ORDER ID *
                    </label>
                    <Input type="text" placeholder="Found in your confirmation email (e.g. #ORN-84920)" value={orderId} size="md" required onChange={(e) => setOrderId(e.target.value)} />
                  </div>
                  <div className="column-12 sm:column-6 flex flex-col gap-2">
                    <label className="text-xs font-semibold text-darker uppercase tracking-wider">
                      BILLING EMAIL *
                    </label>
                    <Input type="email" placeholder="Email used during checkout" value={email} size="md" required onChange={(e) => setEmail(e.target.value)} />
                  </div>
                </div>
                <Button type="submit" size="md" className="self-start shadow-xs">
                  Track Order
                </Button>
              </form>
            </div>
          </ScrollReveal>

          {isSearched && (
            <ScrollReveal mode="fade" direction="bottom" delay={300}>
              <div className="bg-white  text-start flex flex-col gap-8">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-darker/10">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-xs text-primary font-bold uppercase tracking-widest">
                      IN TRANSIT
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-darker">
                      Order {orderId || "#ORN-84920"}
                    </h3>
                  </div>
                  <div className="flex flex-col text-start sm:text-end">
                    <span className="text-xs text-dark/50 font-medium">Estimated Delivery</span>
                    <span className="font-serif text-base font-bold text-darker">
                      August 27, 2026
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 relative">
                  {TRACKING_STEPS.map((step) => {
                    const Icon = step.icon;
                    const isPending = step.status === "pending";
                    const isCurrent = step.status === "current";

                    return (
                      <div key={step.title} className={cn("flex flex-col items-start text-start gap-2", isPending && "opacity-40")}>
                        <div className={cn("size-9 rounded-full flex items-center justify-center shadow-xs z-10", isPending ? "bg-darker/10 text-darker" : "bg-primary text-darker", isCurrent && "ring-4 ring-primary/20")}>
                          <Icon className="size-4 fill-current" />
                        </div>
                        <h4 className={cn("font-serif text-sm font-bold text-darker", isCurrent && "text-primary")}>
                          {step.title}
                        </h4>
                        <span className="text-[11px] text-dark/50">{step.detail}</span>
                      </div>
                    );
                  })}
                </div>

                {/* Items in Order */}
                <div className="flex flex-col gap-2">
                  <h3 className="text-lg lg:text-xl font-bold text-darker">
                    Items in Order
                  </h3>

                  <div className="flex flex-col">
                    {items.map((item) => {
                      const itemSubtotal = item.product.numericPrice * item.quantity;
                      return (
                        <div key={item.product.id} className="flex items-center gap-4 py-3 sm:py-4">
                          <div className="relative size-16 sm:size-20 overflow-hidden bg-primary-lighter shrink-0">
                            <Image src={item.product.image} fill alt={item.product.name} className="object-cover object-center" />
                          </div>
                          <div className="flex flex-col grow min-w-0">
                            <h4 className="text-xs sm:text-base font-semibold text-darker truncate mb-1">
                              {item.product.name}
                            </h4>
                            <span className="text-xs text-dark/50 truncate">{item.variant}</span>
                            <span className="text-xs text-dark/60 font-medium mt-0.5">Qty: {item.quantity}</span>
                          </div>
                          <div className="flex flex-col items-end gap-2 shrink-0">
                            <span className="text-xs sm:text-sm font-bold text-darker">
                              ${itemSubtotal.toLocaleString()}.00
                            </span>
                            <Button nativeButton={false} render={<Link href="/shop" />} variant="darker" size="xs" link className="hidden sm:inline-flex text-xs" >
                              Buy Again
                            </Button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-col">
                  <div className="flex items-center justify-between text-xs sm:text-sm text-dark/70 mb-3">
                    <span className="font-medium">Subtotal</span>
                    <span className="font-semibold text-darker">${subtotal.toLocaleString()}.00</span>
                  </div>
                  <div className="flex items-center justify-between text-xs sm:text-sm text-dark/70 mb-3">
                    <span className="font-medium">Shipping</span>
                    <span className="font-semibold text-primary">Free Shipping</span>
                  </div>
                  <div className="pt-4 mt-2 border-t border-darker/10">
                    <div className="flex items-center justify-between text-sm sm:text-base font-bold text-darker">
                      <span>Total Amount</span>
                      <span className="text-base sm:text-lg">${subtotal.toLocaleString()}.00</span>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          )}
        </div>
      </SectionContent>
    </Section>
  );
}
