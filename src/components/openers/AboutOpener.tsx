import { Intro, Kicker, NorthNote } from "@/components/openers/Editorial";

// Our story: a big outlined "2011" sits behind the heading, and a short
// timeline reads like the first page of a history book.

const moments = [
  { when: "Long ago", what: "A cross-shaped military bunker is built here" },
  { when: "2011", what: "Epikaizo Guesthouse opens its doors" },
  { when: "Today", what: "Rooms, a restaurant and a hall beside the baobab" },
];

export function AboutOpener({
  title,
  intro,
  note,
}: {
  title: string;
  intro: string;
  note: { title: string; body: string };
}) {
  return (
    <section className="relative overflow-hidden bg-sand">
      <p
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 -right-6 font-display text-[11rem] leading-none text-transparent select-none [-webkit-text-stroke:2px_rgba(185,148,44,0.35)] sm:text-[18rem] lg:text-[24rem]"
      >
        2011
      </p>
      <div className="relative mx-auto max-w-6xl px-5 pt-14 pb-14 sm:pt-20">
        <Kicker index="Chapter 1">Our story</Kicker>
        <h1 className="mt-5 max-w-3xl animate-rise text-5xl sm:text-7xl">
          {title}
        </h1>
        <Intro
          body={intro}
          className="mt-6 max-w-2xl animate-rise text-muted [animation-delay:120ms]"
        />

        <ol className="mt-12 grid gap-6 border-t-2 border-brown pt-6 sm:grid-cols-3">
          {moments.map((m, i) => (
            <li
              key={m.when}
              className="relative animate-rise"
              style={{ animationDelay: `${200 + i * 120}ms` }}
            >
              <span
                aria-hidden="true"
                className="absolute -top-[2.1rem] left-0 size-4 rotate-45 border-2 border-brown bg-gold"
              />
              <p className="font-display text-3xl text-brown">{m.when}</p>
              <p className="mt-1 text-muted">{m.what}</p>
            </li>
          ))}
        </ol>
        <NorthNote note={note} className="mt-10 max-w-xl" />
      </div>
    </section>
  );
}
