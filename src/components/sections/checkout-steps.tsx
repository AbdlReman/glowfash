"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

import { STEPS, type CheckoutStep } from "@/data/checkout";

type CheckoutStepsProps = {
  current: CheckoutStep;
  className?: string;
};

export function CheckoutSteps({ current, className }: CheckoutStepsProps) {
  return (
    <ScrollReveal mode="fade" direction="bottom" delay={100}>
      <div className={cn( "flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-xs sm:text-sm mb-12", className )}>
        {STEPS.map((step, index) => (
          <span key={step.id} className="flex items-center gap-3 sm:gap-4">
            {index > 0 && <span className="text-dark/30">/</span>}
            {step.id === current ? (
              <span className="font-serif font-bold text-darker uppercase tracking-wider border-b-2 border-primary pb-1">
                {step.label}
              </span>
            ) : (
              <Link href={step.href} className="font-serif font-medium text-dark/50 hover:text-darker transition-colors uppercase tracking-wider">
                {step.label}
              </Link>
            )}
          </span>
        ))}
      </div>
    </ScrollReveal>
  );
}
