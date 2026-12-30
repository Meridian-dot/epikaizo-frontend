import Link from "next/link";
import Image from "next/image";
import { Intro } from "@/components/openers/Editorial";
import { btn } from "@/components/ui";

// Restaurant: the page opens like the cover of a printed menu card, framed
// in a double gold rule.

export function RestaurantOpener({
  title,
  intro,
  hours,
}: {
  title: string;
  intro: string;
  hours: string;
}) {
  return (
    <section className="relative overflow-hidden bg-sand px-5 pt-10 pb-14 sm:pt-14">
      {/* The menu card lies on the table between two pizzas. */}
      <Image
        src="/images/pizza.webp"
        alt=""
        width={498}
        height={498}
        className="pointer-events-none absolute top-1/2 -left-44 hidden w-[28rem] -translate-y-1/2 -rotate-12 lg:block"
      />
      <Image
        src="/images/pizza.webp"
        alt=""
        width={498}
        height={498}
        className="pointer-events-none absolute top-1/2 -right-44 hidden w-[28rem] -translate-y-1/2 rotate-[70deg] lg:block"
      />
      <div className="relative mx-auto max-w-3xl animate-rise rounded-[2rem] border-4 border-double border-gold bg-white px-6 py-12 text-center shadow-[0_20px_60px_-30px_rgba(62,22,12,0.45)] sm:px-14">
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
    </section>
  );
}
