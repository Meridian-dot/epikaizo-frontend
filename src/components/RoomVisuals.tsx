// Small line drawings for rooms: amenity icons and bed layouts.
// The icon names match the admin dashboard's icon picker
// (epikaizo-backend web/components/admin/AmenityIcon.tsx): add new ones in both places.

const icons: Record<string, React.ReactNode> = {
  aircon: (
    <>
      <rect x="3" y="5" width="18" height="7" rx="2" />
      <path d="M7 15 c0 2 -1 3 -1 4 M12 15 v4 M17 15 c0 2 1 3 1 4" />
    </>
  ),
  tv: (
    <>
      <rect x="3" y="5" width="18" height="12" rx="2" />
      <path d="M8 21 h8" />
    </>
  ),
  fridge: (
    <>
      <rect x="6" y="3" width="12" height="18" rx="2" />
      <path d="M6 10 h12 M9 6 v2 M9 13 v3" />
    </>
  ),
  bath: (
    <>
      <path d="M4 12 h16 v3 a4 4 0 0 1 -4 4 H8 a4 4 0 0 1 -4 -4 z" />
      <path d="M6 12 V6 a2 2 0 0 1 4 0" />
    </>
  ),
  closet: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="1.5" />
      <path d="M12 3 v18 M10 11 v2 M14 11 v2" />
    </>
  ),
  kettle: (
    <>
      <path d="M6 19 h11 l-1.5 -9 h-8 z" />
      <path d="M17 12 c2.5 0 2.5 4 0 4 M9 10 V7 h5 v3" />
    </>
  ),
  balcony: (
    <>
      <path d="M3 12 h18 M5 12 v8 M9 12 v8 M15 12 v8 M19 12 v8 M3 20 h18" />
      <path d="M7 12 V5 h10 v7" />
    </>
  ),
  lounge: (
    <>
      <path d="M4 18 v-6 a2 2 0 0 1 4 0 v2 h8 v-2 a2 2 0 0 1 4 0 v6 z" />
      <path d="M7 10 V8 a2 2 0 0 1 2 -2 h6 a2 2 0 0 1 2 2 v2 M6 18 v2 M18 18 v2" />
    </>
  ),
  parking: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="3" />
      <path d="M10 16 V8 h3 a2.5 2.5 0 0 1 0 5 h-3" />
    </>
  ),
  wifi: (
    <>
      <path d="M3 9 a13 13 0 0 1 18 0 M6 12.5 a8.5 8.5 0 0 1 12 0 M9 16 a4 4 0 0 1 6 0" />
      <circle cx="12" cy="19" r="1" />
    </>
  ),
  fan: (
    <>
      <circle cx="12" cy="10" r="1.5" />
      <path d="M12 8.5 c0 -4 4 -5 4 -2 s-2.5 3.5 -4 3.5 M13.3 10.8 c3.5 2 2.5 6 0 4.5 s-1.3 -4 -1.3 -4.5 M10.7 10.8 c-3.5 2 -6.5 -1 -3.8 -2.5 s3.8 1.7 3.8 2.5 M12 12 v9 M9 21 h6" />
    </>
  ),
  microwave: (
    <>
      <rect x="3" y="6" width="18" height="12" rx="2" />
      <rect x="5.5" y="8.5" width="9" height="7" rx="1" />
      <path d="M17.5 9 v1 M17.5 12 v1 M17.5 15 v.5" />
    </>
  ),
  breakfast: (
    <>
      <path d="M4 10 h12 v3 a5 5 0 0 1 -5 5 h-2 a5 5 0 0 1 -5 -5 z M16 11 h1.5 a2 2 0 0 1 0 4 H15.5 M3 21 h14" />
      <path d="M8 7 c0 -1 1 -1 1 -2 M12 7 c0 -1 1 -1 1 -2" />
    </>
  ),
  shower: (
    <>
      <path d="M5 21 V6 a3 3 0 0 1 3 -3 h2 a3 3 0 0 1 3 3 v1 M10 7 h6" />
      <path d="M11 11 v1 M13 11 v1 M15 11 v1 M12 14 v1 M14 14 v1 M16 14 v1 M13 17 v1 M15 17 v1" />
    </>
  ),
  towel: (
    <path d="M6 4 h12 v15 a2 2 0 0 1 -2 2 H8 a2 2 0 0 1 -2 -2 z M6 8 h12 M6 16 h12" />
  ),
  hairdryer: (
    <>
      <path d="M4 9 a5 5 0 0 1 5 -5 h8 v8 h-8 a5 5 0 0 1 -5 -3 M13 12 l-1 9 h-3 l1 -9 M20 6 v4" />
      <circle cx="9" cy="8" r="1.5" />
    </>
  ),
  iron: (
    <path d="M3 17 h16 a2 2 0 0 0 2 -2 c0 -4 -3 -7 -7 -7 H8 M8 8 V6 h8 M3 17 c0 -4 3 -7 7 -7" />
  ),
  desk: (
    <>
      <path d="M3 9 h18 M5 9 v11 M19 9 v11 M13 9 v6 h6 M13 12 h6" />
      <path d="M7 9 V5 h4 v4" />
    </>
  ),
  safe: (
    <>
      <rect x="4" y="4" width="16" height="15" rx="2" />
      <circle cx="12" cy="11.5" r="3" />
      <path d="M12 8.5 v1 M6 19 v2 M18 19 v2" />
    </>
  ),
  laundry: (
    <>
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <circle cx="12" cy="13" r="4.5" />
      <path d="M7 6 h1 M10 6 h1" />
    </>
  ),
  pool: (
    <path d="M3 17 c2 -1.5 3 -1.5 4.5 0 s3 1.5 4.5 0 s3 -1.5 4.5 0 s2.5 1.5 4.5 0 M3 21 c2 -1.5 3 -1.5 4.5 0 s3 1.5 4.5 0 s3 -1.5 4.5 0 s2.5 1.5 4.5 0 M8 15 V5 a2 2 0 0 1 4 0 M14 15 V5 a2 2 0 0 1 4 0 M8 9 h6" />
  ),
  garden: (
    <path d="M12 21 v-9 M12 12 c-5 0 -7 -3 -7 -7 c4 0 7 2 7 7 M12 14 c4 0 6 -2 6 -5 c-3 0 -6 1.5 -6 5 M5 21 h14" />
  ),
  accessible: (
    <>
      <circle cx="11" cy="4" r="1.5" />
      <path d="M11 7 v6 h5 l2 5 M11 10 h4" />
      <path d="M8 11 a5 5 0 1 0 6.5 6.5" />
    </>
  ),
  "no-smoking": (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M5.6 5.6 l12.8 12.8 M7 13 h7 v2 H7 z M16 13 v2" />
    </>
  ),
};

