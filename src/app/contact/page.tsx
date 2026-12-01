"use client";

import React, { useState } from "react";
import { MapPin, Phone, Clock, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="pt-28 pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D46A3C]">
              Contact &amp; Private Dining
            </span>
            <h1 className="mt-3 font-culinary text-4xl font-semibold text-[#F5EFE6] sm:text-5xl">
              Host an Intimate Gathering
            </h1>
            <div className="mt-8 space-y-5 text-sm text-[#A89F96]">
              <p className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#D46A3C]" />
                <span>482 Jackson Street, San Francisco, CA 94111</span>
              </p>
              <p className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-[#D46A3C]" />
                <span>+1 (415) 555-0198</span>
              </p>
              <p className="flex items-center gap-3">
                <Clock className="h-5 w-5 shrink-0 text-[#D46A3C]" />
                <span>Tue – Sun: 5:00 PM – 10:30 PM</span>
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#181614] p-8 lg:col-span-7">
            {sent ? (
              <div className="py-8 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#D46A3C]" />
                <h2 className="mt-3 font-culinary text-2xl text-[#F5EFE6]">
                  Message Sent
                </h2>
                <p className="mt-2 text-sm text-[#A89F96]">
                  Demo confirmation: our concierge team would reply shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-5 rounded-full bg-[#D46A3C] px-6 py-2.5 text-xs font-semibold uppercase tracking-widest text-[#0F0E0D]"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="space-y-4"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    placeholder="Full Name *"
                    className="h-12 w-full rounded-xl border border-white/15 bg-[#0F0E0D] px-4 text-sm text-[#F5EFE6] outline-none focus:border-[#D46A3C]"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email *"
                    className="h-12 w-full rounded-xl border border-white/15 bg-[#0F0E0D] px-4 text-sm text-[#F5EFE6] outline-none focus:border-[#D46A3C]"
                  />
                </div>
                <textarea
                  rows={5}
                  required
                  placeholder="Tell us about your dining inquiry or private cellar event..."
                  className="w-full rounded-xl border border-white/15 bg-[#0F0E0D] p-4 text-sm text-[#F5EFE6] outline-none focus:border-[#D46A3C]"
                />
                <button
                  type="submit"
                  className="h-12 w-full rounded-full bg-[#D46A3C] text-xs font-semibold uppercase tracking-[0.2em] text-[#0F0E0D] transition hover:bg-[#F5EFE6]"
                >
                  Send Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
