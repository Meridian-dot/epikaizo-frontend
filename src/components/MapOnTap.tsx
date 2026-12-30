"use client";

import { useState } from "react";
import { btn } from "@/components/ui";

// The Google map loads only when a guest asks for it, because Google sets its
// own cookies as soon as the map is on the page (see the privacy policy).
export function MapOnTap({ query }: { query: string }) {
  const [shown, setShown] = useState(false);
  return (
    <div className="flex min-h-[24rem] overflow-hidden rounded-[2rem] border-4 border-white bg-sand-deep shadow-lg">
      {shown ? (
        <iframe
          title="Map showing Epikaizo Guest House in Outapi"
          src={`https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`}
          className="min-h-[24rem] w-full"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div className="m-auto max-w-xs px-6 py-10 text-center">
          <p className="font-display text-2xl text-brown">See us on the map</p>
          <p className="mt-2 text-sm text-muted">
            The map comes from Google, which may set its own cookies.
          </p>
          <button
            type="button"
            onClick={() => setShown(true)}
            className={`${btn.outlineBrown} mt-5`}
          >
            Show the map
          </button>
        </div>
      )}
    </div>
  );
}
