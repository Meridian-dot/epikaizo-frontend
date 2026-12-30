// Layout for the privacy and terms pages. The guest house manager approves the
// wording; change `updated` whenever it changes. A body entry that is a list
// shows as bullet points.
export function LegalPage({
  title,
  intro,
  updated,
  sections,
}: {
  title: string;
  intro: string;
  updated: string;
  sections: { heading: string; body: (string | string[])[] }[];
}) {
  return (
    <>
      {/* A plain document header: like the first page of a printed booklet. */}
      <header className="border-b border-line bg-sand">
        <div className="mx-auto max-w-3xl px-5 pt-14 pb-10">
          <h1 className="text-5xl sm:text-6xl">{title}</h1>
          <p className="mt-4 text-lg text-muted">{intro}</p>
        </div>
      </header>
      <article className="mx-auto max-w-3xl px-5 py-14">
        <p className="text-sm text-muted">Last updated: {updated}</p>
        {sections.map((s) => (
          <section key={s.heading} className="mt-10">
            <h2 className="text-3xl">{s.heading}</h2>
            <div className="mt-3 space-y-3 text-lg text-muted">
              {s.body.map((p) =>
                typeof p === "string" ? (
                  <p key={p}>{p}</p>
                ) : (
                  <ul
                    key={p[0]}
                    className="list-disc space-y-1.5 pl-5 marker:text-gold"
                  >
                    {p.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ),
              )}
            </div>
          </section>
        ))}
      </article>
    </>
  );
}
