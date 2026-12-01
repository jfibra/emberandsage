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
    <div className="pt-28 pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D46A3C]">
            Autumn / Winter Hearth
          </span>
          <h1 className="mt-3 font-culinary text-4xl font-semibold text-[#F5EFE6] sm:text-6xl">
            Evening Menu
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#A89F96]">
            Filter by course or dietary preference. All ingredients are sourced
            from Northern California organic farms and day-boat fisheries.
          </p>
        </div>

        {/* Course Tabs */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {COURSES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCourse(c)}
              className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition ${
                course === c
                  ? "bg-[#D46A3C] text-[#0F0E0D]"
                  : "border border-white/15 bg-[#181614] text-[#F5EFE6] hover:border-[#D46A3C]"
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
              className={`rounded-md px-3 py-1.5 text-[11px] font-semibold uppercase tracking-widest transition ${
                diet === d
                  ? "bg-[#F5EFE6] text-[#0F0E0D]"
                  : "bg-white/5 text-[#A89F96] hover:text-[#F5EFE6]"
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
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#181614] p-6 transition hover:border-[#D46A3C]/50"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D46A3C]">
                      {item.course}
                    </span>
                    <h2 className="mt-1 font-culinary text-2xl font-semibold text-[#F5EFE6]">
                      {item.name}
                    </h2>
                  </div>
                  <span className="font-culinary text-2xl text-[#D46A3C]">
                    ${item.price}
                  </span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A89F96]">
                  {item.description}
                </p>
              </div>
              {item.tags.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-[#D8D0C7]"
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
    </div>
  );
}
