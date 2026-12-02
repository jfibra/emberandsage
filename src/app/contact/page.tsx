"use client";

import React, { useState } from "react";
import { MapPin, Phone, Clock, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div>
      <section className="bg-[#141210] pt-32 pb-16 text-center text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <span className="font-script block text-4xl text-[#C5AB6B]">
            Get in Touch
          </span>
          <h1 className="mt-1 font-culinary text-4xl font-bold uppercase tracking-wider sm:text-5xl">
            Contact &amp; Private Dining
          </h1>
          <div className="mx-auto my-4 h-px w-12 bg-[#C5AB6B]" />
        </div>
      </section>

      <section className="bg-[#F6F5F2] py-16 text-[#222222]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="font-script block text-3xl text-[#C5AB6B]">
                Private Events
              </span>
              <h2 className="mt-1 font-culinary text-3xl font-bold uppercase text-[#222222]">
                Host an Intimate Gathering
              </h2>
              <div className="mt-8 space-y-5 text-sm text-[#6E6E6E]">
                <p className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C5AB6B]" />
                  <span>482 Jackson Street, San Francisco, CA 94111</span>
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-[#C5AB6B]" />
                  <span>+1 (415) 555-0198</span>
                </p>
                <p className="flex items-center gap-3">
                  <Clock className="h-5 w-5 shrink-0 text-[#C5AB6B]" />
                  <span>Tue – Sun: 5:00 PM – 10:30 PM</span>
                </p>
              </div>
            </div>

            <div className="border border-[#E5DEC9] bg-white p-8 shadow-xs lg:col-span-7">
              {sent ? (
                <div className="py-8 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-[#C5AB6B]" />
                  <h2 className="mt-3 font-culinary text-2xl font-bold uppercase text-[#222222]">
                    Message Sent
                  </h2>
                  <p className="mt-2 text-sm text-[#6E6E6E]">
                    Demo confirmation: our concierge team would reply shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="mt-5 rounded-full bg-[#C5AB6B] px-6 py-2.5 text-xs font-bold uppercase tracking-widest text-white"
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
                      className="h-12 w-full border border-neutral-300 bg-[#FAF9F6] px-4 text-sm text-[#222222] outline-none focus:border-[#C5AB6B]"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Email *"
                      className="h-12 w-full border border-neutral-300 bg-[#FAF9F6] px-4 text-sm text-[#222222] outline-none focus:border-[#C5AB6B]"
                    />
                  </div>
                  <textarea
                    rows={5}
                    required
                    placeholder="Tell us about your dining inquiry or private cellar event..."
                    className="w-full border border-neutral-300 bg-[#FAF9F6] p-4 text-sm text-[#222222] outline-none focus:border-[#C5AB6B]"
                  />
                  <button
                    type="submit"
                    className="h-12 w-full rounded-full bg-[#C5AB6B] text-xs font-bold uppercase tracking-[0.2em] text-white transition hover:bg-[#141210]"
                  >
                    Send Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
