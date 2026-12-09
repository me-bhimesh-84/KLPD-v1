import { useEffect } from "react";

/** Adds `is-in` to `[data-reveal]` elements once they enter the viewport. */
export function useReveal(reduced: boolean, enabled: boolean) {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (reduced) {
      elements.forEach((element) => element.classList.add("is-in"));
      return;
    }
    if (!enabled) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [reduced, enabled]);
}
