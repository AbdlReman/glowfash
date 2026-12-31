import type { ComponentType } from "react";
import {
  AccountSetting,
  Bag,
  Dashboard,
  Heart,
  MapPin,
} from "@/components/icons";

export type AccountTab =
  | "dashboard"
  | "orders"
  | "wishlist"
  | "addresses"
  | "account-details";

export interface NavItem {
  id: AccountTab;
  label: string;
  icon: ComponentType<{ className?: string }>;
  count?: (ctx: { wishlistCount: number; addressCount: number }) => number;
}

export const NAV_ITEMS: NavItem[] = [
  { id: "dashboard", label: "Dashboard", icon: Dashboard },
  { id: "orders", label: "Orders", icon: Bag, count: () => 1 },
  {
    id: "wishlist",
    label: "Wishlist",
    icon: Heart,
    count: ({ wishlistCount }) => wishlistCount,
  },
  {
    id: "addresses",
    label: "Addresses",
    icon: MapPin,
    count: ({ addressCount }) => addressCount,
  },
  { id: "account-details", label: "Account Details", icon: AccountSetting },
];

export interface DashboardStat {
  tab: AccountTab;
  icon: ComponentType<{ className?: string }>;
  title: string;
  subtitle: string;
  action: string;
}

export const DASHBOARD_STATS: DashboardStat[] = [
  {
    tab: "orders",
    icon: Bag,
    title: "1 Active Order",
    subtitle: "Tracking #ORN-84920",
    action: "View Order",
  },
  {
    tab: "wishlist",
    icon: Heart,
    title: "Saved Pieces",
    subtitle: "Curated in your wishlist",
    action: "View Wishlist",
  },
  {
    tab: "addresses",
    icon: MapPin,
    title: "Default Address",
    subtitle: "Shipping destination on file",
    action: "Manage Addresses",
  },
];
