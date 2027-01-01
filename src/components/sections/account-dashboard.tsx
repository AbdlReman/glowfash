"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { DELAY_100, DELAY_50, ScrollReveal, getDelayClass } from "@/components/ui/scroll-reveal";
import CartModal from "@/components/modals/cart-modal";
import AddressModal, { Address } from "@/components/modals/address-modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import ProductCard from "@/components/cards/product-card";
import { PRODUCTS, Product } from "@/data/shop";
import avatarA from "@/images/avatar-a.jpg";
import { Section, SectionContent } from "@/components/layout/section";
import { Offcanvas } from "@/components/ui/offcanvas";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { CustomScrollbar } from "@/components/ui/custom-scrollbar";
import {
  ArrowRight,
  Menu,
  Plus,
  Signout,
} from "@/components/icons";

import { NAV_ITEMS, DASHBOARD_STATS, type AccountTab } from "@/data/account";

const ORDER_PRODUCT = PRODUCTS.find((product) => product.id === 1) ?? PRODUCTS[0];

type AccountDashboardProps = {
  gap?: "default" | "top" | "bottom" | "none";
  className?: string;
};

function SectionHeading({
  accent,
  title,
  description,
  onToggleSidebar,
  action,
}: {
  accent: string;
  title: string;
  description?: React.ReactNode;
  onToggleSidebar?: () => void;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
      <div className="min-w-0 flex-1">
        <p className="font-cursive text-primary text-2xl italic mb-1">{accent}</p>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-darker uppercase tracking-wider">
          {title}
        </h2>
        {description && (
          <div className="text-xs sm:text-sm text-dark/70 mt-1 leading-relaxed">{description}</div>
        )}
      </div>
      <div className="flex items-center gap-3 shrink-0">
        {action}
        {onToggleSidebar && (
          <Button type="button" variant="outline" onlyIcon size="md" onClick={onToggleSidebar} className="lg:hidden flex items-center gap-2 cursor-pointer border-darker/20" icon={<Menu className="size-4 fill-darker" />}> </Button>
        )}
      </div>
    </div>
  );
}

