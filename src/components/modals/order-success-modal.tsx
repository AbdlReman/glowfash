"use client";

import Image from "next/image";
import Link from "next/link";
import { Check } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { PRODUCTS } from "@/data/shop";
import {
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
} from "@/components/ui/modal";

const CART_PRODUCT = PRODUCTS.find((product) => product.id === 1) ?? PRODUCTS[0];

interface OrderSuccessModalProps {
  open: boolean;
  onClose: () => void;
}

export default function OrderSuccessModal({
  open,
  onClose,
}: OrderSuccessModalProps) {
  return (
    <Modal open={open} onClose={onClose}>
      <ModalContent maxWidthClassName="max-w-md" className="text-center">
        <div className="relative w-full aspect-[21/8] overflow-hidden bg-darker shrink-0">
          <Image src={CART_PRODUCT.image} fill alt="Order success" className="object-cover object-center brightness-50" />
          <div className="absolute inset-0 bg-gradient-to-t from-darker/80 via-darker/30 to-transparent" />
          <ModalCloseButton onClose={onClose} />
        </div>

        <ModalBody className="items-center text-center gap-3">
          <div className="size-16 rounded-full bg-[#FCF8F2] border border-primary/30 flex items-center justify-center text-primary shadow-xs -mt-14 relative z-10">
            <Check className="size-8 fill-primary" />
          </div>
          <p className="font-cursive text-primary text-3xl italic font-normal tracking-wide capitalize mt-1">
            Thank You for Your Order!
          </p>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-darker uppercase tracking-wider">
            Order Placed Successfully
          </h2>
          <span className="text-xs font-semibold text-dark/50 uppercase tracking-widest bg-[#FCF8F2] px-3 py-1 rounded-full border border-primary/10">
            Order Reference: #ORN-84920
          </span>
          <p className="text-xs sm:text-sm text-dark/70 leading-relaxed max-w-xs mt-1">
            Your order has been received and is now being crafted and prepared by our master
            artisans.
          </p>
          <div className="w-full bg-primary-lighter border border-darker/10 p-4 flex flex-col gap-2 text-xs mt-2">
            <div className="flex items-center justify-between text-dark/70">
              <span>Estimated Delivery:</span>
              <strong className="text-darker font-semibold">3-5 Business Days</strong>
            </div>
            <div className="flex items-center justify-between text-dark/70 border-t border-darker/10 pt-2">
              <span>Total Paid:</span>
              <strong className="text-primary font-bold text-sm">USD {CART_PRODUCT.price}</strong>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full mt-4">
            <Button variant="default" full className="w-full sm:w-auto" nativeButton={false} render={<Link href="/shop" onClick={onClose} />}
            >
              Continue Shopping
            </Button>
            <Button variant="outline-dark" full className="w-full sm:w-auto" nativeButton={false} render={<Link href="/order-tracking" onClick={onClose} />}
            >
              Track Order
            </Button>
          </div>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
}
