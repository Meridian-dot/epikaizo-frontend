"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { trackVisit } from "@/lib/visits";

// Counts each page a guest opens, for the "Site visits" numbers on the admin
// dashboard. The first page of a visit is flagged as a new visit (remembered
// in sessionStorage, which is cleared when the tab closes). No cookies, and
// nothing about the guest is sent.
const KEY = "epk_visit";

export function VisitTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname) return;
    let newSession = false;
    try {
      newSession = !sessionStorage.getItem(KEY);
      sessionStorage.setItem(KEY, "1");
    } catch {
      // Private mode or storage blocked: still count the page view.
    }
    trackVisit(pathname, newSession).catch(() => {});
  }, [pathname]);

  return null;
}
