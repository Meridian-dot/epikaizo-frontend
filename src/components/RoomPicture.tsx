import { Photo } from "@/components/Photo";
import { BasketMotif } from "@/components/Patterns";
import { BedDiagram } from "@/components/RoomVisuals";
import type { Room } from "@/lib/types";

// A room's main photo, or a drawing of its beds until one is uploaded.
export function RoomPicture({
  room,
  className = "",
  sizes,
}: {
  room: Room;
  className?: string;
  sizes?: string;
}) {
  const photo = [...room.photos].sort((a, b) => a.sortOrder - b.sortOrder)[0];
  if (photo)
    return (
      <Photo
        photo={photo}
        label={room.name}
        className={className}
        sizes={sizes}
      />
    );
  const setup = [...room.setups].sort((a, b) => a.sortOrder - b.sortOrder)[0];
  return (
    <div
      role="img"
      aria-label={`Drawing of the beds in the ${room.name}`}
      className={`relative flex items-center justify-center overflow-hidden bg-sand-deep ${className}`}
    >
      <BasketMotif
        className="absolute -right-1/4 -bottom-1/3 size-[90%] max-w-none opacity-[0.14]"
        colour="#8a6c1c"
      />
      <BedDiagram
        setupName={setup?.name ?? room.name}
        className="relative h-1/2 w-1/2"
      />
    </div>
  );
}
