import type { Metadata } from "next";
import { TableBookingForm } from "@/components/forms/TableBookingForm";
import { NoSsr } from "@/components/NoSsr";
import { BookingOpener } from "@/components/openers/BookingOpener";
import { getMenu, getSettings } from "@/lib/api";

export const metadata: Metadata = { title: "Book a table" };

export default async function BookTablePage() {
  const [menu, settings] = await Promise.all([getMenu(), getSettings()]);
  return (
    <>
      <BookingOpener
        kind="table"
        title="There's always a seat waiting"
        body="Reserve a table for yourself, your family or a whole group. If you like, order your food ahead and it will be ready when you sit down."
        steps={["Pick a time", "We confirm", "Your table is ready"]}
      />
      <div className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
        <NoSsr fallback={<p className="text-muted">Loading the form…</p>}>
          <TableBookingForm menu={menu} settings={settings} />
        </NoSsr>
      </div>
    </>
  );
}
