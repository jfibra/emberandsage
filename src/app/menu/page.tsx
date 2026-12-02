"use client";

import React, { useState } from "react";
import { MENU_ITEMS, type MenuItem } from "@/data/menu";

const COURSES: Array<"All" | MenuItem["course"]> = [
  "All",
  "Small Plates",
  "Wood-Fired Mains",
  "Tasting Menu",
  "Desserts",
  "Cellar Pairings",
];

const DIETARY: Array<"All" | "Signature" | "GF" | "Vegetarian"> = [
  "All",
  "Signature",
  "GF",
  "Vegetarian",
];

export default function MenuPage() {
  const [course, setCourse] = useState<"All" | MenuItem["course"]>("All");
  const [diet, setDiet] = useState<"All" | "Signature" | "GF" | "Vegetarian">("All");

  const items = MENU_ITEMS.filter((item) => {
    const matchCourse = course === "All" || item.course === course;
    const matchDiet = diet === "All" || item.tags.includes(diet);
    return matchCourse && matchDiet;
  });

  return (
    <div>
      {/* Dark Atmospheric Header */}
      <section className="relative bg-[#141210] pt-32 pb-16 text-center text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <span className="font-script block text-4xl text-[#C5AB6B]">
            Autumn / Winter Hearth
          </span>
          <h1 className="mt-1 font-culinary text-4xl font-bold uppercase tracking-wider sm:text-5xl">
            Evening Menu
          </h1>
          <div className="mx-auto my-4 h-px w-12 bg-[#C5AB6B]" />
          <p className="mx-auto max-w-xl text-sm text-neutral-300">
            Filter by course or dietary preference. All ingredients are sourced
            from Northern California organic farms and day-boat fisheries.
          </p>
        </div>
      </section>

      {/* Light Classic Bistro Menu Surface */}
      <section className="bg-[#F6F5F2] py-16 text-[#222222]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Course Tabs */}
          <div className="flex flex-wrap justify-center gap-2">
            {COURSES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCourse(c)}
                className={`rounded-full px-5 py-2 text-xs font-bold uppercase tracking-wider transition ${
                  course === c
                    ? "bg-[#C5AB6B] text-white"
                    : "border border-[#E5DEC9] bg-white text-[#555555] hover:border-[#C5AB6B] hover:text-[#222222]"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Dietary Filters */}
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {DIETARY.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDiet(d)}
                className={`rounded-xs px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-widest transition ${
                  diet === d
                    ? "bg-[#141210] text-[#C5AB6B]"
                    : "border border-neutral-300 bg-transparent text-[#6E6E6E] hover:border-[#141210] hover:text-[#141210]"
                }`}
              >
                {d === "All" ? "All Preferences" : d}
              </button>
            ))}
          </div>

          {/* Menu List */}
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between border border-[#E5DEC9] bg-white p-6 shadow-xs transition hover:border-[#C5AB6B]"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 border-b border-dotted border-neutral-300 pb-3">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#C5AB6B]">
                        {item.course}
                      </span>
                      <h2 className="mt-0.5 font-culinary text-xl font-bold text-[#222222]">
                        {item.name}
                      </h2>
                    </div>
                    <span className="font-culinary text-xl font-bold text-[#C5AB6B]">
                      ${item.price}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#6E6E6E]">
                    {item.description}
                  </p>
                </div>
                {item.tags.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-[#E5DEC9] bg-[#F8F5EF] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-[#6E6E6E]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
