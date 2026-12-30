import type { Photo } from "@/lib/types";

// Our own photos, cleaned up (exposure, colour, sharpness) and kept in
// public/images. They fill spots until the owner uploads a photo for that
// spot on the dashboard, which then takes over.

export const sitePhotos = {
  guesthouse: {
    id: -1,
    url: "/images/guesthouse.jpg",
    alt: "The Epikaizo team outside the guest house and restaurant",
    sortOrder: 0,
  },
  bunker: {
    id: -2,
    url: "/images/bunker.jpg",
    alt: "The arched dining room inside the old bunker",
    sortOrder: 0,
  },
  conference: {
    id: -3,
    url: "/images/conference.jpg",
    alt: "The conference hall set up with tables, chairs and water for a meeting",
    sortOrder: 0,
  },
} satisfies Record<string, Photo>;
