import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our Story",
};

export default function AboutPage() {
  return (
    <div>
      <section className="bg-[#141210] pt-32 pb-16 text-center text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <span className="font-script block text-4xl text-[#C5AB6B]">
            Discover
          </span>
          <h1 className="mt-1 font-culinary text-4xl font-bold uppercase tracking-wider sm:text-5xl">
            Our Story
          </h1>
          <div className="mx-auto my-4 h-px w-12 bg-[#C5AB6B]" />
        </div>
      </section>

      <section className="bg-white py-20 text-[#222222]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="font-script block text-4xl text-[#C5AB6B]">
                The Hearth Philosophy
              </span>
              <h2 className="mt-1 font-culinary text-3xl font-bold uppercase tracking-wider text-[#222222] sm:text-4xl">
                Smoke, Patience &amp; Coastal Terroir
              </h2>
              <div className="my-4 h-px w-12 bg-[#C5AB6B]" />
              <p className="text-sm leading-relaxed text-[#6E6E6E]">
                Founded by Executive Chef Julien Morel and Master Sommelier Elena
                Rostova, Ember &amp; Sage revolves around a 14-foot custom brick
                and steel hearth fueled exclusively by seasoned California white
                oak and orchard applewood.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#6E6E6E]">
                Every evening&apos;s menu is printed fresh at 3:00 PM based on
                what our partner ranchers, foragers, and day-boat captains bring
                to the kitchen door.
              </p>
              <Link
                href="/reservations"
                className="mt-8 inline-block rounded-full bg-[#C5AB6B] px-8 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-white transition hover:bg-[#141210]"
              >
                Reserve Your Table
              </Link>
            </div>
            <div className="overflow-hidden border border-[#E5DEC9] lg:col-span-6">
              <img
                src="/images/hero-hearth.jpg"
                alt="Ember & Sage Hearth"
                className="h-[440px] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
