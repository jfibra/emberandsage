import Link from "next/link";
import { ArrowUpRight, Wine, Star } from "lucide-react";
import { MENU_ITEMS } from "@/data/menu";

export default function HomePage() {
  const seasonal = MENU_ITEMS.slice(0, 4);
  const evening = MENU_ITEMS.filter((m) => m.tags.includes("Signature")).slice(0, 6);

  return (
    <>
      {/* Classic Centered Gold-Ornament Hero (The7 Restaurant) */}
      <section className="relative flex min-h-[86vh] items-center overflow-hidden pt-20">
        <img
          src="/images/hero-hearth.jpg"
          alt="Ember & Sage Hearth Dining Room"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141210]/90 via-[#141210]/55 to-[#141210]/65" />

        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6">
          <span className="font-script block text-5xl text-[#C5AB6B] sm:text-6xl">
            Welcome to
          </span>
          <h1 className="mt-2 font-culinary text-4xl leading-tight font-bold uppercase tracking-wider text-white sm:text-6xl lg:text-7xl">
            Ember &amp; Sage Kitchen
          </h1>
          <div className="mx-auto my-5 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-[#C5AB6B]/70" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#C5AB6B]" />
            <span className="h-px w-12 bg-[#C5AB6B]/70" />
          </div>
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-[#E2DCD2] sm:text-base">
            Dry-aged pasture cuts seared over live California white oak,
            day-boat shellfish, and 650+ old-world cellar selections in Jackson Square.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href="/reservations"
              className="inline-flex items-center gap-2 rounded-full bg-[#C5AB6B] px-8 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-[#141210] transition hover:bg-white"
            >
              Reserve a Table <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 rounded-full border border-[#C5AB6B] px-8 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-[#C5AB6B] transition hover:bg-[#C5AB6B] hover:text-[#141210]"
            >
              View Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* Discover / OUR HISTORY (Signature The7 Restaurant White Split Section) */}
      <section className="bg-white py-20 text-[#222222] lg:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            <img
              src="/images/dish-ribeye.jpg"
              alt="45-Day Oak Ribeye"
              className="h-72 w-full object-cover"
            />
            <img
              src="/images/wine-cellar.jpg"
              alt="Grand Cru Wine Cellar"
              className="mt-8 h-72 w-full object-cover"
            />
          </div>
          <div className="lg:col-span-6">
            <span className="font-script block text-4xl text-[#C5AB6B]">
              Discover
            </span>
            <h2 className="mt-1 font-culinary text-3xl font-bold uppercase tracking-wider text-[#222222]">
              Our History
            </h2>
            <div className="my-4 h-px w-12 bg-[#C5AB6B]" />
            <p className="text-sm leading-relaxed text-[#6E6E6E]">
              Founded by Executive Chef Julien Morel and Master Sommelier Elena Rostova,
              Ember &amp; Sage revolves around a 14-foot brick and steel hearth fueled
              exclusively by seasoned California white oak and orchard applewood.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#6E6E6E]">
              Every evening&apos;s tasting ledger is printed fresh at 3:00 PM from Northern
              California ranches, coastal day-boat fishermen, and biodynamic vineyards.
            </p>
            <Link
              href="/about"
              className="mt-7 inline-block rounded-full bg-[#C5AB6B] px-7 py-3 text-xs font-bold uppercase tracking-[0.18em] text-white transition hover:bg-[#141210]"
            >
              Read More
            </Link>
          </div>
        </div>
      </section>

      {/* Check out our / SEASONAL OFFERS (The7 Restaurant Split Image + Classic White Menu Card) */}
      <section className="bg-[#F6F5F2] py-20 text-[#222222] lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="font-script block text-4xl text-[#C5AB6B]">
              Check out our
            </span>
            <h2 className="mt-1 font-culinary text-3xl font-bold uppercase tracking-wider text-[#222222] sm:text-4xl">
              Seasonal Offers
            </h2>
            <div className="mx-auto mt-3 flex items-center justify-center gap-2">
              <span className="h-px w-8 bg-[#C5AB6B]" />
              <span className="h-1.5 w-1.5 rotate-45 bg-[#C5AB6B]" />
              <span className="h-px w-8 bg-[#C5AB6B]" />
            </div>
          </div>

          <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-12">
            <div className="overflow-hidden lg:col-span-6">
              <img
                src="/images/dish-scallops.jpg"
                alt="Seasonal Hearth Dishes"
                className="h-full min-h-[340px] w-full object-cover"
              />
            </div>
            <div className="border border-[#E5DEC9] bg-white p-8 shadow-xs lg:col-span-6 lg:p-10">
              <h3 className="text-center font-culinary text-xl font-bold uppercase tracking-widest text-[#222222]">
                Hearth Specials
              </h3>
              <div className="mx-auto my-3 h-px w-10 bg-[#C5AB6B]" />
              <div className="mt-6 space-y-5">
                {seasonal.map((item) => (
                  <div key={item.id} className="border-b border-dotted border-neutral-300 pb-4 last:border-0 last:pb-0">
                    <div className="flex items-baseline justify-between gap-4">
                      <h4 className="font-culinary text-base font-bold text-[#222222]">
                        {item.name}
                      </h4>
                      <span className="font-culinary text-base font-bold text-[#C5AB6B]">
                        ${item.price}.00
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#7A7A7A]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Evening Highlights 2-Column Ledger */}
          <div className="mt-16 text-center">
            <span className="font-script block text-4xl text-[#C5AB6B]">
              Tasty dishes
            </span>
            <h3 className="mt-1 font-culinary text-2xl font-bold uppercase tracking-wider text-[#222222]">
              Evening Tasting Ledger
            </h3>
          </div>

          <div className="mt-10 grid gap-x-12 gap-y-6 md:grid-cols-2">
            {evening.map((item) => (
              <div key={item.id} className="border-b border-dotted border-neutral-300 pb-4">
                <div className="flex items-baseline justify-between gap-4">
                  <h4 className="font-culinary text-base font-bold text-[#222222]">
                    {item.name}
                  </h4>
                  <span className="font-culinary text-base font-bold text-[#C5AB6B]">
                    ${item.price}.00
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#7A7A7A]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 rounded-full bg-[#C5AB6B] px-8 py-3 text-xs font-bold uppercase tracking-[0.18em] text-white transition hover:bg-[#141210]"
            >
              View Full Menu <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* What people SAY ABOUT US (The7 Restaurant Press / Review Band) */}
      <section className="bg-white py-20 text-center text-[#222222]">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <span className="font-script block text-4xl text-[#C5AB6B]">
            What people
          </span>
          <h2 className="mt-1 font-culinary text-3xl font-bold uppercase tracking-wider text-[#222222]">
            Say About Us
          </h2>
          <div className="mx-auto my-4 h-px w-10 bg-[#C5AB6B]" />
          <p className="mt-6 text-base italic leading-relaxed text-[#6E6E6E]">
            &ldquo;The 45-day white-oak ribeye and charred diver scallops deliver
            an extraordinary mastery of live fire. Paired with the sommelier&apos;s
            Burgundy selection, it is San Francisco&apos;s finest dining room.&rdquo;
          </p>
          <div className="mt-5 flex justify-center gap-1 text-[#C5AB6B]">
            {[1, 2, 3, 4, 5].map((n) => (
              <Star key={n} className="h-4 w-4 fill-[#C5AB6B]" />
            ))}
          </div>
          <p className="mt-3 text-xs font-bold uppercase tracking-widest text-[#222222]">
            Claire Vance — Culinary Chronicle
          </p>
        </div>
      </section>

      {/* Reserve A TABLE Band (Dark Charcoal Atmospheric Overlay) */}
      <section className="relative overflow-hidden bg-[#141210] py-20 text-white">
        <img
          src="/images/wine-cellar.jpg"
          alt="Ember & Sage Wine Vault"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="font-script block text-4xl text-[#C5AB6B]">
            Reserve
          </span>
          <h2 className="mt-1 font-culinary text-3xl font-bold uppercase tracking-wider text-white sm:text-4xl">
            A Table Around The Hearth
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-neutral-300">
            Book the main dining room, the chef&apos;s live-fire counter, or our
            private 16-seat glass wine vault for an unforgettable evening.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/reservations"
              className="inline-flex items-center gap-2 rounded-full bg-[#C5AB6B] px-8 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-[#141210] transition hover:bg-white"
            >
              <Wine className="h-4 w-4" />
              Book Table Now
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
