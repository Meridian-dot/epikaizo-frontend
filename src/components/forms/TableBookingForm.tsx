"use client";

import { useEffect, useState, useTransition } from "react";
import {
  Confirmation,
  ConsentLine,
  ContactFields,
  Field,
  FormError,
  readContact,
  Stepper,
} from "@/components/forms/FormBits";
import {
  ItemPicker,
  summarise,
  type Quantities,
  type Sides,
} from "@/components/forms/ItemPicker";
import { btn, field } from "@/components/ui";
import { checkTableSlots, submitTableBooking } from "@/lib/actions";
import {
  addDays,
  formatDate,
  formatMoney,
  formatTime,
  minutesOf,
  outapiNow,
} from "@/lib/format";
import type {
  MenuCategory,
  PublicSettings,
  RequestReceived,
  TableSlot,
} from "@/lib/types";

function slotsFor(settings: PublicSettings) {
  const { openingTime, closingTime, slotMinutes } = settings.restaurant;
  const open = minutesOf(openingTime);
  const close = minutesOf(closingTime);
  const step = Math.max(15, slotMinutes);
  const slots: { start: string; end: string }[] = [];
  for (let m = open; m < close; m += step) {
    const end = Math.min(m + step, close);
    const hhmm = (x: number) =>
      `${String(Math.floor(x / 60)).padStart(2, "0")}:${String(x % 60).padStart(2, "0")}`;
    slots.push({ start: hhmm(m), end: hhmm(end) });
  }
  return slots;
}

const slotName = (start: string) => {
  const h = Number(start.slice(0, 2));
  if (h < 12) return "Morning";
  if (h < 17) return "Afternoon";
  return "Evening";
};

