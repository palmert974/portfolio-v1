import { useEffect } from "react";

// Fades sections and project rows up as they scroll into view.
// Re-runs when the page changes (home vs case study). Skipped for reduced motion.
export default function useReveal(key) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const targets = document.querySelectorAll(".section, .project, .intro");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px" }
    );
    targets.forEach((el) => {
      el.classList.add("reveal");
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, [key]);
}
