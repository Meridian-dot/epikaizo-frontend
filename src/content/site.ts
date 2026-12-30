// Fixed website text and links. Text the owner can edit (page intros,
// contact details, prices, hours) comes from the API instead, through
// src/lib/api.ts. Copy is from Pen-Sar's "Website copy" (24 Nov 2026).

export const site = {
  name: "Epikaizo Guest House",
  description:
    "A welcoming guest house and restaurant in Outapi, northern Namibia, with rooms in and around a historic cross-shaped bunker. Open since 2011.",
  place: "Outapi · Omusati Region · Namibia",
} as const;

export const mainNav = [
  { href: "/rooms", label: "Rooms" },
  { href: "/restaurant", label: "Restaurant" },
  { href: "/order", label: "Order food" },
  { href: "/events", label: "Meetings & Events" },
  { href: "/about", label: "Our story" },
  { href: "/contact", label: "Contact" },
] as const;

export const footerNav = [
  { href: "/book/room", label: "Request a room" },
  { href: "/book/table", label: "Book a table" },
  { href: "/order", label: "Order food" },
  { href: "/events", label: "Meetings & Events" },
  { href: "/privacy", label: "Privacy policy" },
  { href: "/terms", label: "Booking terms" },
] as const;

// Greetings by time of day in Outapi.
export const greetings = [
  { from: 0, until: 12, english: "Good morning" },
  { from: 12, until: 18, english: "Good afternoon" },
  { from: 18, until: 24, english: "Good evening" },
] as const;

export type StoryChapter = {
  id: string;
  label: string;
  title: string;
  body: string;
  link: { href: string; label: string };
};

// The four arms of the cross-shaped bunker, in the client's own words (27 Dec
// 2026): top = dining room, right = sitting room, bottom = the small rooms,
// left = the museum. Used on the home, rooms and Our story pages.
export const storyChapters: StoryChapter[] = [
  {
    id: "dining",
    label: "Dining room",
    title: "Dinner under the arch",
    body: "The top arm is a dining room beneath the bunker's curved steel roof. It is only used when you ask for it beforehand.",
    link: { href: "/events#enquire", label: "Ask for the dining room" },
  },
  {
    id: "lounge",
    label: "Sitting room",
    title: "A place to sit together",
    body: "The right arm is a shared sitting room. It is there for guests who stay in the bunker.",
    link: { href: "/rooms/compact-bunker", label: "See the bunker rooms" },
  },
  {
    id: "rooms",
    label: "Four small rooms",
    title: "Sleep in the bunker",
    body: "The bottom arm holds four small rooms, each with one 3/4 bed. One person can book a room, or two who don't mind sharing the bed.",
    link: { href: "/book/room?room=compact-bunker", label: "Request one" },
  },
  {
    id: "museum",
    label: "Small museum",
    title: "Pictures and items from the war",
    body: "The left arm is a miniature museum, with pictures and items from the war.",
    link: { href: "/about#bunker", label: "Read the bunker's story" },
  },
];

// The bunker's story. Only what the client has told us: do not add history
// from elsewhere. The client is sending a fuller story and timeline.
export const bunkerStory = [
  "Epikaizo Guest House was built on the foundations of an old military bunker in the shape of a cross. Rather than let it disappear into the past, the bunker was kept and made part of the guest house.",
  "Each arm of the cross has its own use today. One holds four small bedrooms, one a miniature museum with pictures and items from the war, one a sitting room, and one a dining room that opens on request.",
] as const;

export const homeHighlights = [
  {
    title: "More than just a place to stay",
    body: "Established in 2011, Epikaizo has grown into a familiar stop for travellers, locals and visitors passing through Outapi. Whether you are here on business, travelling through the north or simply looking for somewhere to unwind, there is a place for you.",
  },
] as const;

// Dishes that scroll past on the home and restaurant pages.
export const signatureDishes = [
  "Eedhingu",
  "Ekaka",
  "Marathon chicken",
  "Mopane shrimps",
  "Pap with stew",
  "Goat stew",
  "Epikaizo pizza",
  "Ondjove marula oil",
  "Grilled T-bone",
  "Hake & chips",
] as const;
