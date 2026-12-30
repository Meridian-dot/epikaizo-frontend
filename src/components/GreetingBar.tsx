"use client";

import Link from "next/link";
import { useOutapiTime } from "@/components/useOutapiTime";
import { formatTime, minutesOf } from "@/lib/format";
import type { PublicSettings } from "@/lib/types";

// A thin bar above the header: the greeting and time in Outapi on the left,
// and what the restaurant is doing right now on the right.

function kitchenMessage(minutes: number, settings: PublicSettings) {
  const { openingTime, closingTime } = settings.restaurant;
  const open = minutesOf(openingTime);
  const close = minutesOf(closingTime);
  if (minutes < open)
    return {
      open: false,
      text: `The restaurant opens at ${formatTime(openingTime)}`,
    };
  if (minutes >= close)
    return {
      open: false,
      text: `The restaurant opens again at ${formatTime(openingTime)}`,
    };
  if (close - minutes <= 60)
    return {
      open: true,
      text: `Last orders: we close at ${formatTime(closingTime)}`,
    };
  if (minutes < 11 * 60) return { open: true, text: "Time for breakfast" };
  if (minutes >= 12 * 60 && minutes < 14 * 60 + 30)
    return { open: true, text: "Time for lunch" };
  if (minutes >= 18 * 60) return { open: true, text: "Time for dinner" };
  return { open: true, text: "The restaurant is open" };
}

export function GreetingBar({ settings }: { settings: PublicSettings }) {
  const now = useOutapiTime();
  const kitchen = now ? kitchenMessage(now.minutesOfDay, settings) : null;
  return (
    <div className="bg-brown text-sm text-white/90">
      <div className="mx-auto flex min-h-8 max-w-6xl items-center justify-between gap-3 px-5 py-1.5">
        <p className="truncate">
          {now ? (
            <>
              <span className="font-bold text-gold-light">
                {now.greeting.english}
              </span>
              <span className="hidden sm:inline">
                {" "}
                from Outapi, where it&apos;s{" "}
                <span className="tabular-nums">{now.time}</span>
              </span>
            </>
          ) : (
            <span className="text-white/70">Welcome to Outapi</span>
          )}
        </p>
        {kitchen && (
          <Link
            href="/restaurant"
            className="flex shrink-0 items-center gap-2 font-bold text-gold-light hover:text-white"
          >
            <span
              aria-hidden="true"
              className={`size-2 rounded-full ${kitchen.open ? "bg-[#7ac47f]" : "bg-white/40"}`}
            />
            {kitchen.text}
          </Link>
        )}
      </div>
    </div>
  );
}
