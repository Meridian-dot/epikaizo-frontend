import Link from "next/link";
import { Intro, Kicker, NorthNote } from "@/components/openers/Editorial";
import { formatMoneyShort, fromPrice } from "@/lib/format";
import type { Room } from "@/lib/types";

// Rooms: the room types hang like key tags at reception. Each tag opens its
// room; on hover it straightens and lifts off the hook.

const tagStyles = [
  "bg-brown text-white -rotate-6",
  "bg-gold text-brown-deep rotate-3",
  "bg-white text-brown -rotate-2 border-2 border-brown",
  "bg-brown-deep text-gold-light rotate-6",
];

export function RoomsOpener({
  title,
  intro,
  note,
  rooms,
}: {
  title: string;
  intro: string;
  note: { title: string; body: string };
  rooms: Room[];
}) {
  const tags = rooms.filter((r) => r.isActive).slice(0, 4);
  return (
    <section className="relative overflow-hidden border-b border-line bg-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 pt-12 pb-16 sm:pt-16 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <div>
          <Kicker index="01">Accommodation</Kicker>
          <h1 className="mt-5 animate-rise text-5xl sm:text-7xl">{title}</h1>
          <Intro
            body={intro}
            className="mt-6 max-w-xl animate-rise text-muted [animation-delay:120ms]"
          />
          <NorthNote note={note} className="mt-8 max-w-xl" />
        </div>

        {tags.length > 0 && (
          <div>
            {/* The hook rail */}
            <div
              aria-hidden="true"
              className="mx-4 h-2 rounded-full bg-gradient-to-r from-gold-deep via-gold to-gold-deep"
            />
            <ul className="grid grid-cols-2 gap-x-4 gap-y-6 px-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              {tags.map((room, i) => {
                const price = fromPrice(room.setups);
                return (
                  <li
                    key={room.id}
                    className="flex animate-rise flex-col items-center"
                    style={{ animationDelay: `${200 + i * 120}ms` }}
                  >
                    <span
                      aria-hidden="true"
                      className="h-6 w-0.5 bg-gold-deep"
                    />
                    <Link
                      href={`/rooms/${room.slug}`}
                      className={`group relative flex min-h-48 w-full origin-top flex-col items-center rounded-t-[3rem] rounded-b-[2rem] px-3 pt-5 pb-5 text-center shadow-lg transition-[rotate,translate,box-shadow] duration-300 hover:translate-y-1 hover:rotate-0 hover:shadow-2xl focus-visible:rotate-0 ${tagStyles[i % tagStyles.length]}`}
                    >
                      <span
                        aria-hidden="true"
                        className="size-4 rounded-full border-2 border-current opacity-70"
                      />
                      <span className="mt-3 text-xs font-bold tracking-[0.2em] uppercase opacity-80">
                        Room {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="mt-2 font-display text-xl leading-tight">
                        {room.name}
                      </span>
                      {price !== null && (
                        <span className="mt-auto pt-3 text-sm font-bold">
                          from {formatMoneyShort(price)}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
