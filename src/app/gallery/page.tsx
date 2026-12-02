"use client";

import React, { useState } from "react";
import { X } from "lucide-react";
import { GALLERY_ITEMS } from "@/data/menu";

export default function GalleryPage() {
  const [selected, setSelected] = useState<(typeof GALLERY_ITEMS)[number] | null>(null);

  return (
    <div>
      <section className="bg-[#141210] pt-32 pb-16 text-center text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <span className="font-script block text-4xl text-[#C5AB6B]">
            Gallery
          </span>
          <h1 className="mt-1 font-culinary text-4xl font-bold uppercase tracking-wider sm:text-5xl">
            Our Interior &amp; Craft
          </h1>
          <div className="mx-auto my-4 h-px w-12 bg-[#C5AB6B]" />
        </div>
      </section>

      <section className="bg-[#F6F5F2] py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2">
            {GALLERY_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelected(item)}
                className="group relative overflow-hidden border border-[#E5DEC9] bg-white text-left shadow-xs"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-80 w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141210]/85 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5">
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C5AB6B]">
                    {item.category}
                  </span>
                  <div className="font-culinary text-2xl font-bold text-white">
                    {item.title}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-xs"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-w-4xl overflow-hidden border border-[#C5AB6B]/40 bg-[#141210]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white hover:bg-[#C5AB6B]"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={selected.image}
              alt={selected.title}
              className="max-h-[75vh] w-full object-cover"
            />
            <div className="p-5">
              <span className="text-xs font-bold uppercase tracking-widest text-[#C5AB6B]">
                {selected.category}
              </span>
              <h3 className="font-culinary text-2xl font-bold text-white">
                {selected.title}
              </h3>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
