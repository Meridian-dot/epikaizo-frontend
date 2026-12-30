"use client";

import { useOutapiTime } from "@/components/useOutapiTime";
import { seasonOn } from "@/content/seasons";

/** A greeting on special days (New Year, Valentine's, Independence, Christmas). */
export function SeasonStrip() {
  const now = useOutapiTime();
  const season = now ? seasonOn(now.date) : null;
  if (!season) return null;
  return (
    <div>
      <div
        aria-hidden="true"
        className="h-1.5"
        style={{ background: season.strip }}
      />
      <p className="bg-white py-1.5 text-center text-sm font-bold text-brown">
        {season.greeting}
      </p>
    </div>
  );
}
