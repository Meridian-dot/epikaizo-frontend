import { useId } from "react";

// Faint pen sketches of a stay with us (key, bed, pizza slice, coffee, roof,
// suitcase, palm, sun), repeated like wallpaper. Decoration only.
export function Doodles({ className = "" }: { className?: string }) {
  const id = `doodles-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 size-full ${className}`}
    >
      <defs>
        <pattern
          id={id}
          width="340"
          height="300"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-6)"
        >
          <g
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* roof and door */}
            <path d="M20 58 L58 24 L98 57 M30 52 V92 H88 V50 M52 92 V70 H67 V92" />
            {/* key */}
            <path d="M150 42 a13 13 0 1 0 .1 .1 M163 43 H206 M194 43 V54 M203 43 V51" />
            {/* sun */}
            <path d="M284 48 a16 16 0 1 0 .1 .1 M268 18 V10 M268 86 V78 M236 48 H228 M308 48 H300 M246 26 L240 20 M290 70 L296 76 M290 26 L296 20 M246 70 L240 76" />
            {/* pizza slice */}
            <path d="M36 142 Q68 122 100 144 L66 208 Z M42 151 Q68 134 93 154 M62 162 a4 4 0 1 0 .1 .1 M76 170 a4 4 0 1 0 .1 .1 M66 186 a3 3 0 1 0 .1 .1" />
            {/* coffee */}
            <path d="M152 152 H194 V176 Q194 194 173 194 Q152 194 152 176 Z M194 158 Q210 158 208 170 Q206 180 193 179 M165 142 Q160 134 166 127 M180 142 Q175 134 181 127 M146 202 H202" />
            {/* palm */}
            <path d="M270 204 Q276 172 270 146 M270 146 Q250 130 236 148 M270 146 Q256 120 242 126 M270 146 Q290 128 304 148 M270 146 Q284 118 298 126 M270 146 V122" />
            {/* bed */}
            <path d="M28 284 V246 M28 270 H106 V284 M106 270 Q106 256 92 256 H54 V270 M34 262 a7 5 0 1 0 14 0 a7 5 0 1 0 -14 0" />
            {/* suitcase */}
            <path d="M152 244 H204 V284 H152 Z M168 244 V234 H188 V244 M164 244 V284 M192 244 V284" />
            {/* plate and fork */}
            <path d="M262 264 a22 22 0 1 0 44 0 a22 22 0 1 0 -44 0 M271 264 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0 M246 244 V284 M240 244 V254 Q240 260 246 260 Q252 260 252 254 V244" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
