export type CheckoutStep = "cart" | "checkout" | "tracking";

export interface CheckoutStepItem {
  id: CheckoutStep;
  label: string;
  href: string;
}

export const CHECKOUT_STEPS: CheckoutStepItem[] = [
  { id: "cart", label: "SHOPPING CART (1)", href: "/cart" },
  { id: "checkout", label: "CHECKOUT", href: "/checkout" },
  { id: "tracking", label: "ORDER TRACKING", href: "/order-tracking" },
];

export const STEPS = CHECKOUT_STEPS;
