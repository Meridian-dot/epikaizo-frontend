import { paragraphs } from "@/lib/format";

// A second, quieter visual layer that sits beside the basketry motifs: clean
// editorial details borrowed from print (index numbers, hairlines, outlined
// numerals, paper cards). Used by the page openers, so every inner page has
// its own way in, while the woven bands and beads stay as they are.

export function Kicker({
  index,
  children,
  light = false,
}: {
  index: string;
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <p
      className={`flex items-center gap-3 text-xs font-bold tracking-[0.25em] uppercase ${light ? "text-gold-light" : "text-gold-deep"}`}
    >
      <span className="tabular-nums">{index}</span>
      <span aria-hidden="true" className="h-px w-10 bg-current opacity-50" />
      {children}
    </p>
  );
}

export function Intro({
  body,
  className = "",
}: {
  body?: string;
  className?: string;
}) {
  if (!body) return null;
  return (
    <div className={`space-y-3 text-lg ${className}`}>
      {paragraphs(body).map((p) => (
        <p key={p}>{p}</p>
      ))}
    </div>
  );
}

/** The "From the north" story note each page carries. */
export function NorthNote({
  note,
  light = false,
  className = "",
}: {
  note?: { title: string; body: string };
  light?: boolean;
  className?: string;
}) {
  if (!note) return null;
  return (
    <aside
      className={`border-l-2 border-gold pl-5 ${light ? "text-white/80" : "text-muted"} ${className}`}
    >
      <p
        className={`text-xs font-bold tracking-[0.2em] uppercase ${light ? "text-gold-light" : "text-gold-deep"}`}
      >
        From the north · {note.title}
      </p>
      <p className="mt-2">{note.body}</p>
    </aside>
  );
}
