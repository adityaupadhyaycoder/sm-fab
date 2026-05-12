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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg items-start">
          <div className="reveal">
            <p className="font-label-caps text-ember-orange tracking-[0.18em] uppercase mb-sm">Request A Quote</p>
            <h2 className="font-heading-lg text-primary uppercase mb-md">Tell Us What You Need</h2>
            <p className="text-on-surface-variant text-[18px] leading-[1.6] max-w-[560px]">
              Share your project details and we will respond within 4 business hours.
            </p>
            <div className="mt-lg border border-outline-variant p-md bg-surface-container-low">
              <p className="font-label-caps uppercase text-primary mb-xs">Direct Contact</p>
              <p className="text-on-surface-variant">
                Phone: <a href={PHONE_HREF} className="hover:text-ember-orange">{PHONE_DISPLAY}</a>
              </p>
              <p className="text-on-surface-variant">
                Email: <a href={`mailto:${EMAIL}`} className="hover:text-ember-orange">{EMAIL}</a>
              </p>
            </div>
          </div>

          <form className="border border-outline-variant bg-white p-lg reveal" onSubmit={handleSubmit} noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
              <label className="flex flex-col gap-xs">
                <span className="font-label-caps text-primary uppercase">Name</span>
                <input required value={formState.name} onChange={(e) => updateField("name", e.target.value)} className="border border-outline-variant px-sm py-sm text-base" placeholder="Your name" />
              </label>
              <label className="flex flex-col gap-xs">
                <span className="font-label-caps text-primary uppercase">Company</span>
                <input required value={formState.company} onChange={(e) => updateField("company", e.target.value)} className="border border-outline-variant px-sm py-sm text-base" placeholder="Company name" />
              </label>
              <label className="flex flex-col gap-xs sm:col-span-2">
                <span className="font-label-caps text-primary uppercase">Phone</span>
                <input required value={formState.phone} onChange={(e) => updateField("phone", e.target.value)} className="border border-outline-variant px-sm py-sm text-base" placeholder="Best contact number" />
              </label>
              <label className="flex flex-col gap-xs sm:col-span-2">
                <span className="font-label-caps text-primary uppercase">Brief Project Description</span>
                <textarea required value={formState.details} onChange={(e) => updateField("details", e.target.value)} className="border border-outline-variant px-sm py-sm min-h-[140px] text-base" placeholder="Type of work, timeline, and location" />
              </label>
            </div>
            <button disabled={status === "loading"} className="mt-md px-xl py-md bg-ember-orange text-white font-label-caps uppercase clipped-corner hover:bg-molten-amber hover:text-[#1b1b1b] transition-colors disabled:opacity-60">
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
