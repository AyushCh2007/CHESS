import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

// Mount inside Suspense so the grid is present when a lazy route finishes loading.
// Nothing starts hidden. A missing observer or a new filtered result stays visible.
export function PageMotion() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (
      !window.IntersectionObserver ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const observer = new IntersectionObserver(
      (entries) => {
        let order = 0;
        for (const { target, isIntersecting } of entries) {
          if (target.matches(".edition-feature")) {
            target.classList.toggle("offscreen", !isIntersecting);
            if (target.classList.contains("arrive")) continue;
          } else if (isIntersecting) observer.unobserve(target);
          if (!isIntersecting) continue;
          if (target.matches(":focus-within")) continue;
          target.style.setProperty("--delay", Math.min(order++, 3) * 45 + "ms");
          target.classList.add("arrive");
        }
      },
      { rootMargin: "0px 0px 20px" },
    );
    const targets = document.querySelectorAll(
      "main :is(.tiles > .card, .tile, .portraits > .card, .heading, .joinbox, .metrics > a, form.card, .section > .split, .batch > h2, .edition-feature, .society-story .split, .edition-index, .lab, .edition-links, .story-cover, .contact-address)",
    );
    targets.forEach((node) => observer.observe(node));
    return () => {
      observer.disconnect();
      targets.forEach((node) => node.classList.remove("arrive"));
    };
  }, [pathname]);
  return <div className="route-flash" key={pathname} aria-hidden="true" />;
}

// Leave vertical page scrolling and pinch zoom to the browser. Once enlarged,
// a photograph is a normal scrollable surface, including horizontal pans.
export function useSwipe(step, activate, zoomed = false) {
  const start = useRef(null),
    suppressClick = useRef(false);
  return {
    onPointerDown(e) {
      suppressClick.current = false;
      if (!e.isPrimary || e.pointerType === "mouse" || zoomed) {
        start.current = null;
        return;
      }
      start.current = { x: e.clientX, y: e.clientY };
      e.currentTarget.setPointerCapture(e.pointerId);
    },
    onPointerCancel() {
      start.current = null;
    },
    onPointerUp(e) {
      if (!start.current) return;
      const dx = e.clientX - start.current.x,
        dy = e.clientY - start.current.y;
      start.current = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > 1.5 * Math.abs(dy)) {
        suppressClick.current = true;
        step(dx < 0 ? 1 : -1);
      }
    },
    onClick(e) {
      if (!suppressClick.current || e.detail === 0) activate(e);
      suppressClick.current = false;
    },
  };
}
