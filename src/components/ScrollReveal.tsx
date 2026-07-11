import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const REVEAL_SELECTOR = ".reveal, [data-reveal]";

function observeElements(
  observer: IntersectionObserver,
  elements: Iterable<Element>,
  seen: WeakSet<Element>,
) {
  for (const element of elements) {
    if (seen.has(element)) continue;
    seen.add(element);
    observer.observe(element);
  }
}

export const ScrollReveal = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const seen = new WeakSet<Element>();
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const markVisible = (element: Element) => {
      element.classList.add("is-visible");
    };

    const prepareSection = (section: Element) => {
      if (section.querySelector(REVEAL_SELECTOR)) return;
      section.classList.add("scroll-reveal");
    };

    const prepareTargets = () => {
      const main = document.querySelector("main");
      if (!main) return [] as Element[];

      main.querySelectorAll("section").forEach(prepareSection);
      main.querySelectorAll("article > div").forEach((block) => {
        block.classList.add("scroll-reveal");
      });
      main.querySelectorAll(":scope > div").forEach((block) => {
        block.classList.add("scroll-reveal");
      });

      document.querySelectorAll("footer .container-x > div").forEach((block) => {
        block.classList.add("scroll-reveal");
      });

      return Array.from(
        document.querySelectorAll(`${REVEAL_SELECTOR}, .scroll-reveal`),
      );
    };

    const targets = prepareTargets();

    if (prefersReducedMotion) {
      targets.forEach(markVisible);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          markVisible(entry.target);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -48px 0px" },
    );

    observeElements(observer, targets, seen);

    return () => observer.disconnect();
  }, [pathname]);

  return null;
};
