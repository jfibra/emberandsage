import Link from "next/link";
import { ArrowUpRight, Sparkles, Wine } from "lucide-react";
import { MENU_ITEMS } from "@/data/menu";

export default function HomePage() {
  const featured = MENU_ITEMS.filter((m) => m.tags.includes("Signature")).slice(0, 6);

  return (
    <>
      {/* Classic Centered Gold-Ornament Hero (The7 Restaurant) */}
      <section className="relative flex min-h-[88vh] items-center overflow-hidden pt-20">
        <img
          src="/images/hero-hearth.jpg"
          alt="Ember & Sage Hearth Dining Room"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141210] via-[#141210]/60 to-[#141210]/65" />

        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6">
          <div className="flex items-center justify-center gap-4 text-xs font-bold uppercase tracking-[0.28em] text-[#C5A467]">
            <span className="h-px w-10 bg-[#C5A467]" />
            <span>Fine Dining &amp; Wine Cellar</span>
            <span className="h-px w-10 bg-[#C5A467]" />
          </div>

          <h1 className="mt-6 font-culinary text-5xl leading-[1.06] font-semibold text-white sm:text-7xl">
            Artisanal <span className="italic text-[#C5A467]">Wood-Fired</span> Gastronomy
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#E2DCD2] sm:text-lg">
            Dry-aged pasture cuts seared over live California white oak,
            day-boat shellfish, and 650+ old-world cellar selections.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/reservations"
              className="inline-flex items-center gap-2 bg-[#C5A467] px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] text-[#141210] transition hover:bg-white"
            >
              Reserve a Table <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 border border-[#C5A467] px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] text-[#C5A467] transition hover:bg-[#C5A467] hover:text-[#141210]"
            >
              Explore Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* Alternating Light Ivory Culinary Showcase (The7 Restaurant rhythm) */}
      <section className="bg-[#F8F5EF] py-20 text-[#141210] lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#C5A467]">
              From Our Kitchen
            </span>
            <h2 className="mt-2 font-culinary text-4xl font-semibold text-[#141210] sm:text-5xl">
              Signature Hearth Creations
            </h2>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {[
              { title: "45-Day Oak Ribeye", sub: "Live Fire Grill", image: "/images/dish-ribeye.jpg" },
              { title: "Diver Sea Scallops", sub: "Coastal Catch", image: "/images/dish-scallops.jpg" },
              { title: "Grand Cru Cellar", sub: "Sommelier Pairings", image: "/images/wine-cellar.jpg" },
            ].map((card) => (
              <div key={card.title} className="group overflow-hidden border border-[#E5DEC9] bg-white shadow-xs">
                <div className="h-72 overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 text-center">
                  <div className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#C5A467]">
                    {card.sub}
                  </div>
                  <h3 className="mt-1 font-culinary text-2xl font-semibold text-[#141210]">
                    {card.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Evening Menu Ledger */}
      <section className="bg-[#141210] py-20 text-[#F8F5EF] lg:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-[#C5A467]">
              <Sparkles className="h-3.5 w-3.5" /> Chef&apos;s Tasting Ledger
            </span>
            <h2 className="mt-2 font-culinary text-4xl font-semibold text-white sm:text-5xl">
              Evening Highlights
            </h2>
          </div>

          <div className="mt-12 grid gap-x-12 gap-y-7 md:grid-cols-2">
            {featured.map((item) => (
              <div key={item.id} className="border-b border-[#C5A467]/25 pb-5">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-culinary text-xl font-semibold text-white">
                    {item.name}
                  </h3>
                  <span className="font-culinary text-lg font-semibold text-[#C5A467]">
                    ${item.price}
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-[#9E968B]">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 border border-[#C5A467] px-8 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-[#C5A467] transition hover:bg-[#C5A467] hover:text-[#141210]"
            >
              Full Menu &amp; Dietary Filters <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Cellar Reservation Band */}
      <section className="bg-[#F8F5EF] py-20 text-[#141210]">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-8 border border-[#E5DEC9] bg-white p-8 md:flex-row lg:p-12">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#C5A467]">
              <Wine className="h-4 w-4" /> Private Dining &amp; Cellar
            </span>
            <h2 className="mt-2 font-culinary text-3xl font-semibold text-[#141210]">
              Reserve Your Evening Around the Hearth
            </h2>
          </div>
          <Link
            href="/reservations"
            className="shrink-0 bg-[#141210] px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] text-[#C5A467] transition hover:bg-[#C5A467] hover:text-[#141210]"
          >
            Book Table Now
          </Link>
        </div>
      </section>
    </>
  );
}
