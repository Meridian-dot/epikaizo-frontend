"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { WovenBand } from "@/components/Patterns";
import {
  phaseOf,
  useOutapiTime,
  type DayPhase,
} from "@/components/useOutapiTime";
import { btn } from "@/components/ui";
import { sitePhotos } from "@/content/photos";
import { paragraphs } from "@/lib/format";

// The home page hero: the guest house itself, under a sky that follows the
// real time of day in Outapi. The sun or moon crosses above the roof, stars
// come out at night, and the building darkens with the light. The scene shifts
// gently with the pointer and scroll (not with reduced motion).

const skies: Record<
  DayPhase,
  {
    top: string;
    mid: string;
    low: string;
    sun: string;
    light: boolean;
    photo: string; // how the light falls on the building
  }
> = {
  dawn: {
    top: "#4a1e14",
    mid: "#a2522c",
    low: "#ecb769",
    sun: "#f6d48a",
    light: false,
    photo: "brightness(0.85) sepia(0.25) saturate(1.1)",
  },
  day: {
    top: "#efdcb2",
    mid: "#f6ead0",
    low: "#fbf4e4",
    sun: "#ffffff",
    light: true,
    photo: "none",
  },
  dusk: {
    top: "#3e160c",
    mid: "#943f1e",
    low: "#e2a043",
    sun: "#f4c66a",
    light: false,
    photo: "brightness(0.72) sepia(0.35) saturate(1.2)",
  },
  night: {
    top: "#0f0506",
    mid: "#2c120c",
    low: "#6a3520",
    sun: "#f3ead6",
    light: false,
    photo: "brightness(0.42) saturate(0.75)",
  },
};

export function HomeHero({ title, body }: { title: string; body: string }) {
  const now = useOutapiTime();
  const phase: DayPhase = now ? phaseOf(now.hour) : "dusk";
  const sky = skies[phase];
  const sceneRef = useRef<HTMLDivElement>(null);

  // Gentle parallax: each layer moves a little with the pointer and scroll.
  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let px = 0;
    let frame = 0;
    const apply = () => {
      frame = 0;
      const sy = Math.min(window.scrollY, 600);
      scene.querySelectorAll<HTMLElement>("[data-depth]").forEach((el) => {
        const depth = Number(el.dataset.depth);
        el.style.transform = `translate3d(${px * depth * 18}px, ${sy * depth * -0.12}px, 0)`;
      });
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const onPointer = (e: PointerEvent) => {
      px = e.clientX / window.innerWidth - 0.5;
      queue();
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("scroll", queue, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", queue);
      cancelAnimationFrame(frame);
    };
  }, []);

  // The sun (or moon) travels across the sky with the hour.
  const hour = now ? now.hour + now.minute / 60 : 18.5;
  const dayProgress =
    phase === "night" ? ((hour + 4) % 24) / 9 : (hour - 5) / 15;
  // Kept above the roof on the right, so it never sits behind the headline.
  const progress = Math.min(Math.max(dayProgress, 0), 1);
  const sunX = 50 + progress * 42;
  const sunY = 17 - Math.sin(progress * Math.PI) * 13;
  const textColour = sky.light ? "text-brown" : "text-white";

  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden"
      style={{
        background: `linear-gradient(180deg, ${sky.top} 0%, ${sky.mid} 55%, ${sky.low} 100%)`,
        transition: "background 1.5s ease",
      }}
    >
      <div ref={sceneRef} aria-hidden="true" className="absolute inset-0 -z-10">
        {phase === "night" && (
          <div data-depth="0.15" className="absolute inset-0">
            {Array.from({ length: 60 }, (_, i) => (
              <span
                key={i}
                className="absolute rounded-full bg-white"
                style={{
                  left: `${(i * 37) % 100}%`,
                  top: `${(i * 53) % 60}%`,
                  width: i % 5 === 0 ? 3 : 2,
                  height: i % 5 === 0 ? 3 : 2,
                  opacity: 0.35 + ((i * 7) % 6) / 10,
                }}
              />
            ))}
          </div>
        )}
        <div
          data-depth="0.2"
          className="absolute top-[46%] right-8 size-12 rounded-full blur-[1px] sm:top-[var(--sun-y)] sm:right-auto sm:left-[var(--sun-x)] sm:size-24"
          style={{
            ["--sun-x" as string]: `${sunX}%`,
            ["--sun-y" as string]: `${sunY}%`,
            background: sky.sun,
            boxShadow: `0 0 80px 30px ${sky.sun}66`,
            transition: "left 2s ease, top 2s ease",
          }}
        />
        {/* The guest house. Its flat roofline meets the sky. */}
        <div className="absolute inset-x-0 bottom-0 h-[42%] md:left-auto md:h-[74%] md:w-[56%]">
          <Image
            src={sitePhotos.guesthouse.url}
            alt=""
            fill
            priority
            sizes="(min-width: 768px) 56vw, 100vw"
            className="object-cover object-[50%_8%] md:[mask-image:linear-gradient(90deg,transparent,#000_28%)]"
            style={{ filter: sky.photo, transition: "filter 1.5s ease" }}
          />
        </div>
      </div>

      <div
        className={`mx-auto flex min-h-[88svh] max-w-6xl flex-col px-5 pt-14 pb-[26rem] sm:pt-20 md:justify-center md:pb-28 ${textColour}`}
      >
        <p className="animate-rise text-sm font-bold tracking-[0.2em] uppercase opacity-90">
          {now ? (
            <>
              {now.greeting.english} from Outapi ·{" "}
              <span className="tabular-nums">{now.time}</span>
            </>
          ) : (
            "Welcome to Outapi"
          )}
        </p>
        <h1
          id="hero-title"
          className={`mt-4 animate-rise text-[clamp(3rem,8.2vw,7.5rem)] leading-[0.98] text-balance [animation-delay:120ms] md:max-w-[62%] ${textColour}`}
        >
          {title}
        </h1>
        <div className="mt-6 max-w-md animate-rise space-y-3 text-lg [animation-delay:240ms] sm:text-xl">
          {paragraphs(body).map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div className="mt-8 flex animate-rise flex-wrap gap-3 [animation-delay:360ms]">
          <Link href="/rooms" className={btn.gold}>
            Explore our rooms
          </Link>
          <Link
            href="/restaurant"
            className={sky.light ? btn.outlineBrown : btn.outlineLight}
          >
            Discover our restaurant
          </Link>
        </div>
      </div>
      <WovenBand className="absolute inset-x-0 bottom-0 bg-brown-deep" />
    </section>
  );
}
