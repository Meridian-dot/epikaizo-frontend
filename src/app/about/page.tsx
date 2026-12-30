import type { Metadata } from "next";
import { Doodles } from "@/components/Doodles";
import { BunkerPlan } from "@/components/BunkerPlan";
import { AboutOpener } from "@/components/openers/AboutOpener";
import { PageSections } from "@/components/PageSections";
import { BeadRow } from "@/components/Patterns";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import { btn, eyebrow, newTab } from "@/components/ui";
import { sitePhotos } from "@/content/photos";
import { bunkerStory } from "@/content/site";
import { getGallery, getPageContent, getSettings } from "@/lib/api";
import { splitPageContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our story",
  description:
    "Since 2011, a guest house in Outapi with rooms in and around an old cross-shaped bunker.",
};

const values = [
  "Historic",
  "Welcoming",
  "Authentic",
  "Convenient",
  "Culturally connected",
  "Adaptable",
];

export default async function AboutPage() {
  const [content, gallery, settings] = await Promise.all([
    getPageContent("about"),
    getGallery(),
    getSettings(),
  ]);
  const { intro, sections } = splitPageContent(content);

  return (
    <>
      <AboutOpener title={content.title} intro={intro} />

      <PageSections sections={sections} className="pb-0 sm:pb-0" />

      <section
        id="bunker"
        aria-labelledby="bunker-title"
        className="mx-auto max-w-6xl scroll-mt-32 px-5 py-16 sm:py-24"
      >
        <Reveal className="max-w-2xl">
          <h2 id="bunker-title" className="text-4xl sm:text-5xl">
            The bunker
          </h2>
          <BeadRow className="mt-5" />
          <div className="mt-5 space-y-4 text-lg text-muted">
            {bunkerStory.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Reveal>
        <div className="mt-12">
          <BunkerPlan />
        </div>
      </section>

      <section
        id="outapi"
        aria-labelledby="outapi-title"
        className="relative scroll-mt-32 overflow-hidden bg-brown text-white"
      >
        <Doodles className="text-gold opacity-[0.13]" />
        <div className="relative mx-auto max-w-6xl px-5 py-16 sm:py-24">
          <Reveal className="max-w-2xl">
            <h2
              id="outapi-title"
              className="mt-3 text-4xl text-white sm:text-5xl"
            >
              In the heart of Outapi
            </h2>
            <div className="mt-5 space-y-4 text-lg text-white/85">
              <p>
                Outapi is the administrative capital of the Omusati Region, and
                a place to experience the culture, history and hospitality of
                northern Namibia.
              </p>
              <p>
                Our neighbour is the Ombalantu Baobab Tree heritage site. It is
                not part of the guest house, but it is right next door and well
                worth the visit.
              </p>
              <p>
                Our location makes us a convenient base for exploring Outapi,
                doing business in the region or travelling on towards Ruacana.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:py-24 md:grid-cols-2 md:items-center">
        <Reveal>
          <p className={eyebrow}>What we believe</p>
          <h2 className="mt-3 text-4xl sm:text-5xl">
            Hospitality without complication
          </h2>
          <div className="mt-5 space-y-4 text-lg text-muted">
            <p>
              A good guest house should offer more than a bed and a roof. It
              should be a place where visitors feel welcome, where good food is
              shared, where people can gather, and where every guest is treated
              with genuine warmth.
            </p>
            <p>
              We take pride in being adaptable. Whether it&apos;s a traveller
              looking for a quiet evening, a group needing a substantial meal or
              an organisation that needs a space for training, we make it work.
            </p>
          </div>
          <ul className="mt-6 flex flex-wrap gap-2">
            {values.map((v) => (
              <li
                key={v}
                className="rounded-full border-2 border-gold/60 px-4 py-1.5 font-bold text-brown"
              >
                {v}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={120} className="grid grid-cols-2 gap-4">
          <Photo
            photo={sitePhotos.guesthouse}
            label="The team"
            className="aspect-[3/4] rounded-[2rem]"
          />
          <Photo
            photo={sitePhotos.bunker}
            label="Inside the bunker"
            className="mt-10 aspect-[3/4] rounded-[2rem]"
          />
        </Reveal>
      </section>

      {/* Real guest reviews, on Google. Quote one here only word for word, with
          the guest's name, once the client has picked them. */}
      {settings.mapsUrl && (
        <section className="mx-auto max-w-6xl px-5 pb-16 sm:pb-24">
          <div className="flex flex-col items-start gap-6 rounded-[2rem] bg-sand-deep p-8 sm:p-12 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <h2 className="text-3xl sm:text-4xl">What guests say about us</h2>
              <p className="mt-3 text-lg text-muted">
                Read what people wrote after their stay or their dinner, or tell
                others about yours.
              </p>
            </div>
            <a
              href={settings.mapsUrl}
              {...newTab}
              className={`${btn.brown} shrink-0`}
            >
              See our Google reviews
            </a>
          </div>
        </section>
      )}

      {gallery.length > 0 && (
        <section
          aria-labelledby="gallery-title"
          className="bg-sand py-16 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-5">
            <p className={eyebrow}>Gallery</p>
            <h2 id="gallery-title" className="mt-3 text-4xl sm:text-5xl">
              A look around
            </h2>
            <BeadRow className="mt-5" />
            <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
              {[...gallery]
                .sort((a, b) => a.sortOrder - b.sortOrder)
                .map((photo, i) => (
                  <Reveal as="li" key={photo.id} delay={(i % 3) * 80}>
                    <Photo
                      photo={photo}
                      label={photo.alt}
                      className="aspect-square rounded-3xl"
                      sizes="(min-width: 768px) 33vw, 50vw"
                    />
                  </Reveal>
                ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