export function TableBookingForm({
  menu,
  settings,
}: {
  menu: MenuCategory[];
  settings: PublicSettings;
}) {
  const now = outapiNow();
  const slots = slotsFor(settings);
  const [date, setDate] = useState(now.date);
  const [slot, setSlot] = useState<string | null>(null);
  const [party, setParty] = useState(2);
  const [notes, setNotes] = useState("");
  const [wantsFood, setWantsFood] = useState(false);
  const [quantities, setQuantities] = useState<Quantities>({});
  const [sides, setSides] = useState<Sides>({});
  const [error, setError] = useState<string | null>(null);
  const [received, setReceived] = useState<RequestReceived | null>(null);
  const [pending, startTransition] = useTransition();

  const isToday = date === now.date;
  // Which times still have seats, from the API. If it can't be reached, every
  // time is offered and the API has the final say when the form is sent.
  const [seats, setSeats] = useState<{ key: string; slots: TableSlot[] }>();
  const seatsKey = `${date}|${party}`;
  useEffect(() => {
    let cancelled = false;
    const [day, people] = seatsKey.split("|");
    checkTableSlots(day, Number(people))
      .then((found) => {
        if (!cancelled && found) setSeats({ key: seatsKey, slots: found });
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [seatsKey]);
  const known = seats?.key === seatsKey ? seats.slots : null;
  const slotOver = (s: { start: string }) =>
    isToday && minutesOf(s.start) <= now.minutesOfDay;
  const slotFull = (s: { start: string }) =>
    known?.find((k) => k.time === s.start)?.available === false;
  const allOver = slots.every(slotOver);
  const noticeMinutes = settings.foodOrders.preOrderNoticeHours * 60;
  const canPreOrder =
    !slot || !isToday || minutesOf(slot) - now.minutesOfDay >= noticeMinutes;
  const order = summarise(
    menu,
    wantsFood && canPreOrder ? quantities : {},
    sides,
  );

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const sent = readContact(e.currentTarget);
    if (!slot) {
      setError("Please choose a time.");
      return;
    }
    setError(null);
    startTransition(async () => {
      const result = await submitTableBooking({
        date,
        timeSlot: slot,
        partySize: party,
        guestName: sent.name,
        email: sent.email,
        phone: sent.phone,
        notes: notes.trim(),
        preOrder: order.lines.map((l) => ({
          menuItemId: l.item.id,
          quantity: l.quantity,
          ...(l.side ? { side: l.side } : {}),
        })),
      });
      if (result.ok) {
        setReceived(result.received);
        window.scrollTo({ top: 0 });
      } else setError(result.message);
    });
  };

  if (received && slot) {
    return (
      <Confirmation received={received} title="Your table request is in">
        <p>
          {party} {party === 1 ? "person" : "people"}, {formatDate(date)}, from{" "}
          {formatTime(slot)}.
        </p>
        {order.count > 0 && (
          <p>
            Your food ({order.count} {order.count === 1 ? "item" : "items"},{" "}
            {formatMoney(order.subtotal)}) will be ready when you arrive. Pay at
            the table.
          </p>
        )}
        <p>We will call or email you to confirm.</p>
      </Confirmation>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
      <div className="min-w-0 space-y-10">
        <fieldset>
          <legend className="font-display text-2xl text-brown">
            1. When are you coming?
          </legend>
          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            <Field label="Date">
              {(id) => (
                <input
                  id={id}
                  type="date"
                  className={field.input}
                  min={now.date}
                  max={addDays(now.date, 180)}
                  required
                  value={date}
                  onChange={(e) => {
                    setDate(e.target.value);
                    setSlot(null);
                  }}
                />
              )}
            </Field>
            <div>
              <p className={field.label}>How many people?</p>
              <div className="mt-2">
                <Stepper
                  label="People"
                  value={party}
                  min={1}
                  max={settings.restaurant.maxCoversPerSlot}
                  onChange={setParty}
                />
              </div>
            </div>
          </div>
          <Field label="Time" className="mt-6">
            {(id) => (
              <select
                id={id}
                className={`${field.input} sm:max-w-xs`}
                required
                value={slot ?? ""}
                onChange={(e) => setSlot(e.target.value || null)}
              >
                <option value="">Choose a time</option>
                {["Morning", "Afternoon", "Evening"].map((part) => {
                  const times = slots.filter((s) => slotName(s.start) === part);
                  return times.length === 0 ? null : (
                    <optgroup key={part} label={part}>
                      {times.map((s) => (
                        <option
                          key={s.start}
                          value={s.start}
                          disabled={slotOver(s) || slotFull(s)}
                        >
                          {formatTime(s.start)}
                          {!slotOver(s) && slotFull(s) ? " (full)" : ""}
                        </option>
                      ))}
                    </optgroup>
                  );
                })}
              </select>
            )}
          </Field>
          {isToday && allOver && (
            <p className="mt-3 font-bold text-brown">
              We&apos;re done for today. Please choose another day.
            </p>
          )}
        </fieldset>

        <fieldset>
          <legend className="font-display text-2xl text-brown">
            2. Your details
          </legend>
          <div className="mt-4 space-y-5">
            <ContactFields />
            <Field
              label="Anything we should know? (optional)"
              hint="A birthday, a high chair, a group."
            >
              {(id, hint) => (
                <textarea
                  id={id}
                  aria-describedby={hint}
                  rows={2}
                  className={field.input}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              )}
            </Field>
          </div>
        </fieldset>

        <fieldset className="rounded-3xl bg-sand p-5 sm:p-6">
          <legend className="sr-only">
            3. Food ready when you arrive (optional)
          </legend>
          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              checked={wantsFood}
              onChange={(e) => setWantsFood(e.target.checked)}
              className="mt-1 size-5 accent-[#3e160c]"
            />
            <span>
              <span className="block font-display text-2xl text-brown">
                3. Have your food ready when you arrive
              </span>
              <span className="text-muted">
                Optional. Order at least{" "}
                {settings.foodOrders.preOrderNoticeHours} hours ahead.
              </span>
            </span>
          </label>
          {wantsFood &&
            (canPreOrder ? (
              <div className="mt-5">
                <ItemPicker
                  menu={menu}
                  quantities={quantities}
                  onChange={setQuantities}
                  sides={sides}
                  onSidesChange={setSides}
                />
              </div>
            ) : (
              <p className="mt-4 font-bold text-brown">
                That time is less than {settings.foodOrders.preOrderNoticeHours}{" "}
                hours away, so please order when you arrive.
              </p>
            ))}
        </fieldset>
      </div>

      <aside className="lg:sticky lg:top-36 lg:self-start">
        <div className="rounded-3xl bg-brown p-6 text-white">
          <h2 className="text-2xl text-gold-light">Your table</h2>
          <dl className="mt-4 space-y-2 text-white/85">
            <div className="flex justify-between gap-4">
              <dt>Date</dt>
              <dd className="font-bold text-white">
                {date ? formatDate(date) : "Choose a date"}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>Time</dt>
              <dd className="font-bold text-white">
                {slot ? `From ${formatTime(slot)}` : "Choose a time"}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>People</dt>
              <dd className="font-bold text-white">{party}</dd>
            </div>
          </dl>
          {order.count > 0 && (
            <div className="mt-5 border-t border-white/20 pt-4">
              <p className="font-bold text-gold-light">Food ready on arrival</p>
              <ul className="mt-2 space-y-1 text-sm text-white/85">
                {order.lines.map((l) => (
                  <li key={l.item.id} className="flex justify-between gap-3">
                    <span>
                      {l.quantity} × {l.item.name}
                      {l.side ? ` with ${l.side}` : ""}
                    </span>
                    <span>{formatMoney(l.item.price * l.quantity)}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 flex justify-between font-bold">
                <span>Food total</span>
                <span>{formatMoney(order.subtotal)}</span>
              </p>
            </div>
          )}
          <p className="mt-4 text-sm text-white/70">
            No payment now. Pay at the restaurant.
          </p>
        </div>
        <div className="mt-5 space-y-4">
          <FormError message={error} />
          <button
            type="submit"
            disabled={pending}
            className={`${btn.gold} w-full`}
          >
            {pending ? "Sending…" : "Request my table"}
          </button>
          <ConsentLine />
        </div>
      </aside>
    </form>
  );
}
