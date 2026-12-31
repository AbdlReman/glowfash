"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { StaticImageData } from "next/image";
import { Cross } from "@/components/icons";
import { PRODUCTS } from "@/data/shop";
import { Button } from "@/components/ui/button";
import ctaB from "@/images/cta-b.jpg";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalHeaderImage,
} from "@/components/ui/modal";

interface CartModalProps {
  open: boolean;
  onClose: () => void;
}

interface CartItem {
  id: number;
  name: string;
  qty: number;
  price: string;
  image: StaticImageData;
}

export default function CartModal({ open, onClose }: CartModalProps) {
  const [items, setItems] = useState<CartItem[]>([
    {
      id: 1,
      name: "Birthstone Diamond Bracelet",
      qty: 1,
      price: "$44.00 – $85.00",
      image: PRODUCTS[0].image,
    },
    {
      id: 2,
      name: "Gold Jewel Topaz Earrings",
      qty: 1,
      price: "$44.00 – $85.00",
      image: PRODUCTS[1].image,
    },
  ]);

  const removeItem = (id: number) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <Modal open={open} onClose={onClose}>
      <ModalContent>
        <ModalHeaderImage src={ctaB} alt="My shopping cart" title="My Shopping Cart" onClose={onClose} />

        <ModalBody className="gap-0">
          {items.length > 0 ? (
            <>
              <div className="flex flex-col gap-4 mb-6 max-h-55 overflow-y-auto pr-1">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 py-2 border-b border-darker/5 last:border-0">
                    <div className="relative size-14 overflow-hidden bg-primary-lighter shrink-0 border border-darker/10">
                      <Image src={item.image} fill alt={item.name} className="object-cover object-center" />
                    </div>
                    <div className="flex flex-col grow min-w-0">
                      <h4 className="product-title text-xs sm:text-sm font-semibold text-darker truncate">
                        {item.name}
                      </h4>
                      <span className="text-xs text-dark/50">Qty: {item.qty}</span>
                      <span className="text-xs font-bold text-darker mt-0.5">
                        {item.price}
                      </span>
                    </div>
                    <button type="button" aria-label="Remove item" className="size-6 rounded-full border border-darker/15 text-dark/50 hover:text-white hover:border-danger hover:bg-danger flex items-center justify-center cursor-pointer transition-colors shrink-0 ml-auto" onClick={() => removeItem(item.id)}
                    >
                      <Cross className="size-3 fill-current" />
                    </button>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-darker/15 font-bold text-darker text-sm sm:text-base">
                <span>Total:</span>
                <span>$88.00</span>
              </div>
              <div className="text-xs text-dark/70 font-medium py-3 text-center border-b border-darker/10 mb-6">
                Buy $400 more to enjoy{" "}
                <strong className="text-darker uppercase font-bold">FREE Shipping</strong>
              </div>
              <div className="flex items-center gap-3">
                <Button nativeButton={false} variant="darker" full className="flex-1" render={<Link href="/cart" onClick={onClose} />}>
                  View Cart
                </Button>
                <Button nativeButton={false} variant="outline-dark" full className="flex-1" render={<Link href="/checkout" onClick={onClose} />}>
                  Check Out
                </Button>
              </div>
            </>
          ) : (
            <div className="py-8 text-center text-xs sm:text-sm text-dark/50 flex flex-col items-center gap-3">
              <p>Your shopping cart is currently empty.</p>
              <Button nativeButton={false} render={<Link href="/shop" onClick={onClose} />}>
                Continue Shopping
              </Button>
            </div>
          )}
        </ModalBody>
      </ModalContent>
    </Modal>
  );
}
