import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our Story",
};

export default function AboutPage() {
  return (
    <div className="pt-28 pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D46A3C]">
              The Hearth Philosophy
            </span>
            <h1 className="mt-3 font-culinary text-4xl font-semibold text-[#F5EFE6] sm:text-5xl">
              Smoke, Patience &amp; Coastal Terroir
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#A89F96]">
              Founded by Executive Chef Julien Morel and Master Sommelier Elena
              Rostova, Ember &amp; Sage revolves around a 14-foot custom brick
              and steel hearth fueled exclusively by seasoned California white
              oak and orchard applewood.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#A89F96]">
              Every evening&apos;s menu is printed fresh at 3:00 PM based on
              what our partner ranchers, foragers, and day-boat captains bring
              to the kitchen door.
            </p>
            <Link
              href="/reservations"
              className="mt-8 inline-block rounded-full bg-[#D46A3C] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#0F0E0D] transition hover:bg-[#F5EFE6]"
            >
              Reserve Your Table
            </Link>
          </div>
          <div className="overflow-hidden rounded-2xl border border-white/10 lg:col-span-6">
            <img
              src="/images/hero-hearth.jpg"
              alt="Ember & Sage Hearth"
              className="h-[440px] w-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
