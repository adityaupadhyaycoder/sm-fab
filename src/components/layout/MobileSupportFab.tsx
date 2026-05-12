"use client";

import {
  EMAIL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  PHONE_DISPLAY,
  PHONE_HREF,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
} from "@/data/content";
import { useState } from "react";

type Item = {
  label: string;
  value: string;
  href: string;
  color: string;
  icon: "mail" | "instagram" | "whatsapp" | "call";
};

const ITEMS: Item[] = [
  { label: "Email", value: EMAIL, href: `mailto:${EMAIL}`, color: "#d44638", icon: "mail" },
  { label: "Instagram", value: INSTAGRAM_HANDLE, href: INSTAGRAM_URL, color: "#e1306c", icon: "instagram" },
  { label: "WhatsApp", value: WHATSAPP_DISPLAY, href: WHATSAPP_URL, color: "#25d366", icon: "whatsapp" },
  { label: "Call", value: PHONE_DISPLAY, href: PHONE_HREF, color: "#e85d04", icon: "call" },
];

function Icon({ icon }: { icon: Item["icon"] }) {
  if (icon === "mail") return <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm17 3.24-7.39 5.54a1 1 0 0 1-1.22 0L4 8.24V17h16V8.24ZM18.33 7H5.67L12 11.75 18.33 7Z"/></svg>;
  if (icon === "instagram") return <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current"><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 0 1 12 7.5Zm0 2A2.5 2.5 0 1 0 14.5 12 2.5 2.5 0 0 0 12 9.5Zm4.75-3a1.25 1.25 0 1 1-1.25 1.25A1.25 1.25 0 0 1 16.75 6.5Z"/></svg>;
  if (icon === "whatsapp") return <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current"><path d="M12 2a10 10 0 0 0-8.76 14.83L2 22l5.31-1.19A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.08-1.12l-.29-.17-3.15.7.74-3.07-.19-.31A8 8 0 1 1 12 20Zm4.38-5.78c-.24-.12-1.4-.69-1.62-.77-.22-.08-.38-.12-.54.12-.16.24-.62.77-.76.93-.14.16-.27.18-.51.06-.24-.12-1-.36-1.91-1.16-.71-.63-1.19-1.4-1.33-1.64-.14-.24-.01-.37.11-.49.11-.11.24-.27.36-.41.12-.14.16-.24.24-.39.08-.16.04-.3-.02-.42-.06-.12-.54-1.31-.74-1.79-.2-.47-.4-.41-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.31.98 2.47c.12.16 1.68 2.56 4.08 3.59.57.25 1.01.4 1.36.51.57.18 1.08.15 1.49.09.45-.07 1.4-.57 1.6-1.12.2-.55.2-1.02.14-1.12-.06-.1-.22-.16-.46-.28Z"/></svg>;
  return <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1-.24 11.36 11.36 0 0 0 3.57.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.49a1 1 0 0 1 1 1 11.36 11.36 0 0 0 .57 3.57 1 1 0 0 1-.24 1l-2.2 2.22Z"/></svg>;
}

export function MobileSupportFab() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      {open ? (
        <div className="fixed inset-0 z-[79] bg-black/45" onClick={() => setOpen(false)} aria-hidden="true" />
      ) : null}
      <div className="fixed right-4 bottom-4 z-[80]">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className={`h-14 w-14 rounded-full bg-ember-orange text-white shadow-2xl border border-white/20 flex items-center justify-center ${open ? "" : "attention-border"}`}
          aria-label={open ? "Close support options" : "Open support options"}
        >
          <span className="text-2xl leading-none">{open ? "×" : "?"}</span>
        </button>
      </div>

      <div
        className={`fixed bottom-0 left-0 right-0 z-[81] rounded-t-3xl bg-white px-5 pb-6 pt-3 shadow-[0_-12px_30px_rgba(0,0,0,0.28)] transition-transform duration-300 ease-out ${open ? "translate-y-0" : "translate-y-full"}`}
        role="dialog"
        aria-modal="true"
        aria-label="Support options"
      >
        <div className="mb-4 flex justify-center">
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="h-8 w-16 flex items-center justify-center"
            aria-label="Close support drawer"
          >
            <span className="block h-1.5 w-12 rounded-full bg-[#c7d1e0]" />
          </button>
        </div>

        <div className="space-y-3">
          {ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noreferrer" : undefined}
              className="flex items-center gap-3 rounded-2xl border border-outline-variant bg-surface px-3 py-3"
              onClick={() => setOpen(false)}
              aria-label={`${item.label}: ${item.value}`}
            >
              <span className="h-10 w-10 rounded-full text-white flex items-center justify-center" style={{ backgroundColor: item.color }}>
                <Icon icon={item.icon} />
              </span>
              <span className="text-sm leading-tight text-primary">
                <span className="block font-label-caps uppercase tracking-wider text-[11px] text-ember-orange">{item.label}</span>
                <span>{item.value}</span>
              </span>
              <span className="ml-auto text-2xl leading-none text-[#8aa0bf]" aria-hidden="true">
                ›
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
