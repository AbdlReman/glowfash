"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { DELAY_50, ScrollReveal, getDelayClass } from "@/components/ui/scroll-reveal";
import { Button } from "@/components/ui/button";
import { ColorSwatch } from "@/components/ui/color-swatch";
import { SizeSelector } from "@/components/ui/size-selector";
import { QuantityInput } from "@/components/ui/quantity-input";
import ProductCard from "@/components/cards/product-card";
import CartModal from "@/components/modals/cart-modal";
import SizeGuideModal from "@/components/modals/size-guide-modal";
import {
  StarFill,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  FacebookCircle,
  TwitterRound,
  LinkedinRound,
  PinterestCircle,
  WhatsappRound,
  RedditRound,
  Pen,
  PlusCircleFill,
  HeartFill,
} from "@/components/icons";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLinkItem,
} from "@/components/ui/dropdown-menu";
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/components/ui/tabs";
import {
  RELATED_PRODUCTS,
  CARE_INSTRUCTIONS,
  formatCompareAtPrice,
  getProductAvailability,
  Product,
} from "@/data/shop";

interface ProductDetailsViewProps {
  product: Product;
  relatedProducts?: Product[];
}

function formatCategory(category: string) {
  return category
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export default function ProductDetailsView({
  product,
  relatedProducts = RELATED_PRODUCTS,
}: ProductDetailsViewProps) {
  const colorHexes = product.colors.map((color) => color.hex);
  const inStock = product.inStock && product.stock > 0;
  const variantLabels = product.variants?.map((variant) => variant.label) ?? [];
  const sizeOptions = variantLabels.length > 0 ? variantLabels : product.sizes;
  const optionLabel = product.optionLabel ?? "Size";
  const showSizeGuide = optionLabel !== "Letter" && optionLabel !== "Style";

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState(colorHexes[0]);
  const [selectedSize, setSelectedSize] = useState(sizeOptions[0]);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("details");
  const [wishlisted, setWishlisted] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  const thumbnailImages = product.gallery.length > 0 ? product.gallery : [product.image];
  const selectedColorName =
    product.colors.find((color) => color.hex === selectedColor)?.name ??
    product.colors[0]?.name ??
    "";
  const selectedImage = thumbnailImages[selectedImageIndex] ?? product.image;

  const handlePrevThumb = () => {
    setSelectedImageIndex((prev) =>
      prev === 0 ? thumbnailImages.length - 1 : prev - 1
    );
  };

  const handleNextThumb = () => {
    setSelectedImageIndex((prev) =>
      prev === thumbnailImages.length - 1 ? 0 : prev + 1
    );
  };

  const handlePurchase = () => {
    if (!inStock) return;
    setCartOpen(true);
  };

  return (
    <div className="flex flex-col min-h-screen bg-white pt-24 md:pt-32 pb-16 md:pb-24">
      <div className="container">
        <div className="row gy-8 justify-between items-start">
          {/* Gallery */}
          <div className="column-12 lg:column-6">
            <ScrollReveal mode="fade" direction="bottom" delay={100} className="flex flex-col gap-6" >
              <div className="relative w-full aspect-square overflow-hidden bg-primary-lighter">
                <Image src={selectedImage} fill priority alt={product.name} className="object-cover object-center h-full w-full transition-opacity duration-300" />
              </div>

              {thumbnailImages.length > 1 && (
                <div className="flex items-center gap-2 sm:gap-3">
                  <button type="button" onClick={handlePrevThumb} aria-label="Previous thumbnail" className="shrink-0 text-dark/40 hover:text-primary transition-colors cursor-pointer p-1">
                    <ChevronLeft className="size-6 fill-current" />
                  </button>

                  <div className="flex items-center justify-center gap-3 sm:gap-4.5 flex-1 overflow-hidden">
                    {thumbnailImages.map((img, idx) => {
                      const isSelected = selectedImageIndex === idx;
                      return (
                        <button key={idx} type="button" onClick={() => setSelectedImageIndex(idx)} className={cn("relative aspect-square w-30.5 p-1.25 overflow-hidden border transition-all cursor-pointer shrink", isSelected ? "border-primary" : "border-transparent")} >
                          <Image src={img} fill alt={`${product.name} view ${idx + 1}`} className="object-cover object-center h-full w-full" />
                        </button>
                      );
                    })}
                  </div>

                  <button type="button" onClick={handleNextThumb} aria-label="Next thumbnail" className="shrink-0 text-dark/40 hover:text-primary transition-colors cursor-pointer p-1">
                    <ChevronRight className="size-6 fill-current" />
                  </button>
                </div>
              )}
            </ScrollReveal>
          </div>

          {/* Product info */}
          <div className="column-12 lg:column-6 text-start  2xl:column-5">
            <ScrollReveal mode="fade" direction="bottom" delay={200} className="flex flex-col 2xl:-ml-7" >
              <span className="text-sm font-semibold text-darker uppercase mb-2">
                {formatCategory(product.category)}
              </span>
              <h1 className="product-title text-2xl sm:text-3xl font-semibold text-darker leading-tight mb-3">
                {product.name}
              </h1>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-6 lg:mb-9 pt-4 border-t border-lighter">
                <div className="flex items-center gap-1.5">
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <StarFill key={i} className={cn("size-3.5", i < product.rating ? "fill-primary" : "fill-darker/15")} />
                    ))}
                  </div>
                  <span className="text-xs text-dark/55 font-medium">
                    ({product.reviewsCount} Reviews)
                  </span>
                </div>
                <button type="button" onClick={() => setActiveTab("reviews")}
                  className="text-xs font-medium text-darker hover:text-primary transition-colors cursor-pointer inline-flex items-center gap-1.5"
                >
                  <Pen className="size-3 fill-current" />
                  <span>Write A Review</span>
                </button>
              </div>

              <div className="flex flex-col gap-3.5 text-sm mb-6 lg:mb-9">
                <div className="flex items-center gap-3">
                  <span className="font-semibold text-darker w-28 shrink-0">
                    Color:
                  </span>
                  <div className="flex items-center gap-3">
                    <ColorSwatch colors={colorHexes} value={selectedColor} onChange={setSelectedColor} />
                    <span className="text-dark/70">{selectedColorName}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-semibold text-darker w-28 shrink-0">
                    SKU:
                  </span>
                  <span className="text-dark/70">{product.sku}</span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-semibold text-darker w-28 shrink-0">
                    Categories:
                  </span>
                  <span className="text-dark/70">{formatCategory(product.category)}</span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-semibold text-darker w-28 shrink-0">
                    Brand:
                  </span>
                  <span className="text-dark/70">{product.brand}</span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-semibold text-darker w-28 shrink-0">
                    Availability:
                  </span>
                  <span className={cn("font-medium", inStock ? "text-primary" : "text-danger")}>
                    {getProductAvailability(product)}
                  </span>
                </div>

                {product.shipsIn ? (
                  <div className="flex items-center gap-3">
                    <span className="font-semibold text-darker w-28 shrink-0">
                      Shipping:
                    </span>
                    <span className="text-dark/70">{product.shipsIn}</span>
                  </div>
                ) : null}

                <div className="flex items-start gap-3">
                  <span className="font-semibold text-darker w-28 shrink-0 pt-1.5">
                    {optionLabel}:
                  </span>
                  <div className="flex flex-col gap-2">
                    <SizeSelector sizes={sizeOptions} value={selectedSize} onChange={setSelectedSize} label={optionLabel} />
                    {showSizeGuide ? (
                      <button
                        type="button"
                        onClick={() => setSizeGuideOpen(true)}
                        className="text-xs font-medium text-darker hover:text-primary transition-colors cursor-pointer self-start underline underline-offset-4"
                      >
                        Size Guide
                      </button>
                    ) : null}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-semibold text-darker w-28 shrink-0">
                    Quantity:
                  </span>
                  <QuantityInput
                    value={quantity}
                    onChange={setQuantity}
                    max={Math.max(product.stock, 1)}
                  />
                </div>
              </div>

              {/* Price + CTAs */}
              <div className="bg-[#FCF8F2] p-5 sm:p-6 mb-6 flex flex-col gap-4">
                <div className="flex items-baseline gap-3">
                  <div className="text-3xl sm:text-[2rem] font-semibold text-darker tracking-tight">
                    {product.price}
                  </div>
                  {formatCompareAtPrice(product) && (
                    <span className="text-lg text-dark/40 line-through">
                      {formatCompareAtPrice(product)}
                    </span>
                  )}
                </div>

                <label className="flex items-start gap-2 text-xs text-dark/75 cursor-pointer self-start">
                  <PlusCircleFill className="size-3 fill-primary mt-0.5" />
                  <span className="inline-flex items-center gap-1.5 flex-wrap">
                    Add care plus service from{" "}
                    <strong className="text-darker font-semibold">
                      $8.00
                    </strong>
                  </span>
                </label>

                <div className="flex flex-wrap items-center gap-3">
                  <Button type="button" size="md" disabled={!inStock} onClick={handlePurchase}>
                    Buy Now
                  </Button>
                  <Button type="button" variant="outline-dark" size="md" disabled={!inStock} onClick={handlePurchase}>
                    Add To Cart
                  </Button>
                </div>

                <button type="button" onClick={() => setWishlisted((w) => !w)}
                  className={cn(
                    "text-xs font-medium transition-colors inline-flex items-center gap-2 cursor-pointer self-start",
                    wishlisted
                      ? "text-primary"
                      : "text-darker/80 hover:text-primary"
                  )}
                >
                  <HeartFill className={cn("size-3.5", wishlisted ? "fill-primary" : "fill-current")} />
                  <span>
                    {wishlisted ? "Added to Wish List" : "Add to Wish List"}
                  </span>
                </button>
              </div>

              <p className="text-sm text-body leading-relaxed mb-3">
                {product.shortDesc}
              </p>
              {product.material && (
                <p className="text-sm text-darker font-medium mb-6">
                  Material: {product.material}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-dark/60 border-t border-darker/10 pt-5">
                <span className="font-semibold text-darker tracking-[0.14em] uppercase">
                  Share
                </span>
                <span className="text-darker/20" aria-hidden>
                  |
                </span>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-primary transition-colors">
                  <FacebookCircle className="size-4 fill-current" />
                  <span>120</span>
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-primary transition-colors">
                  <TwitterRound className="size-4 fill-current" />
                  <span>70</span>
                </a>
                <DropdownMenu>
                  <DropdownMenuTrigger className="group/more inline-flex items-center gap-1 hover:text-primary transition-colors cursor-pointer data-popup-open:text-primary">
                    <span>More</span>
                    <ChevronDown className="size-3 fill-current transition-transform group-data-popup-open/more:rotate-180" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" sideOffset={10}>
                    <DropdownMenuLinkItem href="https://pinterest.com" target="_blank" rel="noopener noreferrer">
                      <PinterestCircle className="size-4 fill-current" />
                      <span>Pinterest</span>
                    </DropdownMenuLinkItem>
                    <DropdownMenuLinkItem href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                      <LinkedinRound className="size-4 fill-current" />
                      <span>LinkedIn</span>
                    </DropdownMenuLinkItem>
                    <DropdownMenuLinkItem href="https://wa.me" target="_blank" rel="noopener noreferrer">
                      <WhatsappRound className="size-4 fill-current" />
                      <span>WhatsApp</span>
                    </DropdownMenuLinkItem>
                    <DropdownMenuLinkItem href="https://reddit.com" target="_blank" rel="noopener noreferrer">
                      <RedditRound className="size-4 fill-current" />
                      <span>Reddit</span>
                    </DropdownMenuLinkItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-14 md:mt-16 pt-10">
          <ScrollReveal mode="fade" direction="bottom" delay={100}>
            <Tabs value={activeTab} orientation="horizontal" className="gap-6" onValueChange={setActiveTab}>
              <TabsList variant="product" aria-label="Product information">
                <TabsTrigger variant="product" value="details">
                  Product Details
                </TabsTrigger>
                <TabsTrigger variant="product" value="reviews">
                  Reviews ({product.reviewsCount})
                </TabsTrigger>
                <TabsTrigger variant="product" value="shipping">
                  Shipping & Payment
                </TabsTrigger>
              </TabsList>

              <TabsContent value="details" className="flex flex-col gap-8 text-start">
                <div className="flex flex-col gap-3">
                  <h3 className="text-base md:text-lg lg:text-2xl font-bold text-darker uppercase">
                    Product Description
                  </h3>
                  <p className="text-base text-body leading-relaxed max-w-4xl">
                    {product.description}
                  </p>
                </div>

                <div className="row g-8 pt-6">
                  <div className="column-12 md:column-6 xl:column-4">
                    <h4 className="font-serif text-lg lg:text-xl font-bold text-darker uppercase mb-5">
                      Item Details
                    </h4>
                    <dl className="grid grid-cols-2 gap-x-6 gap-y-3 text-base">
                      {(
                        [
                          ["Brand", product.brand],
                          ["Product Code", product.sku],
                          ["Reference", product.sku],
                          ["Type", formatCategory(product.category)],
                          ...(product.material ? ([["Material", product.material]] as const) : []),
                          ["Color", product.colors.map((color) => color.name).join(", ")],
                          ["Condition", "New"],
                          ["Availability", getProductAvailability(product)],
                        ] as const
                      ).map(([label, value]) => (
                        <div key={label} className="contents">
                          <dt className="font-normal text-darker">{label}:</dt>
                          <dd className="text-body">{value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <div className="column-12 md:column-6 xl:column-4">
                    <h4 className="font-serif text-lg lg:text-xl font-bold text-darker uppercase mb-5">
                      Care & Instructions
                    </h4>
                    <p className="text-sm md:text-base text-body leading-relaxed max-w-md">
                      {CARE_INSTRUCTIONS}
                    </p>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="reviews" className="py-2 text-sm text-body text-start max-w-2xl">
                <p className="font-semibold text-darker mb-2">
                  Customer Reviews ({product.reviewsCount})
                </p>
                <p>
                  Verified buyers praise the craftsmanship, luminous finish, and
                  how effortlessly these pieces elevate everyday and evening
                  looks.
                </p>
              </TabsContent>

              <TabsContent value="shipping" className="py-2 text-sm text-body text-start max-w-2xl">
                <p className="font-semibold text-darker mb-2">
                  Shipping & Returns
                </p>
                <p>
                  {product.shipsIn ? `${product.shipsIn}. ` : ""}
                  Free standard express shipping on all orders above $200.
                  Hassle-free returns within 30 days of delivery.
                </p>
              </TabsContent>
            </Tabs>
          </ScrollReveal>
        </div>

        {/* Related */}
        <div className="mt-16 md:mt-20 pt-12">
          <ScrollReveal mode="fade" direction="bottom" delay={100} className="mb-8 md:mb-10">
            <h2 className="font-serif text-2xl md:text-3xl font-semibold text-darker">
              Related Products
            </h2>
          </ScrollReveal>

          <div className="row g-6">
            {relatedProducts.map((item, index) => (
              <div key={item.id} className="column-12 sm:column-6 lg:column-3">
                <ScrollReveal mode="fade" direction="bottom" className={getDelayClass(index, DELAY_50, [3, -1])}>
                  <ProductCard product={item} showReviews onAddToCart={() => setCartOpen(true)}
                    className="h-full"
                  />
                </ScrollReveal>
              </div>
            ))}
          </div>
        </div>
      </div>

      <CartModal open={cartOpen} onClose={() => setCartOpen(false)} />
      <SizeGuideModal
        open={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
        category={product.category}
      />
    </div>
  );
}
