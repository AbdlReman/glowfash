"use client";
import { useState, useEffect, useCallback, useRef, Fragment } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { cva } from "class-variance-authority";
import { Button } from "@/components/ui/button";
import { Overlay } from "@/components/ui/overlay";
import { useSetHeightRoot } from "@/hooks/useSetHeightRoot";
import { cn } from "@/lib/utils";

import { Search, ChevronDown, CartAlt } from "@/components/icons";
import { NAV_ITEMS } from "@/data/navbar";
import type { Product } from "@/data/shop";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import logo from "@/images/logo2x.png";
import AuthModal from "@/components/modals/auth-modal";
import CartModal from "@/components/modals/cart-modal";
import SearchModal from "@/components/modals/search-modal";

interface DropdownChild {
  label: string;
  href?: string;
  icon?: string;
  children?: DropdownChild[];
}
interface NavItem {
  label: string;
  href?: string;
  children?: DropdownChild[];
}
interface NavLinkProps {
  href: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  onClick?: () => void;
}


const linkStyle = cva(
  "relative flex items-center px-0 py-2 gap-1.25 justify-between font-serif text-xs xl:text-sm font-medium uppercase tracking-[0.14em] transition-all duration-200",
  {
    variants: {
      active: {
        true: "text-primary hover:text-primary-dark",
        false: "text-white hover:text-primary"
      }
    }
  }
);

const subLinkStyle = cva("flex items-center gap-3 px-3.5 py-2.5 font-serif text-xs font-medium uppercase tracking-[0.12em] transition-all duration-200", {
  variants: {
    active: {
      true: "bg-white/10 text-white ps-4",
      false: "text-white/75 hover:bg-white/8 hover:text-white hover:ps-4"
    }
  }
});

/* Helper functions to check active page status */
const isLinkActive = (href: string, pathname: string) => {
  if (href === "/") {
    return pathname === "/";
  }
  if (href.startsWith("/#") || href.startsWith("#")) {
    return false; // section links are not page active triggers
  }
  return pathname === href;
};

const isDropdownActive = (items: DropdownChild[], pathname: string): boolean => {
  return items.some((item) => {
    if (item.children) {
      return isDropdownActive(item.children, pathname);
    }
    return isLinkActive(item.href || "", pathname);
  });
};

const breakpoint_lg = "992px";

interface NestedSubmenuProps {
  label: string;
  icon?: string;
  items: DropdownChild[];
  onNavigate: () => void;
  align?: "left" | "right";
}

