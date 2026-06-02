"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { venues } from "@/data/venues";

type FormData = {
  location: string;
  date: string;
  time: string;
  guests: string;
  name: string;
  email: string;
  phone: string;
  notes: string;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

const initial: FormData = {
  location: "",
  date: "",
  time: "",
  guests: "2",
  name: "",
  email: "",
  phone: "",
  notes: "",
};

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {};
  if (!data.location) errors.location = "Choose a location";
  if (!data.date) errors.date = "Pick a date";
  if (!data.time) errors.time = "Pick a time";
  const guests = Number(data.guests);
  if (!data.guests || guests < 1 || guests > 20) {
    errors.guests = "Enter 1–20 guests";
  }
  if (!data.name.trim()) errors.name = "Name is required";
  if (!data.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = "Valid email required";
  }
  if (!data.phone.trim() || data.phone.replace(/\D/g, "").length < 10) {
    errors.phone = "Valid phone number required";
  }
  const today = new Date().toISOString().split("T")[0];
  if (data.date && data.date < today) {
    errors.date = "Date must be today or later";
  }
  return errors;
}

const inputClass =
  "w-full rounded-xl border border-white/15 bg-brand-ink px-4 py-3 text-brand-cream outline-none transition focus:border-brand-red focus:ring-2 focus:ring-brand-red/30";
const labelClass = "mb-1.5 block text-sm font-medium text-brand-cream/90";
const errorClass = "mt-1 text-xs text-brand-neon";

export function ReservationForm() {
  const searchParams = useSearchParams();
  const [data, setData] = useState<FormData>(initial);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const slug = searchParams.get("location");
    if (slug && venues.some((v) => v.slug === slug)) {
      setData((prev) => ({ ...prev, location: slug }));
    }
  }, [searchParams]);

  function update(field: keyof FormData, value: string) {
    setData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const nextErrors = validate(data);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setSubmitted(true);
  }

  if (submitted) {
    const venue = venues.find((v) => v.slug === data.location);
    return (
      <div className="rounded-3xl border border-green-500/30 bg-green-500/10 p-8 text-center">
        <p className="text-4xl" aria-hidden>
          ✓
        </p>
        <h2 className="mt-4 font-display text-3xl text-white">Request received</h2>
        <p className="mt-3 text-brand-cream/80">
          Thanks, {data.name}. Your table for {data.guests} at{" "}
          <strong>{venue?.area ?? "Passyunk"}</strong> on {data.date} at {data.time}{" "}
          is recorded.
        </p>
        <p className="mt-4 text-sm text-brand-cream/55">
          This is a <strong>portfolio demo</strong> — no real booking was sent.
          On a live site, this would email the restaurant or connect to OpenTable /
          ResDiary.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setData(initial);
          }}
          className="mt-6 text-sm font-semibold text-brand-neon underline-offset-2 hover:underline"
        >
          Submit another request
        </button>
      </div>
    );
  }

  const today = new Date().toISOString().split("T")[0];

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="location" className={labelClass}>
            Location
          </label>
          <select
            id="location"
            value={data.location}
            onChange={(e) => update("location", e.target.value)}
            className={inputClass}
          >
            <option value="">Select a venue…</option>
            {venues.map((v) => (
              <option key={v.slug} value={v.slug}>
                {v.area} — {v.name}
              </option>
            ))}
          </select>
          {errors.location && <p className={errorClass}>{errors.location}</p>}
        </div>

        <div>
          <label htmlFor="date" className={labelClass}>
            Date
          </label>
          <input
            id="date"
            type="date"
            min={today}
            value={data.date}
            onChange={(e) => update("date", e.target.value)}
            className={inputClass}
          />
          {errors.date && <p className={errorClass}>{errors.date}</p>}
        </div>

        <div>
          <label htmlFor="time" className={labelClass}>
            Time
          </label>
          <input
            id="time"
            type="time"
            value={data.time}
            onChange={(e) => update("time", e.target.value)}
            className={inputClass}
          />
          {errors.time && <p className={errorClass}>{errors.time}</p>}
        </div>

        <div>
          <label htmlFor="guests" className={labelClass}>
            Guests
          </label>
          <select
            id="guests"
            value={data.guests}
            onChange={(e) => update("guests", e.target.value)}
            className={inputClass}
          >
            {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
              <option key={n} value={String(n)}>
                {n} {n === 1 ? "guest" : "guests"}
              </option>
            ))}
            <option value="13">13+ (call venue)</option>
          </select>
          {errors.guests && <p className={errorClass}>{errors.guests}</p>}
        </div>

        <div>
          <label htmlFor="name" className={labelClass}>
            Full name
          </label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            value={data.name}
            onChange={(e) => update("name", e.target.value)}
            className={inputClass}
            placeholder="Jordan Smith"
          />
          {errors.name && <p className={errorClass}>{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="email" className={labelClass}>
            Email
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            value={data.email}
            onChange={(e) => update("email", e.target.value)}
            className={inputClass}
            placeholder="you@email.com"
          />
          {errors.email && <p className={errorClass}>{errors.email}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="phone" className={labelClass}>
            Phone
          </label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            value={data.phone}
            onChange={(e) => update("phone", e.target.value)}
            className={inputClass}
            placeholder="07XXX XXXXXX"
          />
          {errors.phone && <p className={errorClass}>{errors.phone}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="notes" className={labelClass}>
            Special requests <span className="text-brand-cream/40">(optional)</span>
          </label>
          <textarea
            id="notes"
            rows={3}
            value={data.notes}
            onChange={(e) => update("notes", e.target.value)}
            className={`${inputClass} resize-y`}
            placeholder="Birthday, high chair, allergies…"
          />
        </div>
      </div>

      <button
        type="submit"
        className="w-full rounded-full bg-brand-red py-4 text-sm font-bold uppercase tracking-wide text-white shadow-md transition hover:bg-brand-red-dark hover:shadow-lg sm:w-auto sm:px-12"
      >
        Request reservation
      </button>
      <p className="text-xs text-brand-cream/45">
        Demo form only — connects to a booking API when built for production.
      </p>
    </form>
  );
}
