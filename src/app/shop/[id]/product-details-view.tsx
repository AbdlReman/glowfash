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
  PRODUCTS,
  DEFAULT_PRODUCT_SPECS,
  RELATED_PRODUCTS,
  Product,
} from "@/data/shop";

interface ProductDetailsViewProps {
  productId: number;
}

const UNAVAILABLE_SIZES = new Set(["S", "M"]);

export default function ProductDetailsView({
  productId,
}: ProductDetailsViewProps) {
  const product: Product =
    PRODUCTS.find((p) => p.id === productId) || PRODUCTS[1];
  const specs = DEFAULT_PRODUCT_SPECS;

  const [selectedImageIndex, setSelectedImageIndex] = useState(1);
  const [selectedColor, setSelectedColor] = useState(specs.colors[0]);
  const [selectedSize, setSelectedSize] = useState("L");
  const [quantity, setQuantity] = useState(2);
  const [activeTab, setActiveTab] = useState("details");
  const [wishlisted, setWishlisted] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  const thumbnailImages = product.gallery;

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

  return (
    <div className="flex flex-col min-h-screen bg-white pt-24 md:pt-32 pb-16 md:pb-24">
      <div className="container">
        <div className="row gy-8 justify-between items-start">
          {/* Gallery */}
          <div className="column-12 lg:column-6">
            <ScrollReveal mode="fade" direction="bottom" delay={100} className="flex flex-col gap-6" >
              <div className="relative w-full aspect-square overflow-hidden bg-primary-lighter">
                <Image src={thumbnailImages[selectedImageIndex]} priority alt={product.name} className="object-cover object-center h-full w-full transition-opacity duration-300" />
              </div>

              <div className="flex items-center gap-2 sm:gap-3">
                <button type="button" onClick={handlePrevThumb} aria-label="Previous thumbnail" className="shrink-0 text-dark/40 hover:text-primary transition-colors cursor-pointer p-1">
                  <ChevronLeft className="size-6 fill-current" />
                </button>

                <div className="flex items-center justify-center gap-3 sm:gap-4.5 flex-1 overflow-hidden">
                  {thumbnailImages.map((img, idx) => {
                    const isSelected = selectedImageIndex === idx;
                    return (
                      <button key={idx} type="button" onClick={() => setSelectedImageIndex(idx)} className={cn("relative aspect-square w-30.5 p-1.25 overflow-hidden border transition-all cursor-pointer shrink", isSelected ? "border-primary" : "border-transparent")} >
                        <Image src={img} alt={`${product.name} view ${idx + 1}`} className="object-cover object-center h-full w-full" />
                      </button>
                    );
                  })}
                </div>

                <button type="button" onClick={handleNextThumb} aria-label="Next thumbnail" className="shrink-0 text-dark/40 hover:text-primary transition-colors cursor-pointer p-1">
                  <ChevronRight className="size-6 fill-current" />
                </button>
              </div>
            </ScrollReveal>
          </div>

          {/* Product info */}
          <div className="column-12 lg:column-6 text-start  2xl:column-5">
            <ScrollReveal mode="fade" direction="bottom" delay={200} className="flex flex-col 2xl:-ml-7" >
              <span className="text-sm font-semibold text-darker uppercase mb-2">
                {product.category}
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
                  <ColorSwatch colors={specs.colors} value={selectedColor} onChange={setSelectedColor} />
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-semibold text-darker w-28 shrink-0">
                    SKU:
                  </span>
                  <span className="text-dark/70">{specs.sku}</span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-semibold text-darker w-28 shrink-0">
                    Categories:
                  </span>
                  <span className="text-dark/70">{specs.categories}</span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-semibold text-darker w-28 shrink-0">
                    Brand:
                  </span>
                  <span className="text-dark/70">{specs.brand}</span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-semibold text-darker w-28 shrink-0">
                    Availability:
                  </span>
                  <span className="text-primary font-medium">
                    {specs.availability}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-semibold text-darker w-28 shrink-0">
                    Size:
                  </span>
                  <SizeSelector sizes={specs.sizes} value={selectedSize} unavailable={UNAVAILABLE_SIZES} onChange={setSelectedSize} />
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-semibold text-darker w-28 shrink-0">
                    Quantity:
                  </span>
                  <QuantityInput value={quantity} onChange={setQuantity} />
                </div>
              </div>

              {/* Price + CTAs */}
              <div className="bg-[#FCF8F2] p-5 sm:p-6 mb-6 flex flex-col gap-4">
                <div className="text-3xl sm:text-[2rem] font-semibold text-darker tracking-tight">
                  {specs.priceAmount}
                </div>

                <label className="flex items-start gap-2 text-xs text-dark/75 cursor-pointer self-start">
                  <PlusCircleFill className="size-3 fill-primary mt-0.5" />
                  <span className="inline-flex items-center gap-1.5 flex-wrap">
                    Add care plus service from{" "}
                    <strong className="text-darker font-semibold">
                      {specs.carePrice}
                    </strong>
                  </span>
                </label>

                <div className="flex flex-wrap items-center gap-3">
                  <Button type="button" size="md">
                    Buy Now
                  </Button>
                  <Button type="button" variant="outline-dark" size="md" >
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
                    {wishlisted ? "Added to Wish List" : "Add to Wish List"} (
                    {specs.wishlistAdds})
                  </span>
                </button>
              </div>

              <p className="text-sm text-body leading-relaxed mb-6">
                {specs.shortDesc}
              </p>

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
                  Reviews (242)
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
                    Contrary to popular belief, Lorem Ipsum is not simply random
                    text. It has roots in a piece of classical Latin literature
                    from 45 BC, making it over 2000 years old. Vivamus bibendum
                    magna Lorem ipsum dolor sit amet, consectetur adipiscing
                    elit. Contrary to popular roots in a piece of classical.
                  </p>
                  <p className="text-base text-body leading-relaxed max-w-4xl">
                    Must explain to you how all this mistaken idea of denouncing
                    pleasure and praising pain was born and I will give you a
                    complete account of the system, and expound.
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
                          ["Brand", specs.itemDetails.brand],
                          ["Product Code", specs.itemDetails.productCode],
                          ["Reference", specs.itemDetails.reference],
                          ["Type", specs.itemDetails.type],
                          ["Reward Points", String(specs.itemDetails.rewardPoints)],
                          ["Color", specs.itemDetails.color],
                          ["Condition", specs.itemDetails.condition],
                          ["Availability", specs.itemDetails.availability],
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
                      {specs.careInstructions}
                    </p>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="reviews" className="py-2 text-sm text-body text-start max-w-2xl">
                <p className="font-semibold text-darker mb-2">
                  Customer Reviews (242)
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
            {RELATED_PRODUCTS.map((item, index) => (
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
    </div>
  );
}
