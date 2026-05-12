"use client";

import { EMAIL, PHONE_DISPLAY, PHONE_HREF } from "@/data/content";
import { FormEvent, useState } from "react";

type FormState = {
  name: string;
  company: string;
  phone: string;
  details: string;
};

const initialState: FormState = {
  name: "",
  company: "",
  phone: "",
  details: "",
};

function ContactIcon({ type }: { type: "phone" | "email" | "location" }) {
  if (type === "phone") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6 stroke-current fill-none stroke-[1.8]">
        <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1-.24 11.36 11.36 0 0 0 3.57.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.49a1 1 0 0 1 1 1 11.36 11.36 0 0 0 .57 3.57 1 1 0 0 1-.24 1l-2.2 2.22Z" />
      </svg>
    );
  }

  if (type === "email") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6 stroke-current fill-none stroke-[1.8]">
        <path d="M3 6h18v12H3z" />
        <path d="m4 7 8 6 8-6" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6 stroke-current fill-none stroke-[1.8]">
      <path d="M12 21s7-6.4 7-11a7 7 0 1 0-14 0c0 4.6 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export function QuoteSection() {
  const [formState, setFormState] = useState<FormState>(initialState);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const updateField = (field: keyof FormState, value: string) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });

      const payload = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(payload.message ?? "Unable to submit your request right now.");
      }

      setStatus("success");
      setMessage(payload.message ?? "Thanks. We will contact you shortly.");
      setFormState(initialState);
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Something went wrong.");
    }
  };

  return (
    <section className="py-xl bg-surface" id="quote">
      <div className="container mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          <div className="reveal">
            <h2 className="font-heading-lg text-primary uppercase mb-1">Request A Quote</h2>
            <p className="font-label-caps text-primary uppercase tracking-wide mb-md">Tell Us What You Need</p>
            <p className="text-on-surface-variant text-body-lg leading-[1.6] max-w-[560px]">
              Share your project details and we will respond within 4 business hours.
            </p>

            <div className="mt-8 rounded-2xl border border-outline-variant bg-white p-6 sm:p-7 shadow-[0_10px_32px_rgba(8,17,36,0.08)]">
              <p className="font-heading-md text-primary uppercase mb-4">Direct Contact</p>

              <div className="space-y-4">
                <div className="flex items-start gap-4 border-b border-outline-variant pb-4">
                  <span className="mt-1 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#f8ece3] text-[#a95d1c]">
                    <ContactIcon type="phone" />
                  </span>
                  <div>
                    <p className="text-primary text-xl leading-none">Phone:</p>
                    <a href={PHONE_HREF} className="text-on-surface-variant text-lg hover:text-ember-orange">
                      {PHONE_DISPLAY}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 border-b border-outline-variant pb-4">
                  <span className="mt-1 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#f8ece3] text-[#a95d1c]">
                    <ContactIcon type="email" />
                  </span>
                  <div>
                    <p className="text-primary text-xl leading-none">Email:</p>
                    <a href={`mailto:${EMAIL}`} className="text-on-surface-variant text-lg hover:text-ember-orange break-all">
                      {EMAIL}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="mt-1 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#f8ece3] text-[#a95d1c]">
                    <ContactIcon type="location" />
                  </span>
                  <div>
                    <p className="text-primary text-xl leading-none">Location:</p>
                    <p className="text-on-surface-variant text-lg">Manchester, UK</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <form className="rounded-2xl border border-outline-variant bg-white p-6 sm:p-7 reveal shadow-[0_10px_32px_rgba(8,17,36,0.08)]" onSubmit={handleSubmit} noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-2">
                <span className="text-primary text-xl leading-none">Name</span>
                <input required value={formState.name} onChange={(e) => updateField("name", e.target.value)} className="rounded-lg border border-outline-variant px-3 py-3 text-base" placeholder="Your name" />
              </label>
              <label className="flex flex-col gap-2">
                <span className="text-primary text-xl leading-none">Company</span>
                <input required value={formState.company} onChange={(e) => updateField("company", e.target.value)} className="rounded-lg border border-outline-variant px-3 py-3 text-base" placeholder="Company name" />
              </label>
              <label className="flex flex-col gap-2 sm:col-span-2">
                <span className="text-primary text-xl leading-none">Phone</span>
                <input required value={formState.phone} onChange={(e) => updateField("phone", e.target.value)} className="rounded-lg border border-outline-variant px-3 py-3 text-base" placeholder="Best contact number" />
              </label>
              <label className="flex flex-col gap-2 sm:col-span-2">
                <span className="text-primary text-xl leading-none">Brief Project Description</span>
                <textarea required value={formState.details} onChange={(e) => updateField("details", e.target.value)} className="rounded-lg border border-outline-variant px-3 py-3 min-h-[150px] text-base" placeholder="Type of work, timeline, and location" />
              </label>
            </div>
            <button disabled={status === "loading"} className="mt-6 w-full rounded-xl px-6 py-4 bg-ember-orange text-white font-label-caps uppercase text-lg hover:bg-molten-amber hover:text-[#1b1b1b] transition-colors disabled:opacity-60">
              {status === "loading" ? "Sending..." : "Send Inquiry"}
            </button>
            {message && (
              <p className={`mt-3 text-sm ${status === "error" ? "text-red-700" : "text-green-700"}`} role="status">
                {message}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
