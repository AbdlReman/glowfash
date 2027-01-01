"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Cross, Search, ArrowRight } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PRODUCTS, getProductHref, isProductAvailable, sortStorefrontProducts, type Product } from "@/data/shop";
import ctaA from "@/images/cta-a.jpg";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalHeaderImage,
} from "@/components/ui/modal";

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  products?: Product[];
}

const POPULAR_SEARCHES = ["Diamond", "Pearl", "Gold", "Ring", "Earrings", "Chopard"];

const BROWSE_CATEGORIES = [
  { label: "Necklaces", cat: "necklaces" },
  { label: "Earrings", cat: "earrings" },
  { label: "Bracelets", cat: "bracelets" },
  { label: "Rings", cat: "rings" },
];

export default function SearchModal({ open, onClose, products = PRODUCTS }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (open) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    } else {
      setQuery("");
    }
  }, [open]);

  const searchResults = useMemo(() => {
    if (!query.trim()) return [];
    const tokens = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
    return sortStorefrontProducts(products.filter((p) => {
      const searchableText = `${p.name} ${p.category} ${p.brand} ${p.price}`.toLowerCase();
      return tokens.every((token) => searchableText.includes(token));
    }));
  }, [query, products]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onClose();
      router.push(`/shop?search=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <Modal open={open} onClose={onClose}>
      <ModalContent maxWidthClassName="max-w-3xl" className="max-h-[85vh]">
        <ModalHeaderImage src={ctaA} alt="Search Glowfash collection" title="Search Collection" imageClassName="brightness-75" headingClassName="text-white" onClose={onClose} />

        <ModalBody className="gap-6 overflow-y-auto">

          <form onSubmit={handleSearchSubmit} className="flex flex-col gap-1.5">
            <label htmlFor="search-modal-input" className="text-xs font-semibold text-darker uppercase tracking-wider">
              Search
            </label>
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 fill-dark/40 pointer-events-none" />
              <Input id="search-modal-input" ref={inputRef} type="text" placeholder="Search products, categories, or brands..." value={query} size="md" className="ps-10 lg:ps-10 pe-10" onChange={(e) => setQuery(e.target.value)}
              />
              {query && (
                <button type="button" onClick={() => setQuery("")}
                  className="absolute right-2 top-1/2 -translate-y-1/2 size-7 rounded-full bg-darker/10 hover:bg-danger text-darker hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Clear query"
                >
                  <Cross className="size-3 fill-current" />
                </button>
              )}
            </div>
          </form>

          {query.trim() ? (
            searchResults.length > 0 ? (
              <div className="flex flex-col gap-5">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-darker/10">
                  <span className="text-xs text-dark/50 uppercase font-bold tracking-wider">
                    Showing {Math.min(4, searchResults.length)} of {searchResults.length} Products
                  </span>
                  <Button type="button" link size="xs" className="font-bold inline-flex items-center gap-1" onClick={handleSearchSubmit}>
                    View All {searchResults.length} Results
                    <ArrowRight className="size-3 fill-current" />
                  </Button>
                </div>

                <div className="flex flex-col gap-4">
                  {searchResults.slice(0, 4).map((product) => (
                    <Link key={product.id} href={getProductHref(product)} onClick={onClose} className="flex items-center justify-between gap-4 transition-colors group cursor-pointer">
                      <div className="flex items-center gap-4 min-w-0">
                        <div className="relative size-14 sm:size-16 overflow-hidden bg-white border border-darker/10 shrink-0">
                          <Image src={product.image} fill alt={product.name} className="object-cover object-center group-hover:scale-105 transition-transform" />
                        </div>
                        <div className="flex flex-col gap-1 text-start min-w-0">
                          <h4 className="product-title text-sm sm:text-base font-medium text-darker group-hover:text-primary transition-colors truncate">
                            {product.name}
                          </h4>
                          <div className="flex items-center gap-2 text-xs text-dark/50 capitalize mt-0.5">
                            <span className="bg-primary/10 px-2 py-0.5 font-semibold text-darker text-[10px] uppercase">
                              {product.category}
                            </span>
                            <span>•</span>
                            <span>{product.brand}</span>
                            {!isProductAvailable(product) && (
                              <>
                                <span>•</span>
                                <span className="font-semibold text-darker uppercase">Out of stock</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col items-end shrink-0 gap-1">
                        <span className="font-bold text-sm sm:text-base text-darker">
                          {product.price}
                        </span>
                        <span className="text-[10px] font-bold text-primary uppercase tracking-wider group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-0.5">
                          View
                          <ArrowRight className="size-2.5 fill-current" />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>

                <Button type="button" full className="inline-flex items-center justify-center gap-2" onClick={handleSearchSubmit}>
                  View All {searchResults.length} Results in Shop
                  <ArrowRight className="size-3.5 fill-current" />
                </Button>
              </div>
            ) : (
              <div className="py-10 px-4 text-center bg-primary-lighter border border-primary/15 flex flex-col items-center gap-2">
                <p className="font-serif text-lg font-bold text-darker">
                  No products found for &ldquo;{query}&rdquo;
                </p>
                <p className="text-xs sm:text-sm text-dark/50 max-w-sm">
                  Try checking spelling or search for categories like &ldquo;Earrings&rdquo;,
                  &ldquo;Rings&rdquo;, or &ldquo;Necklaces&rdquo;.
                </p>
              </div>
            )
          ) : (
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-3">
                <h3 className="font-serif text-sm font-bold text-darker uppercase tracking-wider">
                  Popular Searches
                </h3>
                <div className="flex flex-wrap gap-2">
                  {POPULAR_SEARCHES.map((tag) => (
                    <Button key={tag} type="button" variant="outline-primary" size="md" pill onClick={() => setQuery(tag)}
                    >
                      {tag}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-3 border-t border-darker/10 pt-6">
                <h3 className="font-serif text-sm font-bold text-darker uppercase tracking-wider">
                  Browse Categories
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {BROWSE_CATEGORIES.map((item) => (
                    <Link key={item.cat} href={`/shop?category=${item.cat}`} onClick={onClose} className="p-3 bg-primary-lighter border border-primary/15 text-center font-serif font-bold text-sm text-darker hover:border-primary hover:bg-primary/10 transition-colors">
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}
        </ModalBody>
      </ModalContent>
    </Modal>
  );
}
