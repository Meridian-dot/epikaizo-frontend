import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { getSettings } from "@/lib/api";
import { formatMoneyShort, formatTime } from "@/lib/format";

export const metadata: Metadata = {
  title: "Booking terms",
  description:
    "The rules for staying, dining and ordering at Epikaizo Guest House.",
};

export default async function TermsPage() {
  const s = await getSettings();
  const f = s.foodOrders;
  return (
    <LegalPage
      title="Booking terms"
      intro="The rules for staying, dining and ordering with us, in plain words."
      updated="30 December 2026"
      sections={[
        {
          heading: "A request is not a booking yet",
          body: [
            "What you send from this website is a request. It becomes a booking when we confirm it by phone, WhatsApp or email.",
            "We keep a room aside for up to 48 hours while we answer. If you have not heard from us by then, please call.",
          ],
        },
        {
          heading: "Prices and payment",
          body: [
            "Prices are in Namibian dollars (N$). The price shown when you send your request is the price we use for it, unless there was an obvious mistake, in which case we tell you before we confirm.",
            "There is no deposit and nothing is paid online. You pay for your stay on arrival, by cash, card or EFT. Food orders are paid by cash or card when you get them.",
          ],
        },
        {
          heading: "Cancelling",
          body: [
            "You can cancel a room or table at any time, free of charge. Please tell us as early as you can, so someone else can have it.",
            "If we have to cancel, we tell you as soon as we know. As nothing is paid in advance, there is nothing to refund.",
            "Please cancel a food order before the kitchen starts on it.",
          ],
        },
        {
          heading: "Your stay",
          body: [
            [
              `Check-in is from ${formatTime(s.checkInTime)} and check-out is by ${formatTime(s.checkOutTime)}.`,
              `Leaving later costs ${formatMoneyShort(s.lateCheckOutFeePerHour)} for every hour after ${formatTime(s.checkOutTime)}.`,
              `Children ${s.freeChildAgeMax} and under stay free. They count towards the number of people a room sleeps. Older children pay the adult price.`,
              "We prepare the beds you chose. Tell us before you arrive if you want to change them.",
              "No pets, and no smoking inside the rooms.",
            ],
          ],
        },
        {
          heading: "Food and tables",
          body: [
            `Room service is for guests staying with us, from ${formatTime(f.roomServiceFrom)} to ${formatTime(f.roomServiceUntil)}, and costs ${formatMoneyShort(f.roomServiceFee)} for delivery to your room.`,
            "The times we give for food are estimates.",
            "Tell us about any allergy before you order. Labels such as vegan or lactose-free describe the dish, but everything is cooked in one kitchen, so we can't promise that a dish has no trace of something.",
            "We only serve alcohol to people aged 18 and over.",
          ],
        },
        {
          heading: "Events",
          body: [
            "We agree the date, price, set-up and meals for an event with you directly. Those terms come on top of these ones.",
          ],
        },
        {
          heading: "Your belongings and safety",
          body: [
            "Please look after your belongings and lock your room and car. Follow the safety instructions of our staff, also in the bunker. You are responsible for damage you or your guests cause, beyond normal wear.",
            "Nothing in these terms takes away a right that the law gives you, or our responsibility for harm caused by our own negligence.",
          ],
        },
        {
          heading: "This website",
          body: [
            "We do our best to keep it correct and online, but mistakes happen. If something looks wrong, please call us.",
          ],
        },
        {
          heading: "Law and questions",
          body: [
            `Namibian law applies to these terms. If something is not right, talk to us first: ${s.phone} or ${s.email}.`,
          ],
        },
      ]}
    />
  );
}
