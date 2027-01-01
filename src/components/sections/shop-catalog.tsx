"use client";

import { useState, useMemo, useEffect, useRef, useCallback, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";
import { DELAY_50, ScrollReveal, getDelayClass } from "@/components/ui/scroll-reveal";
import { Cross, Filter, Search } from "@/components/icons";
import {
  PRODUCTS,
  CATEGORY_FILTERS,
  BRAND_FILTERS,
  STOCK_FILTERS,
  isProductAvailable,
  sortStorefrontProducts,
  type Product,
} from "@/data/shop";
import CartModal from "@/components/modals/cart-modal";
import ProductCard from "@/components/cards/product-card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { RangeSlider } from "@/components/ui/slider";
import { Pagination, paginate } from "@/components/ui/pagination";
import { Offcanvas } from "@/components/ui/offcanvas";
import { Section, SectionContent } from "@/components/layout/section";

const ITEMS_PER_PAGE = 6;
const PRICE_MIN = 20;
const PRICE_MAX = 2000;

function SidebarHeading({ children }: { children: ReactNode }) {
  return (
    <h3 className="ftext-lg font-bold text-darker uppercase mb-4.5">
      {children}
    </h3>
  );
}

type FilterFieldsProps = {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedCategory: string;
  onCategoryChange: (id: string) => void;
  categoryCounts: Record<string, number>;
  priceRange: [number, number];
  onPriceChange: (value: [number, number]) => void;
  onPriceCommit: () => void;
  selectedBrands: string[];
  onBrandToggle: (brand: string) => void;
  selectedStock: string[];
  onStockToggle: (id: string) => void;
  stockCounts: Record<string, number>;
  showReset: boolean;
  onReset: () => void;
};

function FilterFields({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  categoryCounts,
  priceRange,
  onPriceChange,
  onPriceCommit,
  selectedBrands,
  onBrandToggle,
  selectedStock,
  onStockToggle,
  stockCounts,
  showReset,
  onReset,
}: FilterFieldsProps) {
  return (
    <div className="flex flex-col gap-8">
      <div className="relative w-full">
        <Input type="text" placeholder="Search keyword..." value={searchQuery} size="md" className="pr-9" onChange={(e) => onSearchChange(e.target.value)} />
        {searchQuery ? (
          <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-dark/40 hover:text-darker transition-colors cursor-pointer" aria-label="Clear search query" onClick={() => onSearchChange("")}
          >
            <Cross className="size-3.5 fill-current" />
          </button>
        ) : (
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 size-4 fill-dark/40 pointer-events-none" />
        )}
      </div>
      <div className="flex flex-col">
        <SidebarHeading>Categories</SidebarHeading>
        <ul className="flex flex-col gap-3.5">
          {CATEGORY_FILTERS.map((cat) => (
            <li key={cat.id}>
              <Checkbox checked={selectedCategory === cat.id} count={categoryCounts[cat.id] || 0} onCheckedChange={() => onCategoryChange(cat.id)}>
                {cat.label}
              </Checkbox>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-col">
        <SidebarHeading>Price</SidebarHeading>
        <RangeSlider min={PRICE_MIN} max={PRICE_MAX} step={50} value={priceRange} aria-label="Price range" onValueChange={(next) => onPriceChange([next[0], next[1]])} onValueCommitted={onPriceCommit} />
      </div>
      <div className="flex flex-col">
        <SidebarHeading>Brand</SidebarHeading>
        <ul className="flex flex-col gap-3.5">
          {BRAND_FILTERS.map((brand) => (
            <li key={brand}>
              <Checkbox checked={selectedBrands.includes(brand)} onCheckedChange={() => onBrandToggle(brand)}>
                {brand}
              </Checkbox>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-col">
        <SidebarHeading>Stock status</SidebarHeading>
        <ul className="flex flex-col gap-3.5">
          {STOCK_FILTERS.map((stock) => (
            <li key={stock.id}>
              <Checkbox checked={selectedStock.includes(stock.id)} count={stockCounts[stock.id] || 0} onCheckedChange={() => onStockToggle(stock.id)}>
                {stock.label}
              </Checkbox>
            </li>
          ))}
        </ul>
      </div>
      {showReset && (
        <Button type="button" full size="md" variant="outline-dark" onClick={onReset}>
          Reset All Filters
        </Button>
      )}
    </div>
  );
}

type ShopCatalogProps = {
  gap?: "default" | "top" | "bottom" | "none";
  className?: string;
  products?: Product[];
};

export default function ShopCatalog({ gap = "default", className, products = PRODUCTS }: ShopCatalogProps) {
  const searchParams = useSearchParams();
  const categoryQuery = searchParams.get("category");
  const searchQueryParam = searchParams.get("search");

  const [searchQuery, setSearchQuery] = useState<string>(searchQueryParam || "");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedStock, setSelectedStock] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([PRICE_MIN, PRICE_MAX]);
  const [sortBy, setSortBy] = useState<string>("default");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [wishlistIds, setWishlistIds] = useState<number[]>([]);
  const [cartOpen, setCartOpen] = useState<boolean>(false);
  const [filtersOpen, setFiltersOpen] = useState<boolean>(false);

  const gridRef = useRef<HTMLDivElement>(null);
  const closeFilters = useCallback(() => setFiltersOpen(false), []);

  // Sync search query & category state when URL params change
  useEffect(() => {
    if (categoryQuery) {
      setSelectedCategory(categoryQuery.toLowerCase());
      setCurrentPage(1);
    }
  }, [categoryQuery]);

  useEffect(() => {
    if (searchQueryParam !== null) {
      setSearchQuery(searchQueryParam);
      setCurrentPage(1);
    }
  }, [searchQueryParam]);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 992px)");
    const onChange = () => {
      if (media.matches) setFiltersOpen(false);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand)
        ? prev.filter((b) => b !== brand)
        : [...prev, brand]
    );
    setCurrentPage(1);
  };

  const toggleStock = (stockId: string) => {
    setSelectedStock((prev) =>
      prev.includes(stockId)
        ? prev.filter((s) => s !== stockId)
        : [...prev, stockId]
    );
    setCurrentPage(1);
  };

  const toggleWishlist = (productId: number) => {
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSelectedBrands([]);
    setSelectedStock([]);
    setPriceRange([PRICE_MIN, PRICE_MAX]);
    setSortBy("default");
    setCurrentPage(1);
  };

  // Dynamically compute category item counts based on search & other active filters
  const dynamicCategoryCounts = useMemo(() => {
    let base = [...products];

    if (searchQuery.trim()) {
      const tokens = searchQuery.toLowerCase().trim().split(/\s+/).filter(Boolean);
      base = base.filter((p) => {
        const searchableText = `${p.name} ${p.category} ${p.brand} ${p.price}`.toLowerCase();
        return tokens.every((token) => searchableText.includes(token));
      });
    }

    if (selectedBrands.length > 0) {
      base = base.filter((p) => selectedBrands.includes(p.brand));
    }

    if (selectedStock.length > 0) {
      base = base.filter((p) => {
        if (selectedStock.includes("instock") && isProductAvailable(p)) return true;
        if (selectedStock.includes("outofstock") && !isProductAvailable(p)) return true;
        return false;
      });
    }

    base = base.filter(
      (p) => p.numericPrice >= priceRange[0] && p.numericPrice <= priceRange[1]
    );

    const counts: Record<string, number> = {
      all: base.length,
    };

    base.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });

    return counts;
  }, [products, searchQuery, selectedBrands, selectedStock, priceRange]);

  // Combined Filtered & Sorted Products (Search + Category + Brand + Stock + Price)
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // 1. Search Query Filter (Multi-word token matching)
    if (searchQuery.trim()) {
      const tokens = searchQuery.toLowerCase().trim().split(/\s+/).filter(Boolean);
      result = result.filter((p) => {
        const searchableText = `${p.name} ${p.category} ${p.brand} ${p.price}`.toLowerCase();
        return tokens.every((token) => searchableText.includes(token));
      });
    }

    // 2. Category Filter
    if (selectedCategory !== "all") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // 3. Brand Filter
    if (selectedBrands.length > 0) {
      result = result.filter((p) => selectedBrands.includes(p.brand));
    }

    // 4. Stock Status Filter
    if (selectedStock.length > 0) {
      result = result.filter((p) => {
        if (selectedStock.includes("instock") && isProductAvailable(p)) return true;
        if (selectedStock.includes("outofstock") && !isProductAvailable(p)) return true;
        return false;
      });
    }

    // 5. Price Range Filter
    result = result.filter(
      (p) => p.numericPrice >= priceRange[0] && p.numericPrice <= priceRange[1]
    );

    // 6. Sorting
    switch (sortBy) {
      case "popularity":
        result.sort((a, b) => b.reviewsCount - a.reviewsCount);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "latest":
        result.sort((a, b) => b.id - a.id);
        break;
      case "price-low":
        result.sort((a, b) => a.numericPrice - b.numericPrice);
        break;
      case "price-high":
        result.sort((a, b) => b.numericPrice - a.numericPrice);
        break;
      default:
        break;
    }

    return sortStorefrontProducts(result);
  }, [products, searchQuery, selectedCategory, selectedBrands, selectedStock, priceRange, sortBy]);

  const {
    items: paginatedProducts,
    totalPages,
    from,
    to,
    total,
    page: safePage,
  } = useMemo(
    () => paginate(filteredProducts, currentPage, ITEMS_PER_PAGE),
    [filteredProducts, currentPage]
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const stockCounts = useMemo(() => ({
    instock: products.filter((product) => isProductAvailable(product)).length,
    outofstock: products.filter((product) => !isProductAvailable(product)).length,
  }), [products]);

  const isAnyFilterActive =
    searchQuery.trim() !== "" ||
    selectedCategory !== "all" ||
    selectedBrands.length > 0 ||
    selectedStock.length > 0 ||
    priceRange[0] > PRICE_MIN ||
    priceRange[1] < PRICE_MAX ||
    sortBy !== "default";

  const sidebarFilterCount =
    (searchQuery.trim() ? 1 : 0) +
    (selectedCategory !== "all" ? 1 : 0) +
    selectedBrands.length +
    selectedStock.length +
    (priceRange[0] > PRICE_MIN || priceRange[1] < PRICE_MAX ? 1 : 0);

  const filterFieldsProps: FilterFieldsProps = {
    searchQuery,
    onSearchChange: (value) => {
      setSearchQuery(value);
      setCurrentPage(1);
    },
    selectedCategory,
    onCategoryChange: (id) => {
      setSelectedCategory(id);
      setCurrentPage(1);
    },
    categoryCounts: dynamicCategoryCounts,
    priceRange,
    onPriceChange: setPriceRange,
    onPriceCommit: () => setCurrentPage(1),
    selectedBrands,
    onBrandToggle: toggleBrand,
    selectedStock,
    onStockToggle: toggleStock,
    stockCounts,
    showReset: isAnyFilterActive,
    onReset: resetFilters,
  };

  return (
    <>
      <Section gap={gap} className={cn("bg-white", className)}>
        <SectionContent>
          <div className="container" ref={gridRef}>
            <div className="row g-8 lg:g-12">
              <aside className="hidden lg:block column-12 lg:column-3">
                <ScrollReveal mode="fade" direction="bottom" delay={100}>
                  <FilterFields {...filterFieldsProps} />
                </ScrollReveal>
              </aside>
              <div className="column-12 lg:column-9">
                <ScrollReveal mode="fade" direction="bottom" delay={200}>
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-6 lg:mb-8">
                    <span className="text-base text-darker font-normal">
                      Showing {from}–{to} of {total} results
                    </span>
                    <div className="flex items-center gap-2 shrink-0">
                      <Button type="button" variant="outline-dark" size="md" onlyIcon className="lg:hidden gap-2 border-lighter text-body" icon={<Filter className="size-4 fill-current" />} iconPosition="left" aria-expanded={filtersOpen} aria-controls="shop-filters" onClick={() => setFiltersOpen(true)} />
                      <Select value={sortBy} size="md" full={false} onChange={(e) => { setSortBy(e.target.value); setCurrentPage(1); }}>
                        <option value="default">Default</option>
                        <option value="popularity">By popularity</option>
                        <option value="rating">By rating</option>
                        <option value="latest">Latest</option>
                        <option value="price-low">Low to High</option>
                        <option value="price-high">High to Low</option>
                      </Select>
                    </div>
                  </div>
                </ScrollReveal>
                {paginatedProducts.length > 0 ? (
                  <div className="row g-6">
                    {paginatedProducts.map((product, index) => (
                      <div key={product.id} className="column-12 sm:column-6 lg:column-4">
                        <ScrollReveal mode="fade" direction="bottom" className={cn("h-full", getDelayClass(index, DELAY_50, [4, 9]))}>
                          <ProductCard product={product} showReviews isWishlisted={wishlistIds.includes(product.id)} className="h-full" onToggleWishlist={toggleWishlist} onAddToCart={() => setCartOpen(true)} />
                        </ScrollReveal>
                      </div>
                    ))}
                  </div>
                ) : (
                  <ScrollReveal mode="fade" direction="bottom" delay={300}>
                    <div className="py-16 text-center text-dark/60 flex flex-col items-center gap-6 border border-darker/10 bg-white">
                      <p className="font-serif text-lg text-darker">No products match your active search & filters.</p>
                      <Button type="button" onClick={resetFilters}>
                        Clear All Filters
                      </Button>
                    </div>
                  </ScrollReveal>
                )}
                <Pagination page={safePage} totalPages={totalPages} className="mt-6 lg:mt-12" onPageChange={handlePageChange} />
              </div>
            </div>
          </div>
        </SectionContent>
      </Section>
      <Offcanvas id="shop-filters" open={filtersOpen} onClose={closeFilters} title="Filters" className="lg:hidden" overlayClassName="lg:hidden" footer={<Button type="button" full size="md" onClick={closeFilters}>
        Show {total} results
      </Button>
      }
      >
        <FilterFields {...filterFieldsProps} />
      </Offcanvas>
      <CartModal open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
