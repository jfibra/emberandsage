"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChefHat, Phone, Calendar, MapPin, Menu, X } from "lucide-react";

const LINKS = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "Gallery", href: "/gallery" },
  { label: "Our Story", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Reservations", href: "/reservations" },
];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-[#C5A467]/25 bg-[#141210]/95 backdrop-blur-md"
          : "bg-gradient-to-b from-[#141210]/85 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left Circular Gold Chef Emblem (The7 Restaurant) */}
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#C5A467] text-[#141210] shadow-md">
            <ChefHat className="h-5.5 w-5.5" />
          </span>
          <div className="leading-none">
            <span className="font-culinary block text-xl font-semibold tracking-wide text-white">
              Ember &amp; Sage
            </span>
            <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.26em] text-[#C5A467]">
              Food &amp; Drinks
            </span>
          </div>
        </Link>

        {/* Centered Uppercase Nav */}
        <nav className="hidden items-center gap-7 lg:flex">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`text-xs font-bold uppercase tracking-[0.18em] transition ${
                pathname === l.href
                  ? "text-[#C5A467]"
                  : "text-white/85 hover:text-[#C5A467]"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Right Circular Gold Action Icons (matching The7 Restaurant) */}
        <div className="flex items-center gap-2">
          <Link
            href="/reservations"
            aria-label="Book a table"
            className="hidden h-9 w-9 items-center justify-center rounded-full bg-[#C5A467] text-[#141210] transition hover:bg-white sm:flex"
          >
            <Calendar className="h-4 w-4" />
          </Link>
          <Link
            href="/contact"
            aria-label="Call restaurant"
            className="hidden h-9 w-9 items-center justify-center rounded-full bg-[#C5A467] text-[#141210] transition hover:bg-white sm:flex"
          >
            <Phone className="h-4 w-4" />
          </Link>
          <Link
            href="/contact"
            aria-label="Location"
            className="hidden h-9 w-9 items-center justify-center rounded-full bg-[#C5A467] text-[#141210] transition hover:bg-white sm:flex"
          >
            <MapPin className="h-4 w-4" />
          </Link>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle navigation"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C5A467]/50 text-[#C5A467] lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-[#C5A467]/25 bg-[#141210] px-6 py-6 lg:hidden">
          <nav className="flex flex-col space-y-3.5">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-xs font-bold uppercase tracking-[0.2em] text-[#F8F5EF] hover:text-[#C5A467]"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
