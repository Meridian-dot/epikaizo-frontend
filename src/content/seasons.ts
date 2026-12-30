// Small seasonal touches: a coloured strip and a greeting under the header.
// Same days and colours as the dashboard (epikaizo-backend web/lib/themes.ts).
// Days are "MM-DD" in Outapi time, first and last day included.
export type Season = {
  from: string;
  to: string;
  greeting: string;
  strip: string;
};

const newYear = {
  greeting: "🎆 Happy New Year from all of us",
  strip: "linear-gradient(90deg,#3e160c,#b9942c,#f3e3b3,#b9942c,#3e160c)",
};

const seasons: Season[] = [
  { from: "12-27", to: "12-31", ...newYear },
  { from: "01-01", to: "01-05", ...newYear },
  {
    from: "02-10",
    to: "02-14",
    greeting: "❤️ Happy Valentine's Day",
    strip: "linear-gradient(90deg,#7f1d1d,#e11d48,#fda4af,#e11d48,#7f1d1d)",
  },
  {
    // The flag's colours: blue, red and green with white, and the sun's gold.
    from: "03-15",
    to: "03-22",
    greeting: "🇳🇦 Happy Independence Day, Namibia",
    strip:
      "linear-gradient(90deg,#003580 0 30%,#fff 30% 33%,#d21034 33% 64%,#fff 64% 67%,#009543 67% 94%,#ffce00 94%)",
  },
  {
    from: "12-10",
    to: "12-26",
    greeting: "🎄 Merry Christmas from Epikaizo",
    strip:
      "repeating-linear-gradient(90deg,#14532d 0 40px,#b9942c 40px 46px,#991b1b 46px 86px,#b9942c 86px 92px)",
  },
];

export function seasonOn(date: string): Season | null {
  const day = date.slice(5);
  return seasons.find((s) => s.from <= day && day <= s.to) ?? null;
}
