import Image from "next/image";
import { Intro } from "@/components/openers/Editorial";
import { newTab } from "@/components/ui";

// Contact: the page opens as a postcard from Outapi. The message on the
// left, our address on the right with a stamp and a postmark.

export function ContactOpener({
  title,
  intro,
  address,
  phone,
  whatsapp,
}: {
  title: string;
  intro: string;
  address: string;
  phone: string;
  whatsapp: string;
}) {
  return (
    <section className="bg-brown px-5 pt-10 pb-14 sm:pt-14">
      <div className="mx-auto grid max-w-5xl animate-rise overflow-hidden rounded-xl bg-white shadow-2xl md:-rotate-1 md:grid-cols-2">
        <div className="p-7 sm:p-10">
          <p className="font-display text-xl text-gold-deep italic">
            Greetings from Outapi,
          </p>
          <h1 className="mt-3 text-4xl sm:text-5xl">{title}</h1>
          <Intro body={intro} className="mt-5 text-muted" />
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={`tel:${phone.replace(/\s/g, "")}`}
              className="inline-flex min-h-12 items-center rounded-full bg-brown px-6 py-3 font-bold text-white transition-colors hover:bg-brown-soft"
            >
              Call {phone}
            </a>
            <a
              href={`https://wa.me/${whatsapp.replace(/\D/g, "")}`}
              {...newTab}
              className="inline-flex min-h-12 items-center rounded-full border-2 border-brown px-6 py-3 font-bold text-brown transition-colors hover:bg-brown hover:text-white"
            >
              WhatsApp us
            </a>
          </div>
        </div>

        <div className="relative border-t-2 border-dashed border-line p-7 sm:p-10 md:border-t-0 md:border-l-2">
          {/* Stamp and postmark */}
          <div className="flex justify-end gap-3">
            <div
              aria-hidden="true"
              className="flex size-24 rotate-[-8deg] items-center justify-center rounded-full border-2 border-gold-deep/60 text-center text-[0.6rem] leading-tight font-bold tracking-[0.15em] text-gold-deep/80 uppercase"
            >
              Outapi
              <br />
              Omusati
              <br />
              Namibia
            </div>
            <div
              aria-hidden="true"
              className="w-24 border-4 border-dotted border-gold bg-sand p-1.5"
            >
              <div className="bg-gold-light p-1">
                <Image
                  src="/logo.png"
                  alt=""
                  width={855}
                  height={292}
                  className="my-5 h-auto w-full"
                />
              </div>
            </div>
          </div>
          <div className="mt-8 space-y-0">
            <p className="text-xs font-bold tracking-[0.2em] text-muted uppercase">
              Find us at
            </p>
            {["Epikaizo Guest House", address].map((line) => (
              <p
                key={line}
                className="border-b border-line py-2.5 font-display text-xl text-brown"
              >
                {line}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
