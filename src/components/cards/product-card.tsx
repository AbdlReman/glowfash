"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Heart, CartAlt, Eye, StarFill } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { formatCompareAtPrice, getProductHref, isProductAvailable, type Product } from "@/data/shop";

export interface ProductCardProps {
  product: Product;
  /** Controlled wishlist state. Omit for internal toggle state. */
  isWishlisted?: boolean;
  /** Controlled wishlist handler. Required when `isWishlisted` is set. */
  onToggleWishlist?: (productId: number) => void;
  onAddToCart?: () => void;
  showReviews?: boolean;
  className?: string;
}

export default function ProductCard({
  product,
  isWishlisted: isWishlistedProp,
  onToggleWishlist,
  onAddToCart,
  showReviews = false,
  className,
}: ProductCardProps) {
  const [internalWishlisted, setInternalWishlisted] = useState(false);
  const isControlled = isWishlistedProp !== undefined;
  const isWishlisted = isControlled ? isWishlistedProp : internalWishlisted;
  const available = isProductAvailable(product);

  const handleToggleWishlist = () => {
    if (isControlled) {
      onToggleWishlist?.(product.id);
      return;
    }

    setInternalWishlisted((prev) => !prev);
  };

  return (
    <div className={cn("group flex flex-col bg-white overflow-hidden border border-lighter transition-all duration-300 h-full", className)} >
      <div className="relative">
        <Link href={getProductHref(product)} className="relative w-full aspect-square overflow-hidden block" >
          <Image src={product.image} fill alt={product.name} className="object-cover object-center group-hover:scale-105 transition-transform duration-500" />
        </Link>
        {!available && (
          <span className="absolute top-3 left-3 z-20 bg-darker text-white text-[11px] font-semibold uppercase tracking-wide px-2 py-1">
            Out of stock
          </span>
        )}
        <ul className="absolute inset-x-0 bottom-3 flex items-center justify-center gap-3 z-10 [@media(hover:hover)]:inset-0 [@media(hover:hover)]:bottom-0 [@media(hover:hover)]:bg-black/30 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:pointer-events-none [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-hover:pointer-events-auto transition-opacity duration-300">
          <li>
            <Button variant="light" pill size="sm" onlyIcon aria-label="View" icon={<Eye />} nativeButton={false} render={<Link href={getProductHref(product)} />} />
          </li>
          <li>
            <Button active={isWishlisted} variant="light" pill size="sm" onlyIcon aria-label="Add to Wishlist" icon={<Heart />} onClick={handleToggleWishlist} />
          </li>
          <li>
            <Button variant="light" pill size="sm" onlyIcon aria-label="Add to Cart" icon={<CartAlt />} onClick={onAddToCart} disabled={!available} />
          </li>
        </ul>
      </div>
      <div className="p-6 lg:p-4 xl:p-6">
        <Link href={getProductHref(product)} className="product-title text-base lg:text-lg font-medium leading-relaxed text-darker group-hover:text-primary transition-colors mb-2 block" >
          {product.name}
        </Link>
        {showReviews && (
          <div className="flex items-center gap-1 mb-2">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <StarFill key={i} className={cn("size-3", i < product.rating ? "fill-primary" : "fill-darker/20")} />
              ))}
            </div>
            <span className="text-[11px] text-dark/50 font-medium ml-1">
              ({product.reviewsCount} Reviews)
            </span>
          </div>
        )}
        <div className="flex items-baseline gap-2">
          <div className="text-base lg:text-lg leading-relaxed font-semibold text-darker">
            {product.price}
          </div>
          {formatCompareAtPrice(product) && (
            <span className="text-sm text-dark/40 line-through">
              {formatCompareAtPrice(product)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
