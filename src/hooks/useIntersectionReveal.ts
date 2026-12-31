"use client";

import { useState, useEffect, useRef, RefObject } from "react";

export interface UseIntersectionRevealOptions {
  threshold?: number | number[];
  rootMargin?: string;
  triggerOnce?: boolean;
}

/**
 * Reusable custom hook for detecting when an element enters the viewport.
 * Useful for triggering entrance scroll animations, counters, and reveals.
 * Immediately reveals elements already passed on page reload.
 */
export function useIntersectionReveal<T extends HTMLElement = HTMLElement>(
  options: UseIntersectionRevealOptions = {}
): { ref: RefObject<T | null>; isVisible: boolean; isOutOfScreenOnLoad: boolean } {
  const { threshold = 0.05, rootMargin = "0px", triggerOnce = true } = options;
  const ref = useRef<T>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isOutOfScreenOnLoad, setIsOutOfScreenOnLoad] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const rect = element.getBoundingClientRect();
    const viewportHeight = typeof window !== "undefined" ? (window.innerHeight || document.documentElement.clientHeight) : 0;
    const outOfScreen = rect.top >= viewportHeight || rect.bottom <= 0;
    setIsOutOfScreenOnLoad(outOfScreen);

    if (rect.bottom <= 0 || (rect.top < 0 && window.scrollY > 0)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (triggerOnce) observer.unobserve(entry.target);
        } else if (!triggerOnce) {
          setIsVisible(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
    };
  }, [threshold, rootMargin, triggerOnce]);

  return { ref, isVisible, isOutOfScreenOnLoad };
}
