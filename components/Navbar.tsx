"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";

const links = [
  { href: "#about", label: "About" },
  { href: "#menu", label: "Menu" },
  { href: "#experience", label: "The Hub" },
  { href: "#visit", label: "Visit" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onDark = !scrolled;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-cream/90 backdrop-blur-md border-b border-coffee/10 py-3"
          : "bg-gradient-to-b from-coffee-deep/70 via-coffee-deep/30 to-transparent backdrop-blur-[2px] py-5"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="text-2xl md:text-[1.7rem]">
          <Logo variant={onDark ? "light" : "dark"} />
        </Link>

        <ul className="hidden md:flex items-center gap-10 text-sm font-medium tracking-wide">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`hover:text-amber transition-colors relative group ${
                  onDark ? "text-cream/90" : "text-coffee/80"
                }`}
              >
                {l.label}
                <span className="absolute left-0 -bottom-1 w-0 h-px bg-amber transition-all group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-4">
          <span
            className={`flex items-center gap-2 text-xs font-mono uppercase tracking-widest ${
              onDark ? "text-cream/80" : "text-coffee/70"
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-amber animate-glow" />
            Open Now
          </span>
          <Link
            href="/reserve"
            className={`px-5 py-2.5 text-sm font-medium tracking-wide transition-colors ${
              onDark
                ? "bg-amber text-coffee-deep hover:bg-cream"
                : "bg-coffee text-cream hover:bg-amber hover:text-coffee"
            }`}
          >
            Reserve a Seat
          </Link>
        </div>

        <button
          aria-label="Toggle menu"
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setOpen(!open)}
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={`block w-6 h-0.5 transition-all ${
                onDark ? "bg-cream" : "bg-coffee"
              } ${
                open && i === 0 ? "rotate-45 translate-y-2" : ""
              } ${open && i === 1 ? "opacity-0" : ""} ${
                open && i === 2 ? "-rotate-45 -translate-y-2" : ""
              }`}
            />
          ))}
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-cream border-t border-coffee/10 px-6 py-6">
          <ul className="flex flex-col gap-4">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block text-lg font-display text-coffee"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <Link
                href="/reserve"
                className="inline-block mt-2 bg-coffee text-cream px-5 py-2.5 text-sm font-medium"
              >
                Reserve a Seat
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
