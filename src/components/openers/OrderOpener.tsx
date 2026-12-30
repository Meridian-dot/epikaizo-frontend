import { Kicker } from "@/components/openers/Editorial";

// Order food: beside the heading hangs a kitchen order ticket that shows the
// three steps, so guests know what will happen before they start.

const steps = [
  ["Pick your dishes", "Choose from today's menu below."],
  [
    "Collect, room service or a table",
    "Fetch it, have it brought to your room, or reserve a table.",
  ],
  ["Pay when you get it", "No payment online. We confirm your order first."],
];

export function OrderOpener({ title, body }: { title: string; body: string }) {
  return (
    <section className="relative overflow-hidden bg-brown text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-14 sm:pt-16 md:grid-cols-[1.2fr_1fr] md:items-center">
        <div>
          <Kicker index="Kitchen" light>
            Order food
          </Kicker>
          <h1 className="mt-5 animate-rise text-5xl text-white sm:text-6xl">
            {title}
          </h1>
          <p className="mt-5 max-w-xl animate-rise text-lg text-white/85 [animation-delay:120ms]">
            {body}
          </p>
        </div>

        <div className="mx-auto w-full max-w-sm origin-top animate-rise [animation-delay:200ms] md:rotate-2">
          {/* The ticket rail */}
          <div className="h-3 rounded-t-md bg-brown-deep" />
          <div className="bg-white px-6 pt-5 pb-7 text-ink shadow-2xl">
            <div className="flex items-baseline justify-between border-b-2 border-dashed border-line pb-3">
              <p className="font-display text-2xl text-brown">Your order</p>
              <p className="text-xs font-bold tracking-[0.2em] text-muted uppercase">
                3 easy steps
              </p>
            </div>
            <ol className="mt-4 space-y-4">
              {steps.map(([title, detail], i) => (
                <li key={title} className="flex gap-3">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gold font-bold text-brown-deep">
                    {i + 1}
                  </span>
                  <span>
                    <span className="block font-bold text-brown">{title}</span>
                    <span className="block text-sm text-muted">{detail}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          {/* Torn edge */}
          <svg
            aria-hidden="true"
            viewBox="0 0 120 6"
            preserveAspectRatio="none"
            className="block h-3 w-full fill-white"
          >
            <path d="M0 0 H120 V2 L115 6 L110 2 L105 6 L100 2 L95 6 L90 2 L85 6 L80 2 L75 6 L70 2 L65 6 L60 2 L55 6 L50 2 L45 6 L40 2 L35 6 L30 2 L25 6 L20 2 L15 6 L10 2 L5 6 L0 2 Z" />
          </svg>
        </div>
      </div>
    </section>
  );
}
