import Link from "next/link";
import { Flame } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#141210] text-[#9E968B]">
      <div className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <div className="inline-flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#C5AB6B] text-[#141210]">
            <Flame className="h-4.5 w-4.5" />
          </div>
          <span className="font-culinary text-xl font-bold uppercase tracking-widest text-white">
            Ember &amp; Sage
          </span>
        </div>

        <div className="mt-10 grid gap-8 border-y border-white/10 py-10 text-sm md:grid-cols-3">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.22em] text-[#C5AB6B]">
              Address
            </h4>
            <p className="mt-3 text-neutral-300">482 Jackson Street</p>
            <p className="text-neutral-400">San Francisco, CA 94111</p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.22em] text-[#C5AB6B]">
              Dinner Hours
            </h4>
            <p className="mt-3 text-neutral-300">Tue – Thu: 5:30 PM – 10:00 PM</p>
            <p className="text-neutral-400">Fri – Sun: 5:00 PM – 11:00 PM</p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.22em] text-[#C5AB6B]">
              Reservations
            </h4>
            <p className="mt-3 font-semibold text-white">+1 (415) 555-0198</p>
            <Link
              href="/reservations"
              className="mt-1 inline-block text-xs uppercase tracking-widest text-[#C5AB6B] hover:underline"
            >
              Book Online →
            </Link>
          </div>
        </div>

        <p className="mt-8 text-xs text-neutral-500">
          © 2026 Ember &amp; Sage Kitchen (Portfolio Demo). All rights reserved.
        </p>
      </div>
    </footer>
  );
}