// Older icon names (used by the API's seed data) that mean the same drawing.
const aliases: Record<string, string> = {
  snowflake: "aircon",
  coffee: "kettle",
  car: "parking",
};

export function AmenityIcon({ icon }: { icon: string | null }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="size-6 shrink-0 text-gold-deep"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {icons[aliases[icon ?? ""] ?? icon ?? ""] ?? (
        <circle cx="12" cy="12" r="4" />
      )}
    </svg>
  );
}

// The beds in a setup, worked out from its name: [width, pillows] each.
function bedsFor(setupName: string): [number, number][] {
  const name = setupName.toLowerCase();
  const single: [number, number] = [18, 1];
  const threeQuarter: [number, number] = [26, 1];
  const queen: [number, number] = [44, 2];
  if (name.includes("family"))
    return name.includes("queen") || name.includes("double")
      ? [queen, single]
      : [threeQuarter, threeQuarter, single];
  if (name.includes("twin")) return [threeQuarter, threeQuarter];
  if (name.includes("for two") || name.includes("couple")) return [[26, 2]];
  if (name.includes("queen")) return [[44, name.includes("single") ? 1 : 2]];
  if (name.includes("double")) return [queen];
  return [threeQuarter];
}

/** Bed layout for a setup, drawn to scale with each other. */
export function BedDiagram({
  setupName,
  className = "h-14 w-24",
}: {
  setupName: string;
  className?: string;
}) {
  const beds = bedsFor(setupName);
  const gap = 8;
  const width = beds.reduce((sum, [w]) => sum + w, 0) + gap * (beds.length - 1);
  const starts = beds.map(
    (_, i) =>
      (104 - width) / 2 +
      beds.slice(0, i).reduce((sum, [w]) => sum + w + gap, 0),
  );
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 104 64"
      className={`shrink-0 ${className}`}
    >
      {beds.map(([w, pillows], i) => (
        <g key={i}>
          <rect
            x={starts[i]}
            y="10"
            width={w}
            height="44"
            rx="4"
            fill="#faf5ec"
            stroke="#3e160c"
            strokeWidth="2"
          />
          {Array.from({ length: pillows }, (_, p) => (
            <rect
              key={p}
              x={starts[i] + 4 + (p * (w - 6)) / pillows}
              y="14"
              width={(w - 8) / pillows - (pillows > 1 ? 1 : 0)}
              height="9"
              rx="3"
              fill="#e8d8a6"
            />
          ))}
          <rect
            x={starts[i]}
            y="30"
            width={w}
            height="24"
            rx="4"
            fill="#b9942c"
            opacity="0.35"
          />
        </g>
      ))}
    </svg>
  );
}
