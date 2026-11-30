import { Kicker } from "@/components/openers/Editorial";

// The two booking pages open with a short, calm strip: the heading, and the
// three things that will happen, so nobody worries about paying or committing.
// The room page shows a door key tag, the table page a "Reserved" card.

function KeyTag() {
  return (
    <div
      aria-hidden="true"
      className="flex h-36 w-24 origin-top rotate-6 animate-sway flex-col items-center rounded-t-[2.5rem] rounded-b-2xl bg-gold pt-4 text-brown-deep shadow-xl"
    >
      <span className="size-4 rounded-full border-2 border-brown-deep" />
      <span className="mt-4 text-[0.6rem] font-bold tracking-[0.2em] uppercase">
        Room
      </span>
      <span className="font-display text-3xl">?</span>
    </div>
  );
}

function ReservedCard() {
  return (
    <div aria-hidden="true" className="relative w-40 -rotate-3">
      <div className="rounded-t-lg border-2 border-gold bg-white px-4 py-5 text-center shadow-xl">
        <p className="text-[0.6rem] font-bold tracking-[0.3em] text-gold-deep uppercase">
          Epikaizo
        </p>
        <p className="mt-1 font-display text-3xl text-brown">Reserved</p>
      </div>
      <div className="h-3 skew-x-[-20deg] rounded-b bg-gold-deep/60" />
    </div>
  );
}

export function BookingOpener({
  kind,
  title,
  body,
  steps,
}: {
  kind: "room" | "table";
  title: string;
  body: string;
  steps: string[];
}) {
  return (
    <section className="border-b border-line bg-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 pt-12 pb-10 sm:pt-14 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <Kicker index={kind === "room" ? "Stay" : "Dine"}>
            {kind === "room" ? "Request a room" : "Book a table"}
          </Kicker>
          <h1 className="mt-4 animate-rise text-4xl sm:text-6xl">{title}</h1>
          <p className="mt-4 max-w-2xl animate-rise text-lg text-muted [animation-delay:120ms]">
            {body}
          </p>
          <ol className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2">
            {steps.map((step, i) => (
              <li key={step} className="flex items-center gap-3">
                <span className="flex items-center gap-2 rounded-full bg-sand px-4 py-2 text-sm font-bold text-brown">
                  <span className="flex size-6 items-center justify-center rounded-full bg-brown text-xs text-white">
                    {i + 1}
                  </span>
                  {step}
                </span>
                {i < steps.length - 1 && (
                  <span aria-hidden="true" className="text-gold">
                    →
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
        <div className="hidden justify-center md:flex">
          {kind === "room" ? <KeyTag /> : <ReservedCard />}
        </div>
      </div>
    </section>
  );
}
