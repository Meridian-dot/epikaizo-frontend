import Image from "next/image";
import { BasketMotif } from "@/components/Patterns";

// What guests see while a page is on its way (the API can take a while to
// wake up). Each page gets a small scene that fits it: a steaming pot for
// the kitchen, a moon over the rooms, chairs being set out in the hall.
// Every animation stands still with reduced motion; the words always show.

export type LoaderScene =
  "welcome" | "rooms" | "kitchen" | "hall" | "story" | "contact";

function Scene({ scene }: { scene: LoaderScene }) {
  switch (scene) {
    case "rooms":
      return (
        <svg aria-hidden="true" viewBox="0 0 160 120" className="w-44">
          {[
            [22, 26, 0],
            [52, 12, 400],
            [118, 20, 800],
            [138, 52, 200],
            [30, 66, 1000],
            [96, 8, 600],
          ].map(([x, y, d]) => (
            <path
              key={`${x}-${y}`}
              d={`M${x} ${y - 5} L${x + 1.5} ${y - 1.5} L${x + 5} ${y} L${x + 1.5} ${y + 1.5} L${x} ${y + 5} L${x - 1.5} ${y + 1.5} L${x - 5} ${y} L${x - 1.5} ${y - 1.5} Z`}
              fill="#b9942c"
              className="animate-twinkle"
              style={{ animationDelay: `${d}ms` }}
            />
          ))}
          <g className="origin-[80px_56px] animate-sway">
            <circle cx="80" cy="56" r="30" fill="#e8d8a6" />
            <circle cx="94" cy="46" r="27" fill="#faf5ec" />
          </g>
          <path
            d="M20 112 H140 M34 112 V96 H126 V112 M34 96 V88 Q34 84 38 84 H122 Q126 84 126 88 V96"
            fill="none"
            stroke="#3e160c"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="40" y="88" width="22" height="8" rx="3" fill="#b9942c" />
        </svg>
      );
    case "kitchen":
      return (
        <svg aria-hidden="true" viewBox="0 0 160 130" className="w-44">
          {[52, 80, 108].map((x, i) => (
            <path
              key={x}
              d={`M${x} 62 C${x - 8} 50 ${x + 8} 40 ${x} 28 C${x - 8} 18 ${x + 6} 10 ${x} 2`}
              fill="none"
              stroke="#b9942c"
              strokeWidth="4"
              strokeLinecap="round"
              className="animate-steam"
              style={{ animationDelay: `${i * 450}ms` }}
            />
          ))}
          {/* A three-legged pot, as over an open fire */}
          <path
            d="M30 74 H130 C130 104 110 118 80 118 C50 118 30 104 30 74 Z"
            fill="#3e160c"
          />
          <rect x="24" y="68" width="112" height="10" rx="5" fill="#2a0e07" />
          <path
            d="M50 114 L42 128 M110 114 L118 128 M80 118 V128"
            stroke="#2a0e07"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M44 90 H116"
            stroke="#b9942c"
            strokeWidth="3"
            strokeDasharray="6 6"
          />
        </svg>
      );
    case "hall":
      return (
        <svg aria-hidden="true" viewBox="0 0 180 110" className="w-48">
          <rect x="30" y="48" width="120" height="14" rx="3" fill="#3e160c" />
          {[0, 1, 2, 3].map((i) => (
            <g
              key={`top-${i}`}
              className="animate-chair"
              style={{ animationDelay: `${i * 220}ms` }}
            >
              <rect
                x={40 + i * 28}
                y="22"
                width="16"
                height="18"
                rx="4"
                fill="#b9942c"
              />
            </g>
          ))}
          {[0, 1, 2, 3].map((i) => (
            <g
              key={`bottom-${i}`}
              className="animate-chair"
              style={{ animationDelay: `${880 + i * 220}ms` }}
            >
              <rect
                x={40 + i * 28}
                y="70"
                width="16"
                height="18"
                rx="4"
                fill="#b9942c"
              />
            </g>
          ))}
          <path
            d="M12 104 H168"
            stroke="#e6dac6"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      );
    case "story":
      return (
        <div className="w-52 origin-bottom animate-sway">
          <Image
            src="/logo.png"
            alt=""
            width={855}
            height={292}
            className="h-auto w-full"
          />
        </div>
      );
    case "contact":
      return (
        <svg aria-hidden="true" viewBox="0 0 140 120" className="w-40">
          {[0, 1, 2].map((i) => (
            <path
              key={i}
              d={`M${88 + i * 12} ${34 - i * 10} A${24 + i * 14} ${24 + i * 14} 0 0 1 ${112 + i * 14} ${58 + i * 2}`}
              fill="none"
              stroke="#b9942c"
              strokeWidth="5"
              strokeLinecap="round"
              className="animate-twinkle"
              style={{ animationDelay: `${i * 250}ms` }}
            />
          ))}
          <path
            d="M34 26 C28 26 22 32 22 40 C22 76 52 104 86 104 C94 104 100 98 100 92 L100 80 C100 76 97 74 93 73 L78 70 C74 69 71 71 69 74 L65 80 C52 74 44 66 38 54 L44 50 C47 48 49 45 48 41 L45 26 C44 22 41 20 37 20 Z"
            fill="#3e160c"
            className="origin-[60px_62px] animate-ring"
          />
        </svg>
      );
    default:
      return (
        <BasketMotif
          className="size-40 animate-[drift_6s_linear_infinite]"
          colour="#b9942c"
        />
      );
  }
}

export function PageLoader({
  scene = "welcome",
  message,
}: {
  scene?: LoaderScene;
  message: string;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[70svh] flex-col items-center justify-center gap-7 bg-sand px-5 py-20 text-center"
    >
      <Scene scene={scene} />
      <div>
        <p className="font-display text-3xl text-brown sm:text-4xl">
          {message}
        </p>
        <p className="mt-2 text-muted">
          This can take a few seconds. Thank you for waiting.
        </p>
      </div>
      {/* A slow woven progress line */}
      <div
        aria-hidden="true"
        className="relative h-1.5 w-56 overflow-hidden rounded-full bg-line"
      >
        <span className="absolute inset-y-0 left-0 w-1/3 animate-shuttle rounded-full bg-gold" />
      </div>
    </div>
  );
}
