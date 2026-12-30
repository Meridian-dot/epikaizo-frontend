import type { Metadata } from "next";
import Link from "next/link";
import { MapOnTap } from "@/components/MapOnTap";
import { ContactOpener } from "@/components/openers/ContactOpener";
import { PageSections } from "@/components/PageSections";
import { Reveal } from "@/components/Reveal";
import { btn, newTab } from "@/components/ui";
import { getPageContent, getSettings } from "@/lib/api";
import { splitPageContent } from "@/lib/content";
import { formatMoneyShort, formatTime } from "@/lib/format";

export const metadata: Metadata = {
  title: "Contact",
  description: "Call, WhatsApp, email or visit Epikaizo Guest House in Outapi.",
};

export default async function ContactPage() {
  const [content, s] = await Promise.all([
    getPageContent("contact"),
    getSettings(),
  ]);
  const tel = s.phone.replace(/\s/g, "");
  const wa = s.whatsapp.replace(/\D/g, "");
  const { intro, sections } = splitPageContent(content);

  const ways = [
    {
      title: "Call us",
      detail: s.phone,
      href: `tel:${tel}`,
      action: "Call now",
    },
    {
      title: "WhatsApp",
      detail: s.whatsapp,
      href: `https://wa.me/${wa}`,
      action: "Open WhatsApp",
    },
    {
      title: "Email",
      detail: s.email,
      href: `mailto:${s.email}`,
      action: "Write an email",
    },
    {
      title: "Instagram",
      detail: "@epikaizoguest",
      href: s.instagramUrl,
      action: "See our photos",
    },
  ];

  const hours: [string, string][] = [
    [
      "Restaurant",
      `Every day, ${formatTime(s.restaurant.openingTime)} to ${formatTime(s.restaurant.closingTime)}`,
    ],
    [
      "Room service",
      `${formatTime(s.foodOrders.roomServiceFrom)} to ${formatTime(s.foodOrders.roomServiceUntil)}`,
    ],
    [
      "Food collection",
      `${formatTime(s.foodOrders.collectionFrom)} to ${formatTime(s.foodOrders.collectionUntil)}`,
    ],
    ["Check-in", `From ${formatTime(s.checkInTime)}`],
    [
      "Check-out",
      `By ${formatTime(s.checkOutTime)} (later: ${formatMoneyShort(s.lateCheckOutFeePerHour)} an hour)`,
    ],
  ];

  return (
    <>
      <ContactOpener
        title={content.title}
        intro={intro}
        address={s.address}
        phone={s.phone}
        whatsapp={s.whatsapp}
      />

      <section className="mx-auto max-w-6xl px-5 py-16">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ways.map((w, i) => (
            <Reveal as="li" key={w.title} delay={i * 80}>
              <a
                href={w.href}
                {...(w.href.startsWith("http") ? newTab : {})}
                className="group flex h-full flex-col rounded-3xl border-2 border-line p-6 transition-colors hover:border-gold hover:bg-sand"
              >
                <span className="font-display text-2xl text-brown">
                  {w.title}
                </span>
                <span className="mt-1 break-all text-muted">{w.detail}</span>
                <span className="mt-auto pt-5 font-bold text-gold-deep group-hover:text-brown">
                  {w.action} →
                </span>
              </a>
            </Reveal>
          ))}
        </ul>
      </section>

      <PageSections sections={sections} className="pt-0 sm:pt-0" />

      <section className="bg-sand">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-2">
          <div>
            <h2 className="text-4xl">Finding us</h2>
            <p className="mt-4 text-lg text-muted">{s.address}</p>
            <p className="mt-2 text-lg text-muted">
              Next door to the Ombalantu Baobab Tree heritage site, which most
              people in town can point you to. Free parking on site.
            </p>
            <a href={s.mapsUrl} {...newTab} className={`${btn.brown} mt-6`}>
              Open in Google Maps
            </a>
            <h2 className="mt-12 text-3xl">Opening hours</h2>
            <dl className="mt-4 divide-y divide-line rounded-2xl border border-line bg-white">
              {hours.map(([term, detail]) => (
                <div
                  key={term}
                  className="grid grid-cols-[9rem_1fr] gap-4 px-5 py-3"
                >
                  <dt className="font-bold text-brown">{term}</dt>
                  <dd className="text-muted">{detail}</dd>
                </div>
              ))}
            </dl>
          </div>
          <MapOnTap query="Epikaizo Guesthouse, Outapi, Namibia" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="text-center text-4xl sm:text-5xl">Ready when you are</h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            {
              href: "/book/room",
              title: "Request a room",
              text: "Choose your dates and how we make up the beds.",
            },
            {
              href: "/order",
              title: "Order food",
              text: "Collect it, have it in your room, or reserve a table.",
            },
            {
              href: "/events#enquire",
              title: "Host an event",
              text: "Tell us about your meeting, training or gathering.",
            },
          ].map((a) => (
            <li key={a.href}>
              <Link
                href={a.href}
                className="group flex h-full flex-col rounded-3xl bg-brown p-7 text-white transition-colors hover:bg-brown-soft"
              >
                <span className="font-display text-3xl text-gold-light">
                  {a.title}
                </span>
                <span className="mt-2 text-white/80">{a.text}</span>
                <span
                  aria-hidden="true"
                  className="mt-6 text-2xl text-gold transition-transform group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
