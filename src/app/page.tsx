import Image from "next/image";
import Link from "next/link";
import { Doodles } from "@/components/Doodles";
import { DishMarquee } from "@/components/DishMarquee";
import { HomeHero } from "@/components/HomeHero";
import { PageSections } from "@/components/PageSections";
import { BasketMotif, BeadRow } from "@/components/Patterns";
import { Photo } from "@/components/Photo";
import { PizzaMenu } from "@/components/PizzaMenu";
import { Reveal } from "@/components/Reveal";
import { RoomCard } from "@/components/RoomCard";
import { StoryCross } from "@/components/StoryCross";
import { btn, eyebrow } from "@/components/ui";
import { sitePhotos } from "@/content/photos";
import { homeHighlights, storyChapters } from "@/content/site";
import { getMenu, getPageContent, getRooms, getSettings } from "@/lib/api";
import { pagePhoto, splitPageContent } from "@/lib/content";
import { formatMoneyShort, formatTime, slugify } from "@/lib/format";

export default async function HomePage() {
  const [content, rooms, settings, menu] = await Promise.all([
    getPageContent("home"),
    getRooms(),
    getSettings(),
    getMenu(),
  ]);
  const { intro, sections } = splitPageContent(content);
  const highlight = homeHighlights[0];
  const slices = [...menu]
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((c) => ({ name: c.name, href: `/restaurant#${slugify(c.name)}` }));
  const pizza = menu
    .flatMap((c) => c.items)
    .find((item) => item.name.toLowerCase().startsWith("epikaizo pizza"));

  const northern = menu.find((c) => /traditional/i.test(c.name));
  const traditional = [...(northern?.items ?? [])]
    .filter((d) => d.isAvailable && !/extra/i.test(d.name))
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .slice(0, 5);
  const traditionalHref = northern
    ? `/restaurant#${slugify(northern.name)}`
    : null;

  return (
    <>
      <HomeHero title={content.title} body={intro} />

      <PageSections sections={sections} className="pb-0 sm:pb-0" />

      {/* More than just a place to stay */}
      <section className="relative overflow-hidden bg-sand-deep">
        <Doodles className="text-gold-deep opacity-[0.17]" />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:py-28 md:grid-cols-[1fr_1.1fr] md:items-center">
          <Reveal>
            <p className={eyebrow}>Since 2011</p>
            <h2 className="mt-3 text-4xl sm:text-5xl">{highlight.title}</h2>
            <BeadRow className="mt-5" />
            <p className="mt-5 text-lg text-muted">{highlight.body}</p>
          </Reveal>
          <Reveal delay={150} className="grid grid-cols-2 gap-4">
            <Photo
              photo={sitePhotos.conference}
              label="The hall"
              className="aspect-[3/4] rounded-[2rem]"
            />
            <div className="flex flex-col gap-4 pt-10">
              <Photo
                photo={pagePhoto(content, 1) ?? sitePhotos.bunker}
                label="The bunker"
                className="aspect-square rounded-[2rem]"
              />
              <div className="rounded-[2rem] bg-brown p-5 text-white">
                <p className="font-display text-4xl text-gold-light">
                  {settings.roomCount ?? 16}
                </p>
                <p className="text-sm text-white/80">
                  rooms, a restaurant and a hall, all on one historic site
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* The bunker, laid out as it really is */}
      <section
        aria-labelledby="stories-title"
        className="relative overflow-hidden bg-white py-20 sm:py-28"
      >
        <div className="relative mx-auto max-w-6xl px-5">
          <Reveal className="max-w-2xl">
            <h2 id="stories-title" className="text-4xl sm:text-5xl">
              One bunker, four parts
            </h2>
            <p className="mt-4 text-lg text-muted">
              Part of the guest house sits in an old cross-shaped bunker. Tap an
              arm of the cross to see what is inside.
            </p>
          </Reveal>
          <div className="mt-12">
            <StoryCross chapters={storyChapters} />
          </div>
        </div>
      </section>

      {/* Rooms, over a photo of the bunker's arch */}
      <section
        aria-labelledby="rooms-title"
        className="relative isolate overflow-hidden bg-brown-deep text-white"
      >
        <Image
          src={sitePhotos.bunker.url}
          alt=""
          fill
          sizes="100vw"
          className="-z-10 object-cover object-top opacity-45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-b from-brown-deep/90 via-brown-deep/60 to-brown-deep/95"
        />
        <div className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Reveal className="max-w-2xl">
              <p className={`${eyebrow} text-gold-light`}>Rest easy</p>
              <h2
                id="rooms-title"
                className="mt-3 text-4xl text-white sm:text-5xl"
              >
                A room for every kind of journey
              </h2>
            </Reveal>
            <Link href="/rooms" className={btn.outlineLight}>
              See all rooms
            </Link>
          </div>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rooms.map((room, i) => (
              <Reveal as="li" key={room.id} delay={i * 90} className="text-ink">
                <RoomCard room={room} />
              </Reveal>
            ))}
          </ul>
          <p className="mt-6 text-white/80">
            Pay on arrival. No deposit, and you can cancel any time at no cost.
            Children {settings.freeChildAgeMax} and under stay free.
          </p>
        </div>
      </section>

      {/* Restaurant: the north and the pizza, side by side */}
      <section aria-labelledby="food-title" className="bg-brown text-white">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
          <Reveal className="max-w-3xl">
            <h2 id="food-title" className="text-4xl text-white sm:text-5xl">
              Eat like the north, or like the regulars
            </h2>
            <p className="mt-4 text-lg text-white/80">
              Traditional Namibian dishes and our own signature pizza, from the
              same kitchen.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-12 md:grid-cols-2">
            <Reveal>
              <h3 className="text-3xl text-gold-light">Traditional dishes</h3>
              <p className="mt-3 text-white/80">
                Eedhingu, ekaka, Marathon chicken and other plates of the north.
              </p>
              <ul className="mt-6 divide-y divide-gold/25 border-y border-gold/25">
                {traditional.map((d) => (
                  <li
                    key={d.id}
                    className="flex items-baseline justify-between gap-4 py-3.5"
                  >
                    <span className="font-display text-xl sm:text-2xl">
                      {d.name}
                    </span>
                    <span className="whitespace-nowrap text-gold-light">
                      {formatMoneyShort(d.price)}
                    </span>
                  </li>
                ))}
              </ul>
              {traditionalHref && (
                <Link
                  href={traditionalHref}
                  className="mt-5 inline-block font-bold text-gold-light underline underline-offset-4 hover:text-white"
                >
                  See the traditional menu
                </Link>
              )}
            </Reveal>
            <Reveal delay={150}>
              <h3 className="text-3xl text-gold-light">The Epikaizo pizza</h3>
              <p className="mt-3 text-white/80">
                The one everyone in Outapi talks about. Pick a slice to jump to
                that part of the menu.
              </p>
              <div className="relative mt-6">
                <PizzaMenu slices={slices} />
                {pizza && (
                  <div className="absolute -top-4 -right-2 rotate-3 rounded-2xl bg-gold px-5 py-3 text-brown-deep shadow-lg sm:right-6">
                    <p className="text-sm font-bold">{pizza.name}</p>
                    <p className="font-display text-3xl">
                      {formatMoneyShort(pizza.price)}
                    </p>
                  </div>
                )}
              </div>
            </Reveal>
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-3">
            <Link href="/restaurant" className={btn.gold}>
              See the menu
            </Link>
            <Link href="/book/table" className={btn.outlineLight}>
              Book a table
            </Link>
            <Link href="/order" className={btn.outlineLight}>
              Order food
            </Link>
            <p className="text-sm text-white/70 sm:ml-4">
              Open every day, {formatTime(settings.restaurant.openingTime)} to{" "}
              {formatTime(settings.restaurant.closingTime)}. Room service{" "}
              {formatMoneyShort(settings.foodOrders.roomServiceFee)} extra.
            </p>
          </div>
        </div>
        <DishMarquee dark />
      </section>

      {/* Call to action */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
        <Reveal className="relative overflow-hidden rounded-[2.5rem] bg-sand-deep px-6 py-14 text-center sm:px-14">
          <BasketMotif
            className="absolute -right-24 -bottom-24 size-80 animate-drift opacity-15"
            colour="#b9942c"
          />
          <p className={eyebrow}>Your stay in Outapi starts here</p>
          <h2 className="relative mx-auto mt-3 max-w-3xl text-4xl sm:text-5xl">
            A short stopover, a business trip or a family visit. We&apos;re
            ready to welcome you.
          </h2>
          <div className="relative mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/book/room" className={btn.brown}>
              Request a room
            </Link>
            <Link href="/book/table" className={btn.outlineBrown}>
              Book a table
            </Link>
            <Link href="/events" className={btn.outlineBrown}>
              Plan a meeting
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
