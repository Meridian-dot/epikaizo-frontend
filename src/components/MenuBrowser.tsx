"use client";

import { useEffect, useState } from "react";
import { Photo } from "@/components/Photo";
import { field } from "@/components/ui";
import { formatMoney, slugify } from "@/lib/format";
import type { MenuCategory, MenuItem } from "@/lib/types";

// The full menu with a search box, diet filters, and links to each section.
// Following a link lights up that section's heading for a moment.

const tagLabel: Record<string, string> = {
  vegetarian: "Vegetarian",
  vegan: "Vegan",
  halal: "Halal",
  "gluten-free": "Gluten-free",
  "contains-nuts": "Contains nuts",
  spicy: "Spicy",
  // Labels for drinks
  "contains-alcohol": "Contains alcohol",
  "alcohol-free": "Alcohol-free",
  "contains-caffeine": "Contains caffeine",
  "caffeine-free": "Caffeine-free",
  "sugar-free": "Sugar-free",
  "dairy-free": "Dairy-free",
};

function MenuRow({ item }: { item: MenuItem }) {
  return (
    <li className={`flex gap-4 py-3.5 ${item.isAvailable ? "" : "opacity-55"}`}>
      {item.photo && (
        <Photo
          photo={item.photo}
          label={item.name}
          className="size-20 shrink-0 rounded-2xl"
          sizes="80px"
        />
      )}
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-3">
          <span className="font-bold text-brown">{item.name}</span>
          <span
            aria-hidden="true"
            className="flex-1 border-b-2 border-dotted border-gold/50"
          />
          <span className="font-display text-lg whitespace-nowrap text-brown">
            {formatMoney(item.price)}
          </span>
        </div>
        {(item.description ||
          item.dietaryTags.length > 0 ||
          !item.isAvailable) && (
          <p className="mt-1 text-sm text-muted">
            {!item.isAvailable && (
              <span className="mr-2 rounded-full bg-brown px-2 py-0.5 text-xs font-bold text-white">
                Not available today
              </span>
            )}
            {item.description}
            {item.dietaryTags.map((t) => (
              <span
                key={t}
                className="ml-2 rounded-full bg-sand-deep px-2 py-0.5 text-xs font-bold text-gold-deep"
              >
                {tagLabel[t] ?? t}
              </span>
            ))}
          </p>
        )}
        {(item.sideOptions?.length ?? 0) > 0 && (
          <p className="mt-1 text-sm text-muted">
            With {item.sideOptions?.join(", ").replace(/, ([^,]*)$/, " or $1")}
          </p>
        )}
      </div>
    </li>
  );
}

// A vegan dish is also vegetarian and has no milk in it.
const diets = [
  { id: "vegetarian", label: "Vegetarian", tags: ["vegetarian", "vegan"] },
  { id: "vegan", label: "Vegan", tags: ["vegan"] },
  { id: "lactose", label: "Lactose-free", tags: ["dairy-free", "vegan"] },
] as const;
type Diet = (typeof diets)[number]["id"];

export function MenuBrowser({ categories }: { categories: MenuCategory[] }) {
  const [query, setQuery] = useState("");
  const [chosen, setChosen] = useState<Diet[]>([]);
  const [lit, setLit] = useState<{ slug: string; n: number } | null>(null);

  // Also light up the heading when a link from another page (a pizza slice)
  // lands on a section.
  useEffect(() => {
    const show = () => {
      const slug = decodeURIComponent(window.location.hash.slice(1));
      if (slug) setLit((l) => ({ slug, n: (l?.n ?? 0) + 1 }));
    };
    const first = window.setTimeout(show, 300);
    window.addEventListener("hashchange", show);
    return () => {
      window.clearTimeout(first);
      window.removeEventListener("hashchange", show);
    };
  }, []);

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const wanted = diets.filter((d) => chosen.includes(d.id));
  const matches = (item: MenuItem, section: string) => {
    const text = `${item.name} ${item.description} ${section}`.toLowerCase();
    return (
      words.every((w) => text.includes(w)) &&
      wanted.every((d) =>
        d.tags.some((t) => (item.dietaryTags as string[]).includes(t)),
      )
    );
  };
  const shown = categories
    .map((c) => ({
      ...c,
      items: [...c.items]
        .sort((a, b) => a.sortOrder - b.sortOrder)
        .filter((i) => matches(i, c.name)),
    }))
    .filter((c) => c.items.length > 0);
  const count = shown.reduce((n, c) => n + c.items.length, 0);
  const filtering = words.length > 0 || chosen.length > 0;

  return (
    <>
      <div className="mt-8 flex flex-col gap-4 rounded-3xl bg-sand p-5 md:flex-row md:items-end">
        <label className="block flex-1">
          <span className={field.label}>Search the menu</span>
          <input
            type="search"
            className={field.input}
            placeholder="Pizza, chicken, tea..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <div role="group" aria-label="Show only">
          <p className={field.label}>Show only</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {diets.map((d) => {
              const on = chosen.includes(d.id);
              return (
                <button
                  key={d.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() =>
                    setChosen((c) =>
                      on ? c.filter((x) => x !== d.id) : [...c, d.id],
                    )
                  }
                  className={`min-h-12 rounded-full border-2 px-5 font-bold transition-colors ${on ? "border-brown bg-brown text-white" : "border-line bg-white text-brown hover:border-gold"}`}
                >
                  {d.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
      <p aria-live="polite" className="mt-3 text-sm text-muted">
        {filtering &&
          `${count} ${count === 1 ? "dish" : "dishes"} found. ${chosen.length > 0 ? "Only dishes our kitchen has labelled are shown, so please ask us if you are not sure." : ""}`}
      </p>

      <nav
        aria-label="Menu sections"
        className="sticky top-[7.5rem] z-10 -mx-5 mt-3 overflow-x-auto bg-white/95 px-5 py-3 backdrop-blur"
      >
        <ul className="flex gap-2">
          {shown.map((c) => {
            const slug = slugify(c.name);
            return (
              <li key={c.id}>
                <a
                  href={`#${slug}`}
                  onClick={() => setLit((l) => ({ slug, n: (l?.n ?? 0) + 1 }))}
                  className="block rounded-full border-2 border-line px-4 py-1.5 text-sm font-bold whitespace-nowrap text-brown hover:border-gold hover:bg-sand"
                >
                  {c.name}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      {shown.length === 0 ? (
        <div className="mt-6 rounded-3xl border-2 border-line px-6 py-10 text-center">
          <p className="text-xl font-bold text-brown">Nothing matches that.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setChosen([]);
            }}
            className="mt-3 font-bold text-brown underline decoration-gold decoration-2 underline-offset-4"
          >
            Show the whole menu
          </button>
        </div>
      ) : (
        <div className="mt-6 columns-1 gap-12 md:columns-2">
          {shown.map((c) => {
            const slug = slugify(c.name);
            const on = lit?.slug === slug;
            return (
              <section
                key={c.id}
                id={slug}
                aria-labelledby={`${slug}-title`}
                className="mb-10 scroll-mt-48 break-inside-avoid"
              >
                <h3
                  key={on ? `lit-${lit.n}` : "off"}
                  id={`${slug}-title`}
                  className={`-mx-3 rounded-xl px-3 py-1 text-2xl ${on ? "animate-spotlight" : ""}`}
                >
                  {c.name}
                </h3>
                <ul className="mt-2 divide-y divide-line">
                  {c.items.map((item) => (
                    <MenuRow key={item.id} item={item} />
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      )}
    </>
  );
}
