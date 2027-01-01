"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { Cross } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { QuantityInput } from "@/components/ui/quantity-input";
import { PRODUCTS, Product } from "@/data/shop";
import { Section, SectionContent } from "@/components/layout/section";
import { CheckoutSteps } from "@/components/sections/checkout-steps";

type CartItem = {
  product: Product;
  variant: string;
  quantity: number;
};

type ShoppingCartProps = {
  gap?: "default" | "top" | "bottom" | "none";
  className?: string;
};

export function ShoppingCart({ gap = "default", className }: ShoppingCartProps) {
  const [items, setItems] = useState<CartItem[]>([
    { product: PRODUCTS.find((product) => product.id === 1) ?? PRODUCTS[0], variant: "18k Yellow Gold, Size 6", quantity: 1 },
    { product: PRODUCTS.find((product) => product.id === 2) ?? PRODUCTS[1], variant: "Rose Gold, Size 7", quantity: 1 },
  ]);
  const [coupon, setCoupon] = useState<string>("");
  const [freeShipping, setFreeShipping] = useState<boolean>(true);

  const subtotal = items.reduce(
    (acc, item) => acc + item.product.numericPrice * item.quantity,
    0
  );

  const handleQuantityChange = (productId: number, newQuantity: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const handleRemoveItem = (productId: number) => {
    setItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  return (
    <Section gap={gap} className={cn(className)}>
      <SectionContent>
        <div className="container">
          <CheckoutSteps current="cart" />

          <div className="row gy-8 gx-6 xl:g-12 items-start">
            <div className="column-12 lg:column-8 text-start">
              <ScrollReveal mode="fade" direction="bottom" delay={200}>
                {/* CSS Class-based Table Container */}
                <div role="table" aria-label="Shopping Cart Items" className="w-full bg-white border border-lighter">
                  {/* Table Header */}
                  <div role="rowgroup" className="hidden md:block border-b border-lighter bg-primary-lighter">
                    <div role="row" className="grid grid-cols-12 items-center px-6 py-4 text-xs font-serif font-bold text-darker uppercase tracking-wider">
                      <div role="columnheader" className="col-span-5">Product</div>
                      <div role="columnheader" className="col-span-2 text-center">Price</div>
                      <div role="columnheader" className="col-span-2 text-center">Quantity</div>
                      <div role="columnheader" className="col-span-2 text-end">Subtotal</div>
                      <div role="columnheader" className="col-span-1 text-end"><span className="sr-only">Remove</span></div>
                    </div>
                  </div>

                  {/* Table Body */}
                  <div role="rowgroup" className="divide-y divide-lighter">
                    {items.map((item) => {
                      const itemSubtotal = item.product.numericPrice * item.quantity;

                      return (
                        <div
                          key={item.product.id}
                          role="row"
                          className="relative flex flex-col md:grid md:grid-cols-12 items-center p-4 md:px-6 md:py-5 gap-4 md:gap-0 hover:bg-primary-lighter/20 transition-colors"
                        >
                          {/* Product Details */}
                          <div role="cell" className="md:col-span-5 flex items-center gap-4 w-full pr-8 md:pr-0">
                            <div className="relative size-16 md:size-20 overflow-hidden bg-primary-lighter border border-darker/10 shrink-0">
                              <Image
                                src={item.product.image}
                                fill
                                alt={item.product.name}
                                className="object-cover object-center"
                              />
                            </div>
                            <div className="flex flex-col gap-0.5 min-w-0">
                              <h3 className="product-title text-sm md:text-base font-semibold text-darker truncate">
                                {item.product.name}
                              </h3>
                              <span className="text-xs text-dark/50 truncate">{item.variant}</span>
                            </div>
                          </div>

                          {/* Unit Price */}
                          <div role="cell" className="md:col-span-2 text-start md:text-center text-xs md:text-sm text-darker font-medium w-full md:w-auto flex md:block justify-between items-center">
                            <span className="md:hidden text-xs text-dark/60 font-normal">Price:</span>
                            <span>{item.product.price}</span>
                          </div>

                          {/* Quantity */}
                          <div role="cell" className="md:col-span-2 flex items-center justify-between md:justify-center w-full md:w-auto">
                            <span className="md:hidden text-xs text-dark/60 font-normal">Quantity:</span>
                            <QuantityInput
                              value={item.quantity}
                              onChange={(newQty) => handleQuantityChange(item.product.id, newQty)}
                            />
                          </div>

                          {/* Item Subtotal */}
                          <div role="cell" className="md:col-span-2 text-start md:text-end font-bold text-xs md:text-sm text-darker w-full md:w-auto flex md:block justify-between items-center">
                            <span className="md:hidden text-xs text-dark/60 font-normal">Subtotal:</span>
                            <span>${itemSubtotal.toLocaleString()}.00</span>
                          </div>

                          {/* Remove Button */}
                          <div role="cell" className="absolute top-3 right-3 md:relative md:top-auto md:right-auto md:col-span-1 text-end w-auto flex justify-end">
                            <button
                              type="button"
                              aria-label={`Remove ${item.product.name}`}
                              onClick={() => handleRemoveItem(item.product.id)}
                              className="p-1 text-dark/40 hover:text-danger transition-colors cursor-pointer"
                            >
                              <Cross className="size-4 fill-current" />
                            </button>
                          </div>
                        </div>
                      );
                    })}

                    {items.length === 0 && (
                      <div role="row" className="p-8 text-center text-dark/60 font-serif">
                        Your shopping cart is currently empty.
                      </div>
                    )}
                  </div>
                </div>

                {/* Cart Action Buttons & Coupon */}
                <div className="flex flex-wrap items-center justify-between gap-6 pt-6">
                  <div className="flex items-center gap-2 w-full lg:w-auto">
                    <Input
                      type="text"
                      placeholder="Coupon code"
                      value={coupon}
                      size="md"
                      full={false}
                      className="grow lg:grow-0 lg:w-48"
                      onChange={(e) => setCoupon(e.target.value)}
                    />
                    <Button type="button" variant="outline-dark" size="md">
                      Apply
                    </Button>
                  </div>
                  <div className="flex items-center gap-5 lg:flex-row-reverse">
                    <Button type="button" variant="outline-dark" size="md">
                      Update Cart
                    </Button>
                    <Link href="/shop" className="text-xs text-dark/70 hover:text-primary transition-colors underline font-medium">
                      Continue Shopping
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Cart Totals Summary */}
            <div className="column-12 lg:column-4 text-start">
              <ScrollReveal mode="fade" direction="bottom" delay={300}>
                <div className="bg-primary-lighter p-6 xl:p-8 flex flex-col gap-5">
                  <h3 className="text-lg lg:text-xl font-bold text-darker border-b border-darker/10 pb-4">
                    Cart Totals
                  </h3>
                  <div className="flex items-center justify-between text-xs sm:text-sm pb-1">
                    <span className="text-dark/70 font-medium">Subtotal</span>
                    <span className="font-semibold text-darker">${subtotal.toLocaleString()}.00</span>
                  </div>
                  <div className="flex justify-between gap-2 text-xs sm:text-sm pb-3">
                    <span className="text-dark/70 font-medium">Shipping</span>
                    <div className="text-end">
                      <div className="flex items-start justify-between">
                        <Checkbox
                          size="sm"
                          indicatorPosition="right"
                          checked={freeShipping}
                          className="w-full"
                          onCheckedChange={(checked) => setFreeShipping(checked === true)}
                        >
                          <span className="font-semibold text-darker">Free Shipping</span>
                        </Checkbox>
                      </div>
                      <span className="text-dark/60 text-[11px] block mt-1">
                        Shipping to <strong>United States (NY)</strong>.
                      </span>
                      <div className="pt-1">
                        <Button type="button" link variant="light" size="xs" className="text-start font-semibold">
                          Change address
                        </Button>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-base font-bold text-darker pt-1">
                    <span>Total</span>
                    <span className="text-xl font-semibold">${subtotal.toLocaleString()}.00</span>
                  </div>
                  <Button nativeButton={false} full block className="mt-2 shadow-xs" render={<Link href="/checkout" />}>
                    Proceed To Checkout
                  </Button>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </SectionContent>
    </Section>
  );
}
