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
    <div className="pt-28 pb-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D46A3C]">
            Table Booking
          </span>
          <h1 className="mt-3 font-culinary text-4xl font-semibold text-[#F5EFE6] sm:text-5xl">
            Reserve Your Evening
          </h1>
          <p className="mt-3 text-sm text-[#A89F96]">
            Demo reservation experience — select your date, seating zone, and
            preferred dining time.
          </p>
        </div>

        <div className="mt-10 rounded-3xl border border-white/10 bg-[#181614] p-7 sm:p-10">
          {confirmed ? (
            <div className="py-8 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-[#D46A3C]" />
              <h2 className="mt-4 font-culinary text-3xl font-semibold text-[#F5EFE6]">
                Reservation Confirmed
              </h2>
              <p className="mt-2 text-sm text-[#A89F96]">
                We look forward to welcoming <strong>{name || "your party"}</strong> ({guests}{" "}
                guests) on <strong>{date}</strong> at <strong>{time}</strong> in the{" "}
                <strong>{seating}</strong>.
              </p>
              <button
                type="button"
                onClick={() => setConfirmed(false)}
                className="mt-7 rounded-full bg-[#D46A3C] px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#0F0E0D]"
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
                  <label className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#D46A3C]">
                    <Calendar className="h-4 w-4" />
                    Date
                  </label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="h-12 w-full rounded-xl border border-white/15 bg-[#0F0E0D] px-4 text-sm text-[#F5EFE6] outline-none focus:border-[#D46A3C]"
                  />
                </div>
                <div>
                  <label className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#D46A3C]">
                    <Users className="h-4 w-4" />
                    Party Size
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="h-12 w-full rounded-xl border border-white/15 bg-[#0F0E0D] px-4 text-sm text-[#F5EFE6] outline-none focus:border-[#D46A3C]"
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
                <label className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#D46A3C]">
                  <Clock className="h-4 w-4" />
                  Available Seating Times
                </label>
                <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTime(slot)}
                      className={`rounded-xl py-3 text-xs font-semibold transition ${
                        time === slot
                          ? "bg-[#D46A3C] text-[#0F0E0D]"
                          : "border border-white/15 bg-[#0F0E0D] text-[#F5EFE6] hover:border-[#D46A3C]"
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-3 block text-xs font-semibold uppercase tracking-widest text-[#D46A3C]">
                  Seating Preference
                </label>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {SEATING.map((zone) => (
                    <button
                      key={zone}
                      type="button"
                      onClick={() => setSeating(zone)}
                      className={`rounded-xl border px-4 py-3 text-left text-sm font-medium transition ${
                        seating === zone
                          ? "border-[#D46A3C] bg-[#D46A3C]/15 text-[#F5EFE6]"
                          : "border-white/10 bg-[#0F0E0D] text-[#A89F96] hover:border-white/30"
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
                  className="h-12 w-full rounded-xl border border-white/15 bg-[#0F0E0D] px-4 text-sm text-[#F5EFE6] outline-none focus:border-[#D46A3C]"
                />
                <input
                  type="email"
                  required
                  placeholder="Email Address *"
                  className="h-12 w-full rounded-xl border border-white/15 bg-[#0F0E0D] px-4 text-sm text-[#F5EFE6] outline-none focus:border-[#D46A3C]"
                />
              </div>

              <button
                type="submit"
                className="h-13 w-full rounded-full bg-[#D46A3C] text-xs font-semibold uppercase tracking-[0.22em] text-[#0F0E0D] transition hover:bg-[#F5EFE6]"
              >
                Confirm Reservation — {date} at {time}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
