import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Suspense, type ReactNode } from "react";
import { PageLoader } from "@/components/PageLoader";
import { SeasonStrip } from "@/components/SeasonStrip";
import { ScrollToTop } from "@/components/ScrollToTop";
import { VisitTracker } from "@/components/VisitTracker";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { site } from "@/content/site";
import { getSettings } from "@/lib/api";
import "./globals.css";

// Both fonts are open source (SIL Open Font License) and served from our own
// site, so no guest's browser contacts Google for them.
const rozha = localFont({
  src: "../fonts/rozha-one.woff2",
  weight: "400",
  variable: "--font-rozha",
  display: "swap",
});

const karla = localFont({
  src: "../fonts/karla.woff2",
  weight: "200 800",
  variable: "--font-karla",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: site.name, template: `%s | ${site.name}` },
  description: site.description,
};

export const viewport: Viewport = {
  themeColor: "#3e160c",
};

// Header, page and footer. Data comes fresh from the API on every request
// (see src/lib/api.ts), so this part is rendered at request time.
async function SiteFrame({ children }: { children: ReactNode }) {
  const settings = await getSettings();
  return (
    <>
      <ScrollToTop />
      <VisitTracker />
      <SiteHeader settings={settings} />
      <SeasonStrip />
      <main id="main" className="flex-1">
        {children}
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${rozha.variable} ${karla.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Marks that JavaScript runs, so scroll animations can hide content until it is in view. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
      </head>
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only z-50 rounded-full bg-gold px-5 py-3 font-bold text-brown-deep focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <Suspense
          fallback={
            <main id="main" className="flex flex-1 flex-col">
              <PageLoader scene="welcome" message="Opening the doors…" />
            </main>
          }
        >
          <SiteFrame>{children}</SiteFrame>
        </Suspense>
      </body>
    </html>
  );
}
