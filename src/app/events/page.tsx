import type { Metadata } from "next";
import { EventEnquiryForm } from "@/components/forms/EventEnquiryForm";
import { NoSsr } from "@/components/NoSsr";
import { EventsOpener } from "@/components/openers/EventsOpener";
import { sitePhotos } from "@/content/photos";
import { PageSections } from "@/components/PageSections";
import { PhotoStrip } from "@/components/PhotoStrip";
import { getGallery, getPageContent, getSettings } from "@/lib/api";
import { splitPageContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Meetings & Events",
  description:
    "A hall for about 60 people in Outapi, for meetings, trainings and workshops.",
};

export default async function EventsPage() {
  const [content, settings, gallery] = await Promise.all([
    getPageContent("events"),
    getSettings(),
    getGallery(),
  ]);
  const { intro, sections } = splitPageContent(content);
  // The dashboard's gallery photos first, then our own.
  const photos = [
    ...[...gallery].sort((a, b) => a.sortOrder - b.sortOrder),
    sitePhotos.conference,
    sitePhotos.bunker,
    sitePhotos.guesthouse,
  ];
  const offer: [string, string][] = [
    [
      "Meetings and planning days",
      `Tables and chairs for about ${settings.hallCapacity} people in one hall.`,
    ],
    [
      "Training and workshops",
      "Tell us how you would like the hall set up and we prepare it before you arrive.",
    ],
    [
      "Meals for the group",
      "Our own kitchen can feed everyone, including platters to share.",
    ],
    [
      "Rooms for people who stay over",
      `${settings.roomCount ?? 16} rooms on the same site, single, double or twin.`,
    ],
    [
      "A private dinner in the bunker",
      "The bunker's dining room opens on request.",
    ],
    ["Community gatherings", "Not only for business: everyone is welcome."],
  ];

  return (
    <>
      <EventsOpener
        title={content.title}
        intro={intro}
        capacity={settings.hallCapacity}
        areaM2={settings.hallAreaM2 ?? null}
        roomCount={settings.roomCount ?? 16}
        photo={sitePhotos.conference}
        phone={settings.phone}
        whatsapp={settings.whatsapp}
      />

      <section
        id="photos"
        aria-labelledby="photos-title"
        className="mx-auto max-w-6xl scroll-mt-36 px-5 pt-14 pb-10"
      >
        <h2
          id="photos-title"
          className="font-sans text-3xl font-extrabold tracking-tight text-brown-deep"
        >
          Have a look around
        </h2>
        <div className="mt-6">
          <PhotoStrip photos={photos} label="Photos of the venue" />
        </div>
      </section>

      <section id="included" className="scroll-mt-32 bg-brown-deep text-white">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="font-sans text-3xl font-extrabold tracking-tight text-white">
            What you can plan here
          </h2>
          <dl className="mt-8 grid gap-x-10 border-t border-white/20 md:grid-cols-2">
            {offer.map(([term, detail]) => (
              <div key={term} className="border-b border-white/20 py-5">
                <dt className="text-lg font-bold text-gold-light">{term}</dt>
                <dd className="mt-1 text-white/80">{detail}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-white/70">
            Need a projector or a sound system? Ask us in your enquiry and we
            will tell you what we have.
          </p>
        </div>
      </section>

      <PageSections sections={sections} />

      <section
        id="enquire"
        aria-labelledby="enquiry-title"
        className="scroll-mt-32 bg-sand"
      >
        <div className="mx-auto max-w-3xl px-5 py-16">
          <h2 id="enquiry-title" className="text-4xl">
            Tell us about your event
          </h2>
          <p className="mt-3 text-lg text-muted">
            Send us the details and we&apos;ll get back to you to plan it
            together.
          </p>
          <div className="mt-8">
            <NoSsr fallback={<p className="text-muted">Loading the form…</p>}>
              <EventEnquiryForm />
            </NoSsr>
          </div>
        </div>
      </section>
    </>
  );
}