function NestedSubmenu({ label, icon, items, onNavigate, align = "right" }: NestedSubmenuProps) {
  const [desktopOpen, setDesktopOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);
  const pathname = usePathname();

  /* close on outside click (desktop) */
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (typeof window !== "undefined" && window.innerWidth < parseInt(breakpoint_lg)) return;
      if (ref.current && !ref.current.contains(e.target as Node)) setDesktopOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleMouseEnter = () => {
    if (typeof window !== "undefined" && window.innerWidth >= parseInt(breakpoint_lg)) {
      setDesktopOpen(true);
    }
  };

  const handleMouseLeave = () => {
    if (typeof window !== "undefined" && window.innerWidth >= parseInt(breakpoint_lg)) {
      setDesktopOpen(false);
    }
  };

  const active = isDropdownActive(items, pathname);

  /* pre-open mobile accordion if child is active, collapse when inactive */
  useEffect(() => {
    setMobileOpen(active);
  }, [active]);

  /* Reset desktop state on route change */
  useEffect(() => {
    setDesktopOpen(false);
  }, [pathname]);

  const desktopStyle = cva("hidden lg:block absolute top-0 w-48 transition-all duration-250 z-50", {
    variants: {
      open: {
        true: "opacity-100 scale-100 translate-x-0 pointer-events-auto",
        false: "opacity-0 scale-95 pointer-events-none"
      },
      align: {
        left: "left-full top-0 ps-1.5 origin-top-left",
        right: "right-full top-0 pe-1.5 origin-top-right"
      }
    },
    compoundVariants: [
      {
        open: false,
        align: "left",
        class: "-translate-x-2"
      },
      {
        open: false,
        align: "right",
        class: "translate-x-2"
      }
    ]
  });

  const mobileStyle = cva("lg:hidden overflow-hidden transition-all duration-300 ease-in-out", {
    variants: {
      open: {
        true: "max-h-125 opacity-100",
        false: "max-h-0 opacity-0"
      }
    }
  });

  const handleToggleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (typeof window !== "undefined" && window.innerWidth >= parseInt(breakpoint_lg)) {
      setDesktopOpen((v) => !v);
    } else {
      setMobileOpen((v) => !v);
    }
  };

  return (
    <li ref={ref} className="relative w-full" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      <button
        type="button"
        onClick={handleToggleClick}
        className={cn(subLinkStyle({ active: active || desktopOpen || mobileOpen }), "w-full justify-between cursor-pointer")}
        aria-expanded={desktopOpen || mobileOpen}
        aria-haspopup="true"
      >
        <span className="flex items-center gap-3">
          {label}
        </span>
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 fill-current transition-transform duration-300",
            mobileOpen ? "rotate-180" : "rotate-0",
            desktopOpen ? (align === "right" ? "lg:-rotate-90" : "lg:rotate-90") : (align === "right" ? "lg:rotate-90" : "lg:-rotate-90")
          )}
        />
      </button>
      <div className={desktopStyle({ open: desktopOpen, align })}>
        <div className="w-full border border-white/10 bg-dark/95 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,.5)]" role="menu" >
          <ul className="p-1.5 flex flex-col gap-0.5">
            {items.map((item) => {
              const childActive = isLinkActive(item.href || "", pathname);
              return (
                <li key={item.label}>
                  <Link href={item.href || "#"} role="menuitem" onClick={() => { setDesktopOpen(false); onNavigate(); }} className={subLinkStyle({ active: childActive })} >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      <div className={mobileStyle({ open: mobileOpen })} >
        <ul className="flex flex-col gap-0.5 ps-3.5 lg:ps-3 pb-1 pt-1">
          {items.map((item) => {
            const childActive = isLinkActive(item.href || "", pathname);
            return (
              <li key={item.label}>
                <Link href={item.href || "#"} onClick={() => { setMobileOpen(false); onNavigate(); }} className={subLinkStyle({ active: childActive })} >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </li>
  );
}

interface DropdownItemProps {
  label: string;
  items: DropdownChild[];
  onNavigate: () => void;
  align?: "left" | "right";
}

function DropdownItem({ label, items, onNavigate, align = "left" }: DropdownItemProps) {
  const [desktopOpen, setDesktopOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);
  const pathname = usePathname();

  /* close on outside click (desktop) */
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      // Only close on outside click in desktop view
      if (typeof window !== "undefined" && window.innerWidth < parseInt(breakpoint_lg)) {
        return;
      }
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setDesktopOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleMouseEnter = () => {
    if (typeof window !== "undefined" && window.innerWidth >= parseInt(breakpoint_lg)) {
      setDesktopOpen(true);
    }
  };

  const handleMouseLeave = () => {
    if (typeof window !== "undefined" && window.innerWidth >= parseInt(breakpoint_lg)) {
      setDesktopOpen(false);
    }
  };

  const active = isDropdownActive(items, pathname);

  /* pre-open mobile accordion if child is active, collapse when inactive */
  useEffect(() => {
    setMobileOpen(active);
  }, [active]);

  /* Reset desktop dropdown state on navigation / pathname change */
  useEffect(() => {
    setDesktopOpen(false);
  }, [pathname]);

  const desktopStyle = cva("hidden lg:block absolute top-full w-50 pt-3 transition-all duration-250", {
    variants: {
      open: {
        true: "opacity-100 scale-100 translate-y-0 pointer-events-auto",
        false: "opacity-0 scale-95 -translate-y-2 pointer-events-none"
      },
      align: {
        left: "start-0 origin-top-left",
        right: "end-0 origin-top-right"
      }
    },
  });

  const mobileStyle = cva("lg:hidden overflow-hidden transition-all duration-300 ease-in-out", {
    variants: {
      open: {
        true: "max-h-125 opacity-100",
        false: "max-h-0 opacity-0"
      }
    }
  });

  const handleToggleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (typeof window !== "undefined" && window.innerWidth >= parseInt(breakpoint_lg)) {
      setDesktopOpen((v) => !v);
    } else {
      setMobileOpen((v) => !v);
    }
  };

  return (
    <li ref={ref} className="relative" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      <a href="#" type="button" onClick={handleToggleClick} className={linkStyle({ active: active || desktopOpen || mobileOpen })} aria-expanded={desktopOpen || mobileOpen} aria-haspopup="true">
        <span className="flex-1 text-start lg:text-center">{label}</span>
        <ChevronDown className={cn("h-4 w-4 lg:h-3.5 lg:w-3.5 fill-current transition-transform duration-300", mobileOpen && "rotate-180 lg:rotate-0", desktopOpen && "lg:rotate-180")} />
      </a>
      <div className={desktopStyle({ open: desktopOpen, align })} >
        <div className="w-full border border-white/10 bg-dark/95 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,.5)]" role="menu" >
          <ul className="p-1.5 flex flex-col gap-0.5">
            {items.map((item) => {
              if (item.children) {
                return (
                  <NestedSubmenu key={item.label} label={item.label} icon={item.icon} items={item.children} onNavigate={onNavigate} align={align} />
                );
              }
              const childActive = isLinkActive(item.href || "", pathname);
              return (
                <li key={item.label}>
                  <Link href={item.href || "#"} role="menuitem" onClick={() => { setDesktopOpen(false); onNavigate(); }} className={subLinkStyle({ active: childActive })} >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      <div className={mobileStyle({ open: mobileOpen })}>
        <ul className="flex flex-col gap-0.5 lg:ps-3 pb-1 pt-1">
          {items.map((item) => {
            if (item.children) {
              return (
                <NestedSubmenu key={item.label} label={item.label} icon={item.icon} items={item.children} onNavigate={onNavigate} align={align} />
              );
            }
            const childActive = isLinkActive(item.href || "", pathname);
            return (
              <li key={item.label}>
                <Link href={item.href || "#"} onClick={() => { setMobileOpen(false); onNavigate(); }} className={subLinkStyle({ active: childActive })}  >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </li>
  );
}

function NavContent({ onNavigate, className }: { onNavigate: () => void; className?: string; }) {
  const pathname = usePathname();
  return (
    <ul className={className}>
      {NAV_ITEMS.map((item, index) => {
        if (item.children) {
          const isLast = index === NAV_ITEMS.length - 1;
          return (
            <DropdownItem key={item.label} label={item.label} items={item.children} onNavigate={onNavigate} align={isLast ? "right" : "left"} />
          );
        }
        const active = isLinkActive(item.href || "#", pathname);
        return (
          <li className="relative" key={item.label}>
            <Link href={item.href || "#"} onClick={onNavigate} className={linkStyle({ active })} >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function HamBurgerIcon({ open, setOpen, className }: { open: boolean; setOpen: (v: boolean) => void; className?: string }) {
  return (
    <button type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}
      className={cn("relative z-50 flex lg:hidden h-9 w-9 rounded-full flex-col items-center justify-center gap-1 transition-colors duration-200 bg-white/10", className)} >
      <span className={`block h-0.5 w-4.5 rounded-full bg-white transition-all duration-300 origin-center ${open ? "translate-y-1.75 rotate-45" : ""}`} />
      <span className={`block h-0.5 w-4.5 rounded-full bg-white transition-all duration-300 ${open ? "scale-x-0 opacity-0" : ""}`} />
      <span className={`block h-0.5 w-4.5 rounded-full bg-white transition-all duration-300 origin-center ${open ? "-translate-y-1.75 -rotate-45" : ""}`} />
    </button>
  );
}

/* ─────────────────────────────────────────────
   Menubar – top-level shell
   ───────────────────────────────────────────── */
export default function Menubar({ products }: { products?: Product[] }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [placeholderHeight, setPlaceholderHeight] = useState(0);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const menubarRef = useRef<HTMLDivElement>(null);
  const menubarInnerRef = useRef<HTMLDivElement>(null);

  /* scroll listener to trigger floating when scrolled down */
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 0);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  /* Keep placeholder height updated when unscrolled */
  useEffect(() => {
    if (!scrolled && menubarInnerRef.current) {
      setPlaceholderHeight(menubarInnerRef.current.offsetHeight);
    }
  }, [scrolled]);

  /* lock body scroll when drawer is open */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const closeMobile = useCallback(() => setMobileOpen(false), []);
  useSetHeightRoot(menubarRef, '--menubar-height');

  const menuBarStyle = cva(
    "absolute top-0 left-0 w-full z-50 transition-all duration-300",
  )

  const menuBarInnerStyle = cva(
    "z-50 transition-all duration-300 w-full",
    {
      variants: {
        scrolled: {
          true: "fixed top-0 left-0 right-0 w-full bg-darker/90 backdrop-blur-xl",
          false: "relative bg-transparent w-full"
        }
      }
    }
  )

  const drawerStyle = cva(
    "fixed top-0 start-0 z-60 flex h-full w-70 max-w-[85vw] flex-col bg-darker/90 backdrop-blur-2xl transition-transform duration-300 ease-in-out lg:hidden",
    {
      variants: {
        open: {
          true: "translate-x-0",
          false: "-translate-x-full"
        }
      }
    }
  )

  return (
    <>
      <div ref={menubarRef} className={menuBarStyle()}>
        <div ref={menubarInnerRef} className={menuBarInnerStyle({ scrolled })}>
          <ScrollReveal mode="fade">
            <div className="container">
              <div className="flex w-full items-center justify-between">
                <nav className="hidden lg:flex items-center w-1/3 py-5.5">
                  <NavContent className="flex items-center gap-6 xl:gap-8 text-white font-normal" onNavigate={closeMobile} />
                </nav>
                <div className="flex items-center justify-center w-auto lg:w-1/3">
                  <Link href="/" className="flex items-center gap-2.5 text-white hover:text-primary transition-all my-4" aria-label="Glowfash home">
                    <Image src={logo} alt="Glowfash" width={195} height={36} className="h-7 md:h-8 xl:h-9 w-auto" />
                  </Link>
                </div>
                <ul className="hidden lg:flex items-center gap-5 xl:gap-6 justify-end w-1/3">
                  <li>
                    <Link href="/wishlist" className="relative flex items-center gap-1.5 font-serif text-xs xl:text-sm font-medium uppercase tracking-[0.14em] text-white hover:text-primary transition-colors">
                      <span>Wishlist</span>
                      <span className="absolute -top-2 -inset-e-3 flex items-center justify-center size-4 text-[10px] font-bold rounded-full bg-primary text-darker leading-none pt-0.5">3</span>
                    </Link>
                  </li>
                  <li>
                    <button type="button" className="flex items-center gap-1.5 font-serif text-xs xl:text-sm font-medium uppercase tracking-[0.14em] text-white hover:text-primary transition-colors" onClick={() => {
                        setAuthMode("login");
                        setAuthOpen(true);
                      }} >
                      My account
                    </button>
                  </li>
                  <li className="flex gap-4">
                    <Button size="sm" type="button" pill onlyIcon aria-label="Search" icon={<Search />} onClick={() => setSearchOpen(true)}> </Button>
                    <Button size="sm" type="button" pill onlyIcon aria-label="Cart" icon={<CartAlt />} onClick={() => setCartOpen(true)}> </Button>
                  </li>
                </ul>
                <div className="flex lg:hidden items-center gap-3">
                  <Button size="sm" type="button" pill onlyIcon aria-label="Search" icon={<Search />} onClick={() => setSearchOpen(true)}> </Button>
                  <Button size="sm" type="button" pill onlyIcon aria-label="Cart" icon={<CartAlt />} onClick={() => setCartOpen(true)}> </Button>
                  <HamBurgerIcon className="" open={mobileOpen} setOpen={setMobileOpen} />
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
        {scrolled && <div style={{ height: placeholderHeight }} aria-hidden="true" />}
      </div>
      <Overlay className="lg:hidden z-51" open={mobileOpen} onClose={closeMobile} />
      <aside className={drawerStyle({ open: mobileOpen })} aria-hidden={!mobileOpen} >
        <nav className="px-6 pb-10 pt-16 flex flex-1 flex-col gap-8">
          <NavContent className="flex flex-col gap-x-4 gap-y-1 text-white font-normal" onNavigate={closeMobile} />
          <div className="h-px bg-white/10 my-2" />
          <div className="flex flex-col gap-4">
            <Link href="/wishlist" onClick={closeMobile} className="relative flex items-center gap-2 font-serif text-sm font-medium uppercase tracking-[0.14em] text-white hover:text-primary transition-colors">
              <span>Wishlist</span>
              <span className="flex items-center justify-center size-5 text-xs font-bold rounded-full bg-primary text-darker">3</span>
            </Link>
            <button type="button" className="flex items-center gap-1.5 font-serif text-sm font-medium uppercase tracking-[0.14em] text-white hover:text-primary transition-colors" onClick={() => {
                setAuthMode("login");
                setAuthOpen(true);
              }} >
              My account
            </button>
          </div>
        </nav>
      </aside>
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} products={products}
      />
      <AuthModal open={authOpen} initialMode={authMode} onClose={() => setAuthOpen(false)}
      />
      <CartModal open={cartOpen} onClose={() => setCartOpen(false)}
      />
    </>
  );
}
