import type { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight, MoreH } from "@/components/icons";

export type PaginationItem =
  | { type: "page"; value: number }
  | { type: "ellipsis"; key: string };

function range(start: number, end: number) {
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
}

export function getPaginationItems(
  page: number,
  totalPages: number,
  siblingCount = 1
): PaginationItem[] {
  if (totalPages <= 0) return [];

  const totalPageNumbers = siblingCount * 2 + 5;

  if (totalPages <= totalPageNumbers) {
    return range(1, totalPages).map((value) => ({ type: "page", value }));
  }

  const leftSiblingIndex = Math.max(page - siblingCount, 1);
  const rightSiblingIndex = Math.min(page + siblingCount, totalPages);
  const showLeftEllipsis = leftSiblingIndex > 2;
  const showRightEllipsis = rightSiblingIndex < totalPages - 1;

  if (!showLeftEllipsis && showRightEllipsis) {
    const leftItemCount = 3 + 2 * siblingCount;
    return [
      ...range(1, leftItemCount).map((value) => ({ type: "page" as const, value })),
      { type: "ellipsis", key: "right" },
      { type: "page", value: totalPages },
    ];
  }

  if (showLeftEllipsis && !showRightEllipsis) {
    const rightItemCount = 3 + 2 * siblingCount;
    return [
      { type: "page", value: 1 },
      { type: "ellipsis", key: "left" },
      ...range(totalPages - rightItemCount + 1, totalPages).map((value) => ({
        type: "page" as const,
        value,
      })),
    ];
  }

  return [
    { type: "page", value: 1 },
    { type: "ellipsis", key: "left" },
    ...range(leftSiblingIndex, rightSiblingIndex).map((value) => ({
      type: "page" as const,
      value,
    })),
    { type: "ellipsis", key: "right" },
    { type: "page", value: totalPages },
  ];
}

export function paginate<T>(items: T[], page: number, perPage: number) {
  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / perPage) || 1);
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const start = (currentPage - 1) * perPage;
  const pageItems = items.slice(start, start + perPage);

  return {
    items: pageItems,
    page: currentPage,
    totalPages,
    from: pageItems.length === 0 ? 0 : start + 1,
    to: start + pageItems.length,
    total,
  };
}

const itemClassName = cn(
  "inline-flex size-9 shrink-0 items-center justify-center text-sm font-bold transition-colors",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
);

function PaginationControl({
  isActive = false,
  disabled = false,
  href,
  onClick,
  ariaLabel,
  children,
}: {
  isActive?: boolean;
  disabled?: boolean;
  href?: string;
  onClick?: () => void;
  ariaLabel?: string;
  children: ReactNode;
}) {
  const className = cn(
    itemClassName,
    isActive
      ? "bg-darker text-white"
      : "border border-darker/15 text-darker hover:border-primary hover:bg-primary",
    disabled && "pointer-events-none opacity-30",
    !isActive && !disabled && "cursor-pointer"
  );

  if (isActive) {
    return (
      <span className={className} aria-current="page" aria-label={ariaLabel}>
        {children}
      </span>
    );
  }

  if (href && !disabled) {
    return (
      <Link href={href} className={className} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" disabled={disabled} onClick={onClick} className={className} aria-label={ariaLabel}>
      {children}
    </button>
  );
}

export type PaginationProps = {
  page: number;
  totalPages: number;
  onPageChange?: (page: number) => void;
  getHref?: (page: number) => string;
  siblingCount?: number;
  className?: string;
};

export function Pagination({
  page,
  totalPages,
  onPageChange,
  getHref,
  siblingCount = 1,
  className,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const items = getPaginationItems(page, totalPages, siblingCount);
  const hrefFor = (target: number) => getHref?.(target);

  return (
    <nav aria-label="Pagination" className={cn("flex flex-wrap items-center justify-center gap-2", className)}>
      <PaginationControl disabled={page <= 1} href={hrefFor(page - 1)} onClick={() => onPageChange?.(page - 1)}
        ariaLabel="Previous page"
      >
        <ChevronLeft className="size-4 fill-current" />
      </PaginationControl>

      {items.map((item) =>
        item.type === "ellipsis" ? (
          <span key={item.key} className={cn(itemClassName, "border border-darker/15 text-darker")} aria-hidden="true">
            <MoreH className="size-4 fill-current" />
          </span>
        ) : (
          <PaginationControl key={item.value} isActive={item.value === page} href={hrefFor(item.value)} onClick={() => onPageChange?.(item.value)}
            ariaLabel={`Page ${item.value}`}
          >
            {item.value}
          </PaginationControl>
        )
      )}

      <PaginationControl
        disabled={page >= totalPages}
        href={hrefFor(page + 1)}
        onClick={() => onPageChange?.(page + 1)}
        ariaLabel="Next page"
      >
        <ChevronRight className="size-4 fill-current" />
      </PaginationControl>
    </nav>
  );
}
