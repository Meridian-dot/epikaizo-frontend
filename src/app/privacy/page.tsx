import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { getSettings } from "@/lib/api";

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "What Epikaizo Guest House does with the details you send us, and your choices.",
};

// Keep this true: when a form, a service or a cookie is added, update it here.
export default async function PrivacyPage() {
  const { phone, email, address } = await getSettings();
  return (
    <LegalPage
      title="Privacy policy"
      intro="What we do with the details you give us when you request a room, book a table, order food or send an enquiry."
      updated="30 December 2026"
      sections={[
        {
          heading: "Who we are",
          body: [
            `Epikaizo Guest House, ${address}, decides how your details are used. For anything about privacy, ask for the manager on ${phone} or write to ${email}.`,
          ],
        },
        {
          heading: "What we collect",
          body: [
            "Only what you type into a form:",
            [
              "Your name and phone number, and your email address where the form asks for it.",
              "For a room: your dates, the room and beds you chose, and how many adults and children are coming.",
              "For a table: the date, time and number of people, and any food you order ahead.",
              "For a food order: what you ordered, your room number if we bring it to you, and how you will pay.",
              "For an event: your organisation, the date, the number of people and what you tell us about it.",
              "Any note you add. Please only mention health matters, such as an allergy, if you want us to act on them.",
            ],
            "Nothing is paid on this website, so we never ask for card or bank details here.",
          ],
        },
        {
          heading: "Why we use it",
          body: [
            "To answer your request, prepare for your visit, contact you about it, and keep the records a business has to keep. You are asked to agree to this when you send a form. If you would rather not use the forms, you can always phone us or walk in.",
            "We do not sell your details, use them for advertising or add you to a mailing list.",
          ],
        },
        {
          heading: "Who sees it",
          body: [
            "Our own staff, who log in with a username and password. We also use a few companies to run this website. They handle your details only to provide their service to us:",
            [
              "Vercel, which hosts the website.",
              "Render, which hosts the booking system behind it.",
              "Neon, which hosts the database where requests are kept.",
              "Brevo, which sends our booking emails.",
              "Cloudinary, which stores the photos on the site. It does not receive your details.",
              "Meridian, the team that built this website and keeps it working.",
            ],
            "We may also have to share details if the law requires it.",
          ],
        },
        {
          heading: "Where it is kept",
          body: [
            "These companies keep data on computers outside Namibia, mainly in Europe and the United States. By sending us a form you agree to your details being stored there.",
          ],
        },
        {
          heading: "How long we keep it",
          body: [
            "For as long as we need it for your visit, for our accounts, or because the law says so. You can ask us to delete it sooner.",
          ],
        },
        {
          heading: "Cookies and visitor numbers",
          body: [
            "This website does not use advertising or tracking cookies, so there is no cookie banner to click away.",
            "We count how many times each page is opened. The count does not record who you are. Your browser remembers, until you close the tab, that your visit was already counted.",
            "Our staff dashboard uses one cookie to keep staff logged in. Guests never receive it.",
            "The map on our contact page comes from Google. It loads only if you tap it, and Google may then set its own cookies. Links to WhatsApp, Instagram and Google take you to their sites, where their own policies apply.",
            "The companies that host the site keep short technical logs, which can include your internet address, to keep it safe and running.",
          ],
        },
        {
          heading: "Your choices",
          body: [
            `You can ask us what we hold about you, ask for a copy, have it corrected, or ask us to delete it. Call ${phone} or email ${email}. We may ask a question or two to be sure it is you.`,
          ],
        },
        {
          heading: "Children",
          body: [
            "Requests should be made by an adult. We only ask how many children are coming, not who they are.",
          ],
        },
        {
          heading: "Changes",
          body: [
            "If we change this policy, the new version will be on this page with a new date at the top.",
          ],
        },
      ]}
    />
  );
}
