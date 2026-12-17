import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Sahifa almashganda ".reveal" elementlarini kuzatadi va ko'ringanda "in" qo'shadi.
// Watches ".reveal" elements on each page change and adds "in" when they scroll into view.
export default function useReveal() {
  const location = useLocation();

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal:not(.in)"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    // React chizib bo'lgach ishlatamiz / run after React has painted
    const t = window.setTimeout(() => els.forEach((el) => io.observe(el)), 30);
    return () => {
      window.clearTimeout(t);
      io.disconnect();
    };
  }, [location.pathname]);
}
