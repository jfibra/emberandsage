"use client";

import React, { useState } from "react";
import { X } from "lucide-react";
import { GALLERY_ITEMS } from "@/data/menu";

export default function GalleryPage() {
  const [selected, setSelected] = useState<(typeof GALLERY_ITEMS)[number] | null>(null);

  return (
    <div className="pt-28 pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D46A3C]">
            Atmosphere &amp; Craft
          </span>
          <h1 className="mt-3 font-culinary text-4xl font-semibold text-[#F5EFE6] sm:text-6xl">
            Visual Gallery
          </h1>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {GALLERY_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelected(item)}
              className="group relative overflow-hidden rounded-2xl border border-white/10 text-left"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-80 w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F0E0D]/85 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D46A3C]">
                  {item.category}
                </span>
                <div className="font-culinary text-2xl font-semibold text-[#F5EFE6]">
                  {item.title}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-xs"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#181614]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white hover:bg-[#D46A3C]"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={selected.image}
              alt={selected.title}
              className="max-h-[75vh] w-full object-cover"
            />
            <div className="p-5">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#D46A3C]">
                {selected.category}
              </span>
              <h3 className="font-culinary text-2xl text-[#F5EFE6]">
                {selected.title}
              </h3>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
