"use client";

import { useEffect, useRef } from "react";

/**
 * Hook that adds the `reveal--visible` class when the element
 * enters the viewport via IntersectionObserver.
 *
 * @param {Object} options
 * @param {number} [options.threshold=0.15] - Visibility threshold
 * @param {string} [options.rootMargin="0px 0px -40px 0px"]
 * @returns {React.RefObject}
 */
export function useReveal({ threshold = 0.15, rootMargin = "0px 0px -40px 0px" } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    /* Respect reduced-motion preference */
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      el.classList.add("reveal--visible");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("reveal--visible");
          observer.unobserve(el);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return ref;
}
