"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

// Every new page opens at the top. Next.js keeps the scroll position when the
// new page is already in view, which left guests landing halfway down a page.
// Back and forward still return to where the guest was, and links to a spot
// on a page (like /about#bunker) still jump to that spot.
export function ScrollToTop() {
  const pathname = usePathname();
  const goingBack = useRef(false);
  const first = useRef(true);

  useEffect(() => {
    const onPop = () => {
      goingBack.current = true;
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (goingBack.current) {
      goingBack.current = false;
      return;
    }
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      return;
    }
    // A link to a spot on another page (like a pizza slice to a menu
    // section): the page may still be loading, so wait for the spot to
    // appear, then go to it.
    let frame = 0;
    const until = Date.now() + 8000;
    const seek = () => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ block: "start" });
        return;
      }
      if (Date.now() < until) frame = requestAnimationFrame(seek);
    };
    frame = requestAnimationFrame(seek);
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  return null;
}
