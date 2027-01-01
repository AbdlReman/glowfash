"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import AuthModal from "@/components/modals/auth-modal";
import OrderSuccessModal from "@/components/modals/order-success-modal";
import { Lock } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { PRODUCTS, Product } from "@/data/shop";
import { Section, SectionContent } from "@/components/layout/section";
import { CheckoutSteps } from "@/components/sections/checkout-steps";

type CartItem = {
  product: Product;
  variant: string;
  quantity: number;
};

const INITIAL_ITEMS: CartItem[] = [
  { product: PRODUCTS.find((product) => product.id === 17) ?? PRODUCTS[0], variant: "18K Gold Plated, 18\"", quantity: 1 },
  { product: PRODUCTS.find((product) => product.id === 25) ?? PRODUCTS[1], variant: "18K Gold Plated, One Size", quantity: 1 },
];

type CheckoutProps = {
  gap?: "default" | "top" | "bottom" | "none";
  className?: string;
};

export function Checkout({ gap = "default", className }: CheckoutProps) {
  const [authOpen, setAuthOpen] = useState<boolean>(false);
  const [orderSuccessOpen, setOrderSuccessOpen] = useState<boolean>(false);
  const [discountCode, setDiscountCode] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [newsOffers, setNewsOffers] = useState<boolean>(false);
  const [saveInfo, setSaveInfo] = useState<boolean>(false);
  const [items] = useState<CartItem[]>(INITIAL_ITEMS);
  const [checkoutError, setCheckoutError] = useState<string>("");

  const subtotal = items.reduce(
    (acc, item) => acc + item.product.numericPrice * item.quantity,
    0
  );

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutError("");
    const response = await fetch("/api/checkout/validate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: items.map((item) => ({ id: item.product.id, quantity: item.quantity })),
      }),
    });

    if (!response.ok) {
      setCheckoutError("One or more items are out of stock. Please update your cart.");
      return;
    }

    setOrderSuccessOpen(true);
  };

  return (
    <Section gap={gap} className={cn(className)}>
      <SectionContent>
        <div className="container">
          <CheckoutSteps current="checkout" />

          <form onSubmit={handleSubmitOrder}>
            <div className="row gy-8 gx-6 xl:g-12 items-start">
              <div className="column-12 lg:column-7 text-start">
                <ScrollReveal mode="fade" direction="bottom" delay={200} className="flex flex-col gap-10">
                  <div className="border border-lighter px-4 py-3 flex items-center justify-between text-xs sm:text-sm text-dark/70 bg-white">
                    <span>Returning customer?</span>
                    <Button type="button" link size="xs" onClick={() => setAuthOpen(true)}
                      className="uppercase font-bold underline"
                    >
                      Log In
                    </Button>
                  </div>

                  <div className="flex flex-col gap-4">
                    <h3 className="text-lg lg:text-xl font-bold text-darker mb-2">
                      Contact Information
                    </h3>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold text-darker uppercase tracking-wider">
                        EMAIL ADDRESS *
                      </label>
                      <Input type="email" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)}
                        size="md"
                        required
                      />
                    </div>
                    <Checkbox size="sm" checked={newsOffers} onCheckedChange={(checked) => setNewsOffers(checked === true)} className="w-auto mt-1" >
                      Email me with news and offers from Glowfash
                    </Checkbox>
                  </div>

                  <div className="flex flex-col gap-4">
                    <h3 className="text-lg lg:text-xl font-bold text-darker mb-2">
                      Shipping Address
                    </h3>
                    <div className="row g-4">
                      <div className="column-12 sm:column-6 flex flex-col gap-2">
                        <label className="text-xs font-semibold text-darker uppercase tracking-wider">
                          FIRST NAME *
                        </label>
                        <Input type="text" placeholder="First name" size="md" required />
                      </div>
                      <div className="column-12 sm:column-6 flex flex-col gap-2">
                        <label className="text-xs font-semibold text-darker uppercase tracking-wider">
                          LAST NAME *
                        </label>
                        <Input type="text" placeholder="Last name" size="md" required />
                      </div>
                      <div className="column-12 flex flex-col gap-2">
                        <label className="text-xs font-semibold text-darker uppercase tracking-wider">
                          COUNTRY / REGION *
                        </label>
                        <Select size="md" defaultValue="US">
                          <option value="US">United States</option>
                          <option value="CA">Canada</option>
                          <option value="UK">United Kingdom</option>
                          <option value="AU">Australia</option>
                        </Select>
                      </div>
                      <div className="column-12 flex flex-col gap-2">
                        <label className="text-xs font-semibold text-darker uppercase tracking-wider">
                          STREET ADDRESS *
                        </label>
                        <Input type="text" placeholder="House number and street name" size="md" required />
                        <Input type="text" placeholder="Apartment, suite, unit, etc. (optional)" size="md" />
                      </div>
                      <div className="column-12 sm:column-6 flex flex-col gap-2">
                        <label className="text-xs font-semibold text-darker uppercase tracking-wider">
                          CITY *
                        </label>
                        <Input type="text" placeholder="City" size="md" required />
                      </div>
                      <div className="column-12 sm:column-6 flex flex-col gap-2">
                        <label className="text-xs font-semibold text-darker uppercase tracking-wider">
                          STATE / PROVINCE *
                        </label>
                        <Input type="text" placeholder="State" size="md" required />
                      </div>
                      <div className="column-12 sm:column-6 flex flex-col gap-2">
                        <label className="text-xs font-semibold text-darker uppercase tracking-wider">
                          ZIP / POSTAL CODE *
                        </label>
                        <Input type="text" placeholder="ZIP code" size="md" required />
                      </div>
                      <div className="column-12 sm:column-6 flex flex-col gap-2">
                        <label className="text-xs font-semibold text-darker uppercase tracking-wider">
                          PHONE *
                        </label>
                        <Input type="tel" placeholder="Phone number" size="md" required />
                      </div>
                    </div>
                    <Checkbox size="sm" checked={saveInfo} className="w-auto mt-2" onCheckedChange={(checked) => setSaveInfo(checked === true)}>
                      Save this information for next time
                    </Checkbox>
                  </div>
                </ScrollReveal>
              </div>

              <div className="column-12 lg:column-5 text-start">
                <ScrollReveal mode="fade" direction="bottom" delay={300}>
                  <div className="bg-primary-lighter p-6 sm:p-8 flex flex-col gap-5">
                    <h3 className="text-lg lg:text-xl font-bold text-darker border-b border-darker/10 pb-4">
                      Order Summary
                    </h3>

                    <div className="flex flex-col">
                      {items.map((item) => {
                        const itemSubtotal = item.product.numericPrice * item.quantity;
                        return (
                          <div key={item.product.id} className="flex items-center gap-4 py-3">
                            <div className="relative size-16 overflow-hidden bg-white border border-primary/10 shrink-0">
                              <Image
                                src={item.product.image}
                                fill
                                alt={item.product.name}
                                className="object-cover object-center"
                              />
                            </div>
                            <div className="flex flex-col grow min-w-0">
                              <h4 className="product-title text-xs sm:text-sm font-semibold text-darker truncate">
                                {item.product.name}
                              </h4>
                              <span className="text-xs text-dark/50 truncate">{item.variant}</span>
                              {item.quantity > 1 && (
                                <span className="text-[11px] text-dark/60 font-medium">Qty: {item.quantity}</span>
                              )}
                            </div>
                            <span className="text-xs sm:text-sm font-bold text-darker">
                              ${itemSubtotal.toLocaleString()}.00
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    <div className="flex items-center gap-2">
                      <Input
                        type="text"
                        placeholder="Gift card or discount code"
                        value={discountCode}
                        onChange={(e) => setDiscountCode(e.target.value)}
                        size="md"
                        full={false}
                        className="grow"
                      />
                      <Button type="button" variant="outline-primary" size="md">
                        Apply
                      </Button>
                    </div>

                    <div className="flex flex-col gap-2.5 text-xs sm:text-sm pt-2">
                      <div className="flex items-center justify-between text-dark/70">
                        <span className="font-medium">Subtotal</span>
                        <span className="font-semibold text-darker">${subtotal.toLocaleString()}.00</span>
                      </div>
                      <div className="flex items-center justify-between text-dark/70">
                        <span className="font-medium">Shipping</span>
                        <span className="font-semibold text-primary">Free Shipping</span>
                      </div>
                      <div className="flex items-center justify-between text-dark/70">
                        <span className="font-medium">Taxes</span>
                        <span className="text-xs text-dark/50">Calculated at next step</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-base sm:text-lg font-bold text-darker pt-4">
                      <span>Total</span>
                      <span className="text-xl font-semibold">${subtotal.toLocaleString()}.00</span>
                    </div>

                    {checkoutError && (
                      <p className="text-sm text-danger">{checkoutError}</p>
                    )}
                    <Button type="submit" full block className="mt-2 shadow-xs">
                      Place Order
                    </Button>
                    <div className="flex items-center justify-center gap-1.5 text-xs text-dark/50 pt-1">
                      <Lock className="size-3.5 fill-current" />
                      <span>Secure encrypted checkout</span>
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </form>

          <AuthModal open={authOpen} onClose={() => setAuthOpen(false)}
            initialMode="login"
          />
          <OrderSuccessModal open={orderSuccessOpen} onClose={() => setOrderSuccessOpen(false)}
          />
        </div>
      </SectionContent>
    </Section>
  );
}