export default function AccountDashboard({ gap = "default", className }: AccountDashboardProps) {
  const [activeTab, setActiveTab] = useState<AccountTab>("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [firstName, setFirstName] = useState("Sophia");
  const [lastName, setLastName] = useState("Laurent");
  const [displayName, setDisplayName] = useState("Sophia L.");
  const [email, setEmail] = useState("sophia.laurent@example.com");
  const [cartOpen, setCartOpen] = useState(false);

  const [addressModalOpen, setAddressModalOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);

  const [addresses, setAddresses] = useState<Address[]>([
    {
      id: "billing-default",
      type: "billing",
      title: "Billing Address",
      firstName: "Sophia",
      lastName: "Laurent",
      company: "Glowfash",
      street: "123 Fifth Avenue",
      apartment: "Suite 400",
      city: "New York",
      state: "NY",
      zip: "10001",
      country: "United States",
      phone: "+1 (555) 234-5678",
    },
    {
      id: "shipping-default",
      type: "shipping",
      title: "Shipping Address",
      firstName: "Sophia",
      lastName: "Laurent",
      company: "Glowfash",
      street: "123 Fifth Avenue",
      apartment: "Suite 400",
      city: "New York",
      state: "NY",
      zip: "10001",
      country: "United States",
      phone: "+1 (555) 234-5678",
    },
  ]);

  const [wishlistItems, setWishlistItems] = useState<Product[]>([
    PRODUCTS[0],
    PRODUCTS[1],
    PRODUCTS[2],
  ]);

  const removeWishlistItem = (id: number) => {
    setWishlistItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAddAddress = () => {
    setEditingAddress(null);
    setAddressModalOpen(true);
  };

  const handleEditAddress = (address: Address) => {
    setEditingAddress(address);
    setAddressModalOpen(true);
  };

  const handleSaveAddress = (savedAddress: Address) => {
    setAddresses((prev) => {
      const exists = prev.some((a) => a.id === savedAddress.id);
      if (exists) {
        return prev.map((a) => (a.id === savedAddress.id ? savedAddress : a));
      }
      return [...prev, savedAddress];
    });
  };

  const handleDeleteAddress = (id: string) => {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
  };

  const navContext = {
    wishlistCount: wishlistItems.length,
    addressCount: addresses.length,
  };

  const renderSidebarNav = (isOffcanvas = false) => (
    <div className="bg-primary-lighter flex flex-col h-full">
      <div className="flex items-center gap-3.5 p-4 border-b border-darker/10">
        <div className="relative size-12 rounded-full overflow-hidden border-2 border-primary shrink-0">
          <Image src={avatarA} fill alt="Customer Avatar" className="object-cover object-center" />
        </div>
        <div className="flex flex-col text-start min-w-0">
          <span className="font-serif font-bold text-darker text-sm sm:text-base truncate">
            {firstName} {lastName}
          </span>
          <span className="text-xs text-dark/50 truncate">{email}</span>
        </div>
      </div>

      <TabsList className="flex flex-col w-full gap-0 bg-transparent after:hidden p-0 border-0">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          const badgeCount = item.count?.(navContext);

          return (
            <TabsTrigger
              key={item.id}
              value={item.id}
              onClick={() => {
                if (isOffcanvas) setSidebarOpen(false);
              }}
              className={cn(
                "w-full flex items-center justify-between px-4 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wider transition-colors text-start cursor-pointer border-0 rounded-none after:hidden",
                isActive
                  ? "bg-darker text-white shadow-xs"
                  : "text-darker hover:bg-primary/20"
              )}
            >
              <div className="flex items-center gap-3 min-w-0">
                <Icon className={cn("size-4 shrink-0", isActive ? "fill-white" : "fill-darker")} />
                <span>{item.label}</span>
              </div>
              {badgeCount !== undefined && (
                <span
                  className={cn(
                    "text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0",
                    isActive ? "bg-primary text-darker" : "bg-primary/20 text-darker"
                  )}
                >
                  {badgeCount}
                </span>
              )}
            </TabsTrigger>
          );
        })}
      </TabsList>

      <Link href="/" className="w-full flex items-center gap-3 px-4 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wider text-danger hover:bg-danger-lighter transition-colors text-start mt-2 border-t border-darker/5 pt-3"
        onClick={() => {
          if (isOffcanvas) setSidebarOpen(false);
        }} >
        <Signout className="size-4 shrink-0 fill-danger" />
        <span>Sign Out</span>
      </Link>
    </div>
  );

  return (
    <Tabs value={activeTab} onValueChange={(val) => setActiveTab(val as AccountTab)} className="w-full flex-col gap-0">
      <Section gap={gap} className={cn(className)}>
        <SectionContent>
          <div className="container">
            <div className="row g-8 xl:g-12">
              <aside className="hidden lg:block lg:column-4 xl:column-3">
                <ScrollReveal mode="fade" direction="bottom" delay={100}>
                  {renderSidebarNav(false)}
                </ScrollReveal>
              </aside>

              <main className="column-12 lg:column-8 xl:column-9">
                <TabsContent value="dashboard" className="outline-none min-w-0 w-full">
                  <div className="flex flex-col gap-8 text-start">
                    <ScrollReveal mode="fade" direction="bottom" delay={100}>
                      <SectionHeading
                        accent="Welcome Home"
                        title={`Good to see you, ${firstName}`}
                        description={
                          <>
                            From your account dashboard you can view your{" "}
                            <button
                              type="button"
                              onClick={() => setActiveTab("orders")}
                              className="font-bold text-darker underline hover:text-primary transition-colors cursor-pointer"
                            >
                              recent orders
                            </button>
                            , manage your{" "}
                            <button
                              type="button"
                              onClick={() => setActiveTab("addresses")}
                              className="font-bold text-darker underline hover:text-primary transition-colors cursor-pointer"
                            >
                              shipping and billing addresses
                            </button>
                            , and update your{" "}
                            <button
                              type="button"
                              onClick={() => setActiveTab("account-details")}
                              className="font-bold text-darker underline hover:text-primary transition-colors cursor-pointer"
                            >
                              profile and password
                            </button>
                            .
                          </>
                        }
                        onToggleSidebar={() => setSidebarOpen(true)}
                      />
                    </ScrollReveal>

                    <div className="row g-6">
                      {DASHBOARD_STATS.map((stat, index) => {
                        const Icon = stat.icon;

                        return (
                          <div key={stat.tab} className="column-12 sm:column-6 xl:column-4">
                            <ScrollReveal mode="fade" direction="bottom" className={getDelayClass(index, DELAY_50, [2, -1])}>
                              <div className="bg-white border border-darker/10 p-6 flex flex-col gap-2 h-full">
                                <div className="flex items-center justify-center size-10 rounded-full bg-primary-lighter/80 border border-primary/20 text-primary">
                                  <Icon className="size-4 fill-primary" />
                                </div>
                                <span className="font-serif text-xl font-bold text-darker">
                                  {stat.tab === "wishlist"
                                    ? `${wishlistItems.length} ${stat.title}`
                                    : stat.tab === "addresses"
                                      ? `${addresses[0]?.city || "New York"}, ${addresses[0]?.state || "NY"}`
                                      : stat.title}
                                </span>
                                <span className="text-xs text-dark/50">{stat.subtitle}</span>
                                <button type="button" onClick={() => setActiveTab(stat.tab)}
                                  className="inline-flex items-center gap-1.5 text-xs font-bold text-primary uppercase tracking-wider hover:underline text-start mt-2 cursor-pointer"
                                >
                                  {stat.action}
                                  <ArrowRight className="size-3 fill-primary" />
                                </button>
                              </div>
                            </ScrollReveal>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="orders" className="outline-none min-w-0 w-full">
                  <div className="flex flex-col gap-6 text-start">
                    <ScrollReveal mode="fade" direction="bottom" delay={100}>
                      <SectionHeading
                        accent="Order History"
                        title="My Orders"
                        description="Review your recent purchases and track deliveries in real time."
                        onToggleSidebar={() => setSidebarOpen(true)}
                      />
                    </ScrollReveal>
                    <ScrollReveal mode="fade" direction="bottom" delay={200}>
                      <div className="bg-white border border-darker/10 overflow-hidden">
                        <CustomScrollbar className="overflow-x-auto min-w-full overscroll-none">
                          <table className="w-full text-start text-xs sm:text-sm">
                            <thead className="bg-primary-lighter/80 border-b border-darker/10 text-darker font-serif font-bold uppercase tracking-wider">
                              <tr>
                                <th className="px-2 py-4 first:ps-6 last:pe-6 text-start">Order</th>
                                <th className="px-2 py-4 first:ps-6 last:pe-6 text-start">Date</th>
                                <th className="px-2 py-4 first:ps-6 last:pe-6 text-start">Status</th>
                                <th className="px-2 py-4 first:ps-6 last:pe-6 text-start">Total</th>
                                <th className="px-2 py-4 first:ps-6 last:pe-6 text-end">Actions</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-darker/10">
                              <tr className="text-nowrap">
                                <td className="px-2 py-4 first:ps-6 last:pe-6">
                                  <div className="flex flex-col gap-0.5">
                                    <span className="font-bold text-darker">#ORN-84920</span>
                                    <span className="text-[11px] text-dark/50 truncate max-w-45">
                                      {ORDER_PRODUCT.name}
                                    </span>
                                  </div>
                                </td>
                                <td className="px-2 py-4 first:ps-6 last:pe-6 text-dark/70">August 24, 2026</td>
                                <td className="px-2 py-4 first:ps-6 last:pe-6">
                                  <span className="px-2.5 py-1 bg-primary/20 text-darker font-bold text-[11px] uppercase tracking-wider">
                                    In Transit
                                  </span>
                                </td>
                                <td className="px-2 py-4 first:ps-6 last:pe-6 font-bold text-darker">
                                  {ORDER_PRODUCT.price} for 1 item
                                </td>
                                <td className="px-2 py-4 first:ps-6 last:pe-6 text-end">
                                  <Button size="md" nativeButton={false} render={<Link href="/order-tracking" />}
                                  >
                                    Track
                                  </Button>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </CustomScrollbar>
                      </div>
                    </ScrollReveal>
                  </div>

                </TabsContent>

                <TabsContent value="wishlist" className="outline-none min-w-0 w-full">
                  <div className="flex flex-col gap-6 text-start">
                    <ScrollReveal mode="fade" direction="bottom" delay={100}>
                      <SectionHeading
                        accent="Your Collection"
                        title="My Wishlist"
                        description="Pieces you've saved for a future moment of brilliance."
                        onToggleSidebar={() => setSidebarOpen(true)}
                      />
                    </ScrollReveal>

                    {wishlistItems.length > 0 ? (
                      <div className="row g-6">
                        {wishlistItems.map((item, index) => (
                          <div key={item.id} className="column-12 sm:column-6 lg:column-4">
                            <ScrollReveal mode="fade" direction="bottom" className={getDelayClass(index, DELAY_50, [2, -1])}>
                              <ProductCard product={item} showReviews isWishlisted onToggleWishlist={removeWishlistItem} onAddToCart={() => setCartOpen(true)}
                                className="h-full"
                              />
                            </ScrollReveal>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <ScrollReveal mode="fade" direction="bottom" delay={200}>
                        <div className="py-16 text-center text-dark/60 border border-darker/10 bg-primary-lighter/80 flex flex-col items-center gap-4">
                          <p className="font-serif text-lg text-darker">
                            Your wishlist is currently empty.
                          </p>
                          <p className="text-xs sm:text-sm text-dark/60 max-w-sm">
                            Explore our curated collection and save the pieces that speak to you.
                          </p>
                          <Button nativeButton={false} render={<Link href="/shop" />}>
                            Explore Collection
                          </Button>
                        </div>
                      </ScrollReveal>
                    )}
                  </div>
                </TabsContent>

                <TabsContent value="addresses" className="outline-none min-w-0 w-full">
                  <div className="flex flex-col gap-6 text-start">
                    <ScrollReveal mode="fade" direction="bottom" delay={100}>
                      <SectionHeading
                        accent="Delivery Details"
                        title="My Addresses"
                        description="The following addresses will be used on the checkout page by default."
                        onToggleSidebar={() => setSidebarOpen(true)}
                        action={
                          <>
                            <Button type="button" size="md" onlyIcon className="shrink-0 lg:hidden" onClick={handleAddAddress} icon={<Plus className="size-4" />}> </Button>
                            <Button type="button" size="md" className="shrink-0 hidden lg:block" onClick={handleAddAddress}>
                              Add New Address
                            </Button>
                          </>
                        }
                      />
                    </ScrollReveal>

                    <div className="row g-6">
                      {addresses.map((addr, index) => (
                        <div key={addr.id} className="column-12 md:column-6">
                          <ScrollReveal mode="fade" direction="bottom" className={getDelayClass(index, DELAY_50, [2, -1])}>
                            <div className="border border-darker/10 flex flex-col h-full">
                              <div className="flex items-center justify-between py-3 px-6 border-b border-darker/10">
                                <h3 className="font-serif text-lg font-bold text-darker uppercase tracking-wider">
                                  {addr.title}
                                </h3>
                                <div className="flex items-center gap-3">
                                  <button type="button" onClick={() => handleEditAddress(addr)}
                                    className="text-xs font-bold text-primary hover:underline cursor-pointer"
                                  >
                                    Edit
                                  </button>
                                  {addresses.length > 1 && (
                                    <button type="button" onClick={() => handleDeleteAddress(addr.id)}
                                      className="text-xs font-bold text-danger hover:underline cursor-pointer"
                                    >
                                      Delete
                                    </button>
                                  )}
                                </div>
                              </div>
                              <div className="text-xs sm:text-sm text-dark/80 leading-relaxed flex flex-col gap-0.5 p-6">
                                <p className="font-bold text-darker">
                                  {addr.firstName} {addr.lastName}
                                </p>
                                {addr.company && <p>{addr.company}</p>}
                                <p>
                                  {addr.street}
                                  {addr.apartment ? `, ${addr.apartment}` : ""}
                                </p>
                                <p>
                                  {addr.city}, {addr.state} {addr.zip}
                                </p>
                                <p>{addr.country}</p>
                                <p className="mt-2 font-medium">Phone: {addr.phone}</p>
                              </div>
                            </div>
                          </ScrollReveal>
                        </div>
                      ))}
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="account-details" className="outline-none min-w-0 w-full">
                  <div className="flex flex-col gap-6 text-start">
                    <ScrollReveal mode="fade" direction="bottom" delay={100}>
                      <SectionHeading
                        accent="Personal Details"
                        title="Account Details"
                        description="Update your profile information and manage your account security."
                        onToggleSidebar={() => setSidebarOpen(true)}
                      />
                    </ScrollReveal>
                    <ScrollReveal mode="fade" direction="bottom" delay={200}>
                      <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}
                      >
                        <div className="row g-6">
                          <div className="column-12 sm:column-6 flex flex-col gap-1.5">
                            <label className="text-xs font-semibold text-darker uppercase tracking-wider">
                              First Name *
                            </label>
                            <Input type="text" value={firstName} required onChange={(e) => setFirstName(e.target.value)}
                            />
                          </div>
                          <div className="column-12 sm:column-6 flex flex-col gap-1.5">
                            <label className="text-xs font-semibold text-darker uppercase tracking-wider">
                              Last Name *
                            </label>
                            <Input type="text" value={lastName} required onChange={(e) => setLastName(e.target.value)}
                            />
                          </div>
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <label className="text-xs font-semibold text-darker uppercase tracking-wider">
                            Display Name *
                          </label>
                          <Input type="text" value={displayName} required onChange={(e) => setDisplayName(e.target.value)}
                          />
                          <span className="text-[11px] text-dark/50 italic">
                            This is how your name will appear in reviews and order confirmations.
                          </span>
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <label className="text-xs font-semibold text-darker uppercase tracking-wider">
                            Email Address *
                          </label>
                          <Input type="email" value={email} required onChange={(e) => setEmail(e.target.value)}
                          />
                        </div>
                        <fieldset className="border-t border-darker/10 pt-6 mt-2 flex flex-col gap-4">
                          <legend className="font-serif text-lg font-bold text-darker uppercase tracking-wider">
                            Password Change
                          </legend>
                          <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-semibold text-darker uppercase tracking-wider">
                              Current Password
                            </label>
                            <Input type="password" placeholder="Leave blank to keep unchanged" />
                          </div>
                          <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-semibold text-darker uppercase tracking-wider">
                              New Password
                            </label>
                            <Input type="password" placeholder="Leave blank to keep unchanged" />
                          </div>
                          <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-semibold text-darker uppercase tracking-wider">
                              Confirm New Password
                            </label>
                            <Input type="password" placeholder="Confirm new password" />
                          </div>
                        </fieldset>
                        <Button type="submit" className="self-start shadow-xs mt-2">
                          Save Changes
                        </Button>
                      </form>
                    </ScrollReveal>
                  </div>
                </TabsContent>
              </main>
            </div>
          </div>
        </SectionContent>
      </Section>
      <AddressModal open={addressModalOpen} initialAddress={editingAddress} onClose={() => setAddressModalOpen(false)}
        onSave={handleSaveAddress}
      />
      <CartModal open={cartOpen} onClose={() => setCartOpen(false)} />
      <Offcanvas open={sidebarOpen} onClose={() => setSidebarOpen(false)} title="Account Navigation">
        <div className="-mx-5 -my-6 h-full">{renderSidebarNav(true)}</div>
      </Offcanvas>
    </Tabs>
  );
}
