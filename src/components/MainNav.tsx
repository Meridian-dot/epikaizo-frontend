"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { btn } from "@/components/ui";
import { mainNav } from "@/content/site";

// Desktop links: a gold thread draws in under the word and a small bead
// drops in above it on hover, like the woven band under the header.
const navLink = [
  "relative rounded-full px-3 py-2 font-bold text-brown transition-[color,translate] duration-300",
  "hover:-translate-y-0.5 hover:text-brown-deep focus-visible:text-brown-deep",
  "aria-[current=page]:bg-sand-deep aria-[current=page]:text-brown-deep",
  "after:absolute after:inset-x-3 after:bottom-1 after:h-0.5 after:scale-x-0 after:rounded-full after:bg-gold after:transition-transform after:duration-300",
  "hover:after:scale-x-100 focus-visible:after:scale-x-100 aria-[current=page]:after:scale-x-100",
  "before:absolute before:top-0 before:left-1/2 before:size-1.5 before:-translate-x-1/2 before:scale-0 before:rotate-45 before:bg-gold before:opacity-0 before:transition-[scale,opacity] before:duration-300",
  "hover:before:scale-100 hover:before:opacity-100",
].join(" ");

export function MainNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  // Close the mobile menu after navigating.
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Close with Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
        {mainNav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive(item.href) ? "page" : undefined}
            className={navLink}
          >
            {item.label}
          </Link>
        ))}
        <Link
          href="/book/room"
          className={`${btn.gold} ml-2 min-h-11 px-5 py-2 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-gold/30`}
        >
          Book a room
        </Link>
      </nav>

      <div className="flex items-center gap-2 lg:hidden">
        <Link
          href="/book/room"
          className={`${btn.gold} min-h-11 px-4 py-2 text-sm`}
        >
          Book
        </Link>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex size-11 items-center justify-center rounded-full border-2 border-brown text-brown"
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="size-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          >
            {open ? (
              <path d="M6 6 L18 18 M18 6 L6 18" />
            ) : (
              <path d="M4 7 H20 M4 12 H20 M4 17 H20" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="absolute inset-x-0 top-full border-t border-line bg-white shadow-xl lg:hidden"
        >
          <ul className="mx-auto max-w-6xl px-5 py-3">
            {mainNav.map((item, i) => (
              <li
                key={item.href}
                className="animate-rise"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="block border-b border-line py-4 font-display text-2xl text-brown transition-[color,padding] duration-300 hover:pl-2 hover:text-gold-deep aria-[current=page]:text-gold-deep"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="flex flex-wrap gap-3 py-4">
              <Link href="/book/room" className={btn.gold}>
                Request a room
              </Link>
              <Link href="/book/table" className={btn.outlineBrown}>
                Book a table
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </>
  );
}
