import Link from "next/link";
import { BedDiagram } from "@/components/RoomVisuals";
import { formatMoneyShort, setupTitle } from "@/lib/format";
import type { Room, RoomSetup } from "@/lib/types";

// Every way to book a room, most popular first (the client's order): double
// standard, single standard, family, compact single, then the rest.
const order: [slug: string, words: RegExp][] = [
  ["standard", /double/i],
  ["standard", /single, queen/i],
  ["family", /^family, queen/i],
  ["bunker", /single/i],
  ["standard", /twin/i],
];

function rank(room: Room, setup: RoomSetup) {
  const i = order.findIndex(
    ([slug, words]) => room.slug.includes(slug) && words.test(setup.name),
  );
  return i === -1 ? order.length : i;
}

export function PopularSetups({ rooms }: { rooms: Room[] }) {
  const all = rooms
    .flatMap((room) =>
      room.setups
        .filter((s) => s.isActive && !s.onRequestOnly)
        .map((setup) => ({ room, setup })),
    )
    .sort(
      (a, b) =>
        rank(a.room, a.setup) - rank(b.room, b.setup) ||
        a.room.sortOrder - b.room.sortOrder ||
        a.setup.sortOrder - b.setup.sortOrder,
    );
  return (
    <ol className="mt-8 grid gap-3 md:grid-cols-2">
      {all.map(({ room, setup }) => (
        <li key={setup.id}>
          <Link
            href={`/book/room?room=${room.slug}&setup=${setup.id}`}
            className="group flex h-full items-center gap-4 rounded-2xl border-2 border-line bg-white p-3 pr-5 transition-colors hover:border-gold hover:bg-sand"
          >
            <BedDiagram setupName={setup.name} className="h-12 w-20" />
            <span className="min-w-0 flex-1">
              <span className="block font-bold text-brown">
                {setupTitle(room.name, setup.name)}
              </span>
              <span className="text-sm text-muted">
                Up to {setup.maxGuests}{" "}
                {setup.maxGuests === 1 ? "guest" : "guests"}
              </span>
            </span>
            <span className="text-right font-display text-xl whitespace-nowrap text-brown">
              {formatMoneyShort(setup.pricePerNight)}
              <span className="block font-sans text-xs text-muted">
                a night
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
