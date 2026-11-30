import Image from "next/image";
import Link from "next/link";
import { newTab } from "@/components/ui";
import { paragraphs } from "@/lib/format";
import type { Photo } from "@/lib/types";

// Meetings & Events: the page turns into "Epikaizo Business". A dark
// business bar, a crisp sans-serif headline, the key figures up front and a
// wide photo of the hall, like a conference venue's own site. Same brand
// colours, so it still feels like home.

export function EventsOpener({
  title,
  intro,
  capacity,
  photo,
  phone,
  whatsapp,
}: {
  title: string;
  intro: string;
  capacity: number;
  photo: Photo;
  phone: string;
  whatsapp: string;
}) {
  const links = [
    { href: "#hall", label: "The hall" },
    { href: "#included", label: "What we offer" },
    { href: "#enquire", label: "Send an enquiry" },
  ];
  return (
    <section aria-labelledby="events-title" className="bg-white">
      {/* Business bar */}
      <div className="bg-brown-deep text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-3">
          <p className="flex items-center gap-2 text-sm font-bold tracking-[0.2em] uppercase">
            <span aria-hidden="true" className="size-2.5 rotate-45 bg-gold" />
            Epikaizo <span className="text-gold-light">Business</span>
          </p>
          <nav aria-label="On this page">
            <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-white/80 underline-offset-4 transition-colors hover:text-gold-light hover:underline"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-5 pt-12 sm:pt-16">
        <h1
          id="events-title"
          className="max-w-4xl animate-rise font-sans text-4xl font-extrabold tracking-tight text-brown-deep sm:text-6xl"
        >
          {title}
        </h1>
        <p className="mt-4 inline-flex items-center gap-3 rounded-full border border-line px-4 py-1.5 text-xs font-bold tracking-[0.2em] text-muted uppercase">
          <span className="text-brown">1 venue</span>
          <span aria-hidden="true" className="h-3 w-px bg-line" />
          Meetings, trainings and workshops in Outapi
        </p>

        <div className="mt-10 grid gap-10 md:grid-cols-2 md:items-end">
          <div className="animate-rise [animation-delay:120ms]">
            <p className="text-sm text-muted">Room for</p>
            <p className="font-sans text-4xl font-extrabold text-brown-deep">
              about {capacity}{" "}
              <span className="text-lg font-bold text-muted">people</span>
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#enquire"
                className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-brown-deep px-6 py-3 font-bold text-white transition-colors hover:bg-brown"
              >
                Send an enquiry <span aria-hidden="true">→</span>
              </a>
              <a
                href={`tel:${phone.replace(/\s/g, "")}`}
                className="inline-flex min-h-12 items-center rounded-lg border-2 border-brown-deep px-6 py-3 font-bold text-brown-deep transition-colors hover:bg-sand"
              >
                Call us
              </a>
              <a
                href={`https://wa.me/${whatsapp.replace(/\D/g, "")}`}
                {...newTab}
                className="inline-flex min-h-12 items-center rounded-lg px-4 py-3 font-bold text-gold-deep underline decoration-2 underline-offset-4 hover:text-brown"
              >
                WhatsApp
              </a>
            </div>
          </div>
          <div className="animate-rise space-y-3 text-lg text-muted [animation-delay:200ms]">
            {paragraphs(intro).map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>

        <div className="relative mt-12 aspect-[16/9] animate-rise overflow-hidden rounded-xl [animation-delay:260ms] sm:aspect-[21/9]">
          <Image
            src={photo.url}
            alt={photo.alt}
            fill
            priority
            sizes="(min-width: 1152px) 1152px, 100vw"
            className="object-cover object-[50%_60%]"
          />
        </div>
      </div>

      <div className="mt-10 border-y border-line bg-sand">
        <p className="mx-auto max-w-6xl px-5 py-3 text-sm text-muted">
          <Link href="/" className="hover:text-brown hover:underline">
            Home
          </Link>{" "}
          · <span className="font-bold text-brown">Meetings & Events</span>
        </p>
      </div>
    </section>
  );
}
