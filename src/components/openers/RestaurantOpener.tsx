import Link from "next/link";
import { Intro, NorthNote } from "@/components/openers/Editorial";
import { btn } from "@/components/ui";

// Restaurant: the page opens like the cover of a printed menu card, framed
// in a double gold rule.

export function RestaurantOpener({
  title,
  intro,
  hours,
  note,
}: {
  title: string;
  intro: string;
  hours: string;
  note: { title: string; body: string };
}) {
  return (
    <section className="bg-sand px-5 pt-10 pb-14 sm:pt-14">
      <div className="mx-auto max-w-3xl animate-rise rounded-[2rem] border-4 border-double border-gold bg-white px-6 py-12 text-center shadow-[0_20px_60px_-30px_rgba(62,22,12,0.45)] sm:px-14">
        <p className="flex items-center justify-center gap-4 text-xs font-bold tracking-[0.3em] text-gold-deep uppercase">
          <span aria-hidden="true" className="h-px w-12 bg-gold" />
          Epikaizo Restaurant
          <span aria-hidden="true" className="h-px w-12 bg-gold" />
        </p>
        <h1 className="mt-5 text-5xl sm:text-7xl">{title}</h1>
        <Intro body={intro} className="mx-auto mt-5 max-w-xl text-muted" />
        <p className="mx-auto mt-7 w-fit rounded-full bg-brown px-5 py-2 text-sm font-bold tracking-wide text-gold-light">
          {hours}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="#menu-title" className={btn.gold}>
            See the menu
          </a>
          <Link href="/book/table" className={btn.outlineBrown}>
            Book a table
          </Link>
          <Link href="/order" className={btn.outlineBrown}>
            Order food
          </Link>
        </div>
      </div>
      <NorthNote note={note} className="mx-auto mt-10 max-w-2xl" />
    </section>
  );
}
