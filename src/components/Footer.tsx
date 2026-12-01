import Link from "next/link";
import { Flame } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0A0908] text-[#A89F96]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <Flame className="h-5 w-5 text-[#D46A3C]" />
              <span className="font-culinary text-2xl font-semibold text-[#F5EFE6]">
                Ember <span className="italic text-[#D46A3C]">&amp;</span> Sage
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed">
              Live-fire seasonal tasting kitchen and old-world wine cellar in
              the heart of San Francisco&apos;s Jackson Square.
            </p>
            <p className="mt-4 text-xs text-[#6F6860]">
              Portfolio demo website — fictional restaurant and sample menu.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D46A3C]">
              Dinner Hours
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li>Tue – Thu: 5:30 PM – 10:00 PM</li>
              <li>Fri – Sat: 5:00 PM – 11:00 PM</li>
              <li>Sun: 5:00 PM – 9:30 PM</li>
              <li className="text-[#6F6860]">Mon: Closed</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D46A3C]">
              Visit Us
            </h4>
            <p className="mt-4 text-sm">482 Jackson Street, San Francisco, CA</p>
            <p className="mt-1.5 text-sm text-[#F5EFE6]">+1 (415) 555-0198</p>
            <p className="text-xs">concierge@emberandsage.demo</p>
            <Link
              href="/reservations"
              className="mt-4 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#D46A3C] underline underline-offset-4"
            >
              Book a Table →
            </Link>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-xs text-[#6F6860]">
          © 2026 Ember &amp; Sage Kitchen (Demo Portfolio). All rights reserved.
        </div>
      </div>
    </footer>
  );
}
