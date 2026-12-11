"use server";

// Server Action the VisitTracker calls, so the browser never talks to the API
// directly (same as the booking forms in actions.ts).

import { recordVisit } from "@/lib/api";

export async function trackVisit(path: string, newSession: boolean) {
  // Only plain page paths, e.g. /rooms/family-suite. Anything else is ignored.
  if (typeof path !== "string" || !/^\/[A-Za-z0-9\-_/]{0,199}$/.test(path))
    return;
  await recordVisit(path, newSession === true);
}
