"use client";

import { useRef } from "react";
import { Photo } from "@/components/Photo";
import type { Photo as PhotoType } from "@/lib/types";

// A row of photos to swipe or scroll sideways, with arrows for a mouse.
export function PhotoStrip({
  photos,
  label,
}: {
  photos: PhotoType[];
  label: string;
}) {
  const row = useRef<HTMLUListElement>(null);
  const move = (way: 1 | -1) => {
    const el = row.current;
    if (!el) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({
      left: way * el.clientWidth * 0.8,
      behavior: calm ? "auto" : "smooth",
    });
  };
  const arrow =
    "absolute top-1/2 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-xl font-bold text-brown shadow-lg hover:bg-gold-light md:flex";
  return (
    <div className="relative">
      <ul
        ref={row}
        aria-label={label}
        tabIndex={0}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4"
      >
        {photos.map((photo) => (
          <li
            key={photo.id}
            className="w-[85%] shrink-0 snap-start sm:w-[60%] lg:w-[46%]"
          >
            <Photo
              photo={photo}
              label={photo.alt}
              className="aspect-[4/3] rounded-xl"
              sizes="(min-width: 1024px) 46vw, 85vw"
            />
            {photo.alt && (
              <p className="mt-2 text-sm text-muted">{photo.alt}</p>
            )}
          </li>
        ))}
      </ul>
      {photos.length > 2 && (
        <>
          <button
            type="button"
            aria-label="Previous photos"
            onClick={() => move(-1)}
            className={`${arrow} left-3`}
          >
            ←
          </button>
          <button
            type="button"
            aria-label="More photos"
            onClick={() => move(1)}
            className={`${arrow} right-3`}
          >
            →
          </button>
        </>
      )}
    </div>
  );
}
