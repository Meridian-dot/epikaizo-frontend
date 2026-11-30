"use client";

import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";

// Our signature pizza, cut out of its box. Each slice is a link to one part
// of the menu: hover (or tap) a slice and it lifts out of the pizza. The
// sections come from the menu on the dashboard, so the slices follow the
// owner's menu. With fewer sections than slices, neighbouring slices share
// a section; with more, the first eight sections get a slice.

const SIZE = 498; // the cut-out photo is 498 × 498 in these units
const CX = 246; // where the cuts meet in the photo
const CY = 246;
// The angles (degrees, clockwise from 3 o'clock) of the eight real cuts in
// the photo, so each link follows a real slice.
const CUTS = [-136, -100, -52, -8, 40, 85, 123, 172];

export type PizzaSlice = { name: string; href: string };

function point(deg: number, r: number) {
  const t = (deg * Math.PI) / 180;
  return `${(CX + Math.cos(t) * r).toFixed(1)} ${(CY + Math.sin(t) * r).toFixed(1)}`;
}

function wedge(from: number, to: number) {
  const span = to - from;
  return `M${CX} ${CY} L${point(from, 320)} A320 320 0 ${span > 180 ? 1 : 0} 1 ${point(to, 320)} Z`;
}

export function PizzaMenu({ slices }: { slices: PizzaSlice[] }) {
  const router = useRouter();
  const uid = useId().replace(/:/g, "");
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const [hint, setHint] = useState(false);

  // A one-time ripple through the slices when the pizza first comes into
  // view, so guests notice the slices are links.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHint(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const count = Math.min(slices.length, CUTS.length);
  const groups = Array.from({ length: count }, (_, g) => {
    const first = Math.round((g * CUTS.length) / count);
    const last = Math.round(((g + 1) * CUTS.length) / count);
    const from = CUTS[first];
    const to = last >= CUTS.length ? CUTS[0] + 360 : CUTS[last];
    const mid = ((from + to) / 2) * (Math.PI / 180);
    return {
      ...slices[g],
      path: wedge(from, to),
      dx: Math.cos(mid) * 16,
      dy: Math.sin(mid) * 16,
    };
  });

  const go = (e: React.MouseEvent, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    router.push(href);
  };

  const image = <image href="/images/pizza.webp" width={SIZE} height={SIZE} />;
  const lifted = (g: (typeof groups)[number]) =>
    ({
      "--dx": `${g.dx.toFixed(1)}px`,
      "--dy": `${g.dy.toFixed(1)}px`,
      transformOrigin: `${CX}px ${CY}px`,
    }) as React.CSSProperties;

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-md">
      <svg
        viewBox={`-20 -20 ${SIZE + 40} ${SIZE + 40}`}
        className="w-full overflow-visible drop-shadow-[0_24px_30px_rgba(0,0,0,0.45)]"
        role="group"
        aria-label="Our signature pizza. Each slice opens a part of the menu."
        onMouseLeave={() => setActive(null)}
      >
        <defs>
          {groups.map((g, i) => (
            <clipPath key={g.href + i} id={`${uid}-slice-${i}`}>
              <path d={g.path} />
            </clipPath>
          ))}
          <filter
            id={`${uid}-lift`}
            x="-20%"
            y="-20%"
            width="140%"
            height="140%"
          >
            <feDropShadow
              dx="0"
              dy="10"
              stdDeviation="9"
              floodColor="#000"
              floodOpacity="0.5"
            />
          </filter>
        </defs>

        {count === 0 ? (
          <a href="/restaurant" onClick={(e) => go(e, "/restaurant")}>
            {image}
          </a>
        ) : (
          groups.map((g, i) => (
            <a
              key={g.href + i}
              href={g.href}
              aria-label={`${g.name}: open this part of the menu`}
              onClick={(e) => go(e, g.href)}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              className="cursor-pointer outline-none"
            >
              <g
                clipPath={`url(#${uid}-slice-${i})`}
                style={{
                  ...lifted(g),
                  animationDelay: hint ? `${300 + i * 130}ms` : undefined,
                }}
                className={`transition-[opacity,transform] duration-300 ease-out ${
                  hint ? "animate-slice-hint" : ""
                } ${active === null ? "" : active === i ? "opacity-0" : "opacity-75"}`}
              >
                {image}
              </g>
            </a>
          ))
        )}

        {/* The lifted slice, drawn again on top so it sits above its
            neighbours. It ignores the pointer, so hover stays on the link. */}
        {active !== null && groups[active] && (
          <g
            key={active}
            aria-hidden="true"
            pointerEvents="none"
            filter={`url(#${uid}-lift)`}
          >
            <g className="animate-slice-lift" style={lifted(groups[active])}>
              <g clipPath={`url(#${uid}-slice-${active})`}>{image}</g>
            </g>
          </g>
        )}
      </svg>

      <p
        aria-live="polite"
        className="mx-auto mt-5 w-fit rounded-full bg-brown-deep px-5 py-2 text-center text-sm font-bold text-gold-light"
      >
        {active !== null && groups[active]
          ? `${groups[active].name} →`
          : "Tap a slice to open that part of the menu"}
      </p>
    </div>
  );
}
