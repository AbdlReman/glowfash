import type { ComponentType } from "react";
import { Check, Package, Truck } from "@/components/icons";

export interface TrackingStep {
  title: string;
  detail: string;
  status: "complete" | "current" | "pending";
  icon: ComponentType<{ className?: string }>;
}

export const TRACKING_STEPS: TrackingStep[] = [
  {
    title: "Order Placed",
    detail: "Aug 24, 2026 • 10:15 AM",
    status: "complete",
    icon: Check,
  },
  {
    title: "Artisan Crafting",
    detail: "Aug 25, 2026 • 02:30 PM",
    status: "complete",
    icon: Check,
  },
  {
    title: "Out for Delivery",
    detail: "FedEx Express • #940010000000",
    status: "current",
    icon: Truck,
  },
  {
    title: "Delivered",
    detail: "Pending",
    status: "pending",
    icon: Package,
  },
];
