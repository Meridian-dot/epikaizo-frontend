import type { Metadata } from "next";
import { CallUsNotice } from "@/components/CallUsNotice";
import { DishMarquee } from "@/components/DishMarquee";
import { RestaurantOpener } from "@/components/openers/RestaurantOpener";
import { MenuBrowser } from "@/components/MenuBrowser";
import { PageSections } from "@/components/PageSections";
import { BeadRow } from "@/components/Patterns";
import { Reveal } from "@/components/Reveal";
import { getMenu, getPageContent, getSettings } from "@/lib/api";
import { splitPageContent } from "@/lib/content";
import { formatMoney, formatMoneyShort, formatTime } from "@/lib/format";

export const metadata: Metadata = {
  title: "Restaurant and menu",
  description:
    "Traditional Namibian dishes, Western favourites and Outapi's favourite pizza. Open every day.",
};

export default async function RestaurantPage() {
  const [content, menu, settings] = await Promise.all([
    getPageContent("restaurant"),
    getMenu(),
    getSettings(),
  ]);
  const categories = [...menu].sort((a, b) => a.sortOrder - b.sortOrder);
  const traditional = categories.find((c) =>
    c.name.toLowerCase().includes("traditional"),
  );
  const r = settings.restaurant;
  const f = settings.foodOrders;
  const { intro, sections } = splitPageContent(content);

  return (
    <>
      <RestaurantOpener
        title={content.title}
        intro={intro}
        hours={`Open every day · ${formatTime(r.openingTime)} to ${formatTime(r.closingTime)}`}
      />

      <DishMarquee />

      <PageSections sections={sections} />

      <section className="mx-auto grid max-w-6xl gap-6 px-5 py-14 sm:grid-cols-3">
        {[
          {
            title: "Open every day",
            body: `${formatTime(r.openingTime)} to ${formatTime(r.closingTime)}, for guests and visitors alike.`,
          },
          {
            title: "Small kitchen. Big appetite.",
            body: `We seat about ${r.maxCoversPerSlot} people and happily cater for big groups and organised visits.`,
          },
          {
            title: "Room service or collection",
            body: `Order online. Room service ${formatTime(f.roomServiceFrom)} to ${formatTime(f.roomServiceUntil)} (${formatMoneyShort(f.roomServiceFee)} delivery), collection ${formatTime(f.collectionFrom)} to ${formatTime(f.collectionUntil)}.`,
          },
        ].map((card, i) => (
          <Reveal
            key={card.title}
            delay={i * 100}
            className="rounded-3xl bg-sand p-6"
          >
            <h2 className="text-2xl">{card.title}</h2>
            <p className="mt-2 text-muted">{card.body}</p>
          </Reveal>
        ))}
      </section>

      {traditional && (
        <section className="bg-brown text-white">
          <div className="mx-auto max-w-6xl px-5 py-14">
            <h2 className="text-4xl text-white sm:text-5xl">
              Tastes of the north
            </h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {traditional.items.map((item) => (
                <li
                  key={item.id}
                  className="rounded-2xl border border-gold/30 bg-brown-deep/50 p-5"
                >
                  <p className="font-display text-2xl text-gold-light">
                    {item.name}
                  </p>
                  {item.description && (
                    <p className="mt-1 text-white/75">{item.description}</p>
                  )}
                  <p className="mt-3 font-bold">{formatMoney(item.price)}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section
        aria-labelledby="menu-title"
        className="mx-auto max-w-6xl px-5 py-16"
      >
        <h2 id="menu-title" className="scroll-mt-40 text-4xl sm:text-5xl">
          The full menu
        </h2>
        <BeadRow className="mt-4" />
        {categories.length === 0 && (
          <div className="mt-8">
            <CallUsNotice what="the menu" settings={settings} />
          </div>
        )}
        {categories.length > 0 && <MenuBrowser categories={categories} />}
        <p className="mt-4 text-sm text-muted">
          Prices in Namibian dollars (N$). Mains come with one side of your
          choice. If you have an allergy, please tell us before you order.
        </p>
      </section>
    </>
  );
}
