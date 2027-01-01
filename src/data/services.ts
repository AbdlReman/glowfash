import type { ComponentType } from "react";
import { Shipping } from "@/components/icons/custom/Shipping";
import { Returns } from "@/components/icons/custom/Returns";
import { PremiumSupport } from "@/components/icons/custom/PremiumSupport";

export interface ServiceValue {
  icon: ComponentType<{ className?: string }>;
  title: string;
  description: string;
}

export const SERVICES_VALUES: ServiceValue[] = [
  {
    icon: Shipping,
    title: "Free Shipping",
    description: "You will love at great low prices",
  },
  {
    icon: Returns,
    title: "30 Day Returns",
    description: "Within 30 days for an exchange.",
  },
  {
    icon: PremiumSupport,
    title: "Premium Support",
    description: "Outstanding premium support",
  },
];

export const VALUES = SERVICES_VALUES;
