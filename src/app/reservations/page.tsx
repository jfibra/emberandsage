"use client";

import React, { useState } from "react";
import { Calendar, Users, Clock, CheckCircle2 } from "lucide-react";

const TIME_SLOTS = ["5:30 PM", "6:15 PM", "7:00 PM", "7:45 PM", "8:30 PM", "9:15 PM"];
const SEATING = ["Main Hearth Room", "Chef's Fire Counter", "Glass Wine Vault", "Garden Terrace"];

export default function ReservationsPage() {
  const [date, setDate] = useState("2026-12-12");
  const [guests, setGuests] = useState(2);
  const [time, setTime] = useState("7:00 PM");
  const [seating, setSeating] = useState("Main Hearth Room");
  const [name, setName] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  return (
    <div>
      <section className="bg-[#141210] pt-32 pb-16 text-center text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <span className="font-script block text-4xl text-[#C5AB6B]">
            Reserve
          </span>
          <h1 className="mt-1 font-culinary text-4xl font-bold uppercase tracking-wider sm:text-5xl">
            Book Your Table
          </h1>
          <div className="mx-auto my-4 h-px w-12 bg-[#C5AB6B]" />
          <p className="text-sm text-neutral-300">
            Select your date, seating zone, and preferred dining time.
          </p>
        </div>
      </section>

      <section className="bg-[#F6F5F2] py-16 text-[#222222]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="border border-[#E5DEC9] bg-white p-7 shadow-xs sm:p-10">
            {confirmed ? (
              <div className="py-8 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-[#C5AB6B]" />
                <h2 className="mt-4 font-culinary text-3xl font-bold uppercase text-[#222222]">
                  Reservation Confirmed
                </h2>
                <p className="mt-2 text-sm text-[#6E6E6E]">
                  We look forward to welcoming <strong>{name || "your party"}</strong> ({guests}{" "}
                  guests) on <strong>{date}</strong> at <strong>{time}</strong> in the{" "}
                  <strong>{seating}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => setConfirmed(false)}
                  className="mt-7 rounded-full bg-[#C5AB6B] px-7 py-3 text-xs font-bold uppercase tracking-[0.2em] text-white transition hover:bg-[#141210]"
                >
                  Modify or Book Another Table
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setConfirmed(true);
                }}
                className="space-y-7"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#C5AB6B]">
                      <Calendar className="h-4 w-4" />
                      Date
                    </label>
                    <input
                      type="date"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="h-12 w-full border border-neutral-300 bg-[#FAF9F6] px-4 text-sm text-[#222222] outline-none focus:border-[#C5AB6B]"
                    />
                  </div>
                  <div>
                    <label className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#C5AB6B]">
                      <Users className="h-4 w-4" />
                      Party Size
                    </label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="h-12 w-full border border-neutral-300 bg-[#FAF9F6] px-4 text-sm text-[#222222] outline-none focus:border-[#C5AB6B]"
                    >
                      {[1, 2, 3, 4, 5, 6, 8, 10].map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? "Guest" : "Guests"}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#C5AB6B]">
                    <Clock className="h-4 w-4" />
                    Available Seating Times
                  </label>
                  <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTime(slot)}
                        className={`py-3 text-xs font-bold transition ${
                          time === slot
                            ? "bg-[#C5AB6B] text-white"
                            : "border border-neutral-300 bg-[#FAF9F6] text-[#222222] hover:border-[#C5AB6B]"
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="mb-3 block text-xs font-bold uppercase tracking-widest text-[#C5AB6B]">
                    Seating Preference
                  </label>
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {SEATING.map((zone) => (
                      <button
                        key={zone}
                        type="button"
                        onClick={() => setSeating(zone)}
                        className={`border px-4 py-3 text-left text-sm font-medium transition ${
                          seating === zone
                            ? "border-[#C5AB6B] bg-[#C5AB6B]/10 text-[#222222]"
                            : "border-neutral-300 bg-[#FAF9F6] text-[#6E6E6E] hover:border-[#C5AB6B]"
                        }`}
                      >
                        {zone}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Guest Full Name *"
                    className="h-12 w-full border border-neutral-300 bg-[#FAF9F6] px-4 text-sm text-[#222222] outline-none focus:border-[#C5AB6B]"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email Address *"
                    className="h-12 w-full border border-neutral-300 bg-[#FAF9F6] px-4 text-sm text-[#222222] outline-none focus:border-[#C5AB6B]"
                  />
                </div>

                <button
                  type="submit"
                  className="h-13 w-full rounded-full bg-[#C5AB6B] text-xs font-bold uppercase tracking-[0.22em] text-white transition hover:bg-[#141210]"
                >
                  Confirm Reservation — {date} at {time}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
