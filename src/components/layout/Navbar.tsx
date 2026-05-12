"use client";

import { COMPANY_NAME, NAV_ITEMS } from "@/data/content";
import { useState } from "react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/15 bg-[#0b1830]/90 backdrop-blur-md">
      <div className="container mx-auto flex h-[88px] items-center justify-between gap-4 px-6 lg:px-10">
        <a href="#" className="text-white flex items-center gap-3" onClick={() => setIsOpen(false)}>
          <span className="inline-flex h-11 w-11 items-center justify-center bg-ember-orange clipped-corner shadow-lg">
            <span className="font-heading-md text-base uppercase text-white leading-none">SM</span>
          </span>
          <span className="font-heading-md text-lg md:text-2xl uppercase leading-tight">{COMPANY_NAME}</span>
        </a>

        <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className="font-label-caps text-sm uppercase tracking-wider text-white hover:text-molten-amber transition-colors">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a href="#quote" className="bg-ember-orange px-5 py-2 text-sm text-white font-label-caps uppercase clipped-corner hover:bg-molten-amber hover:text-[#1a1a1a] transition-colors">
            Get a Quote
          </a>
        </div>

        <button
          type="button"
          className="md:hidden inline-flex h-11 w-11 items-center justify-center border border-white/30 text-white"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <span className="text-2xl leading-none">{isOpen ? "×" : "☰"}</span>
        </button>
      </div>

      <div
        className={`md:hidden fixed inset-0 bg-black/70 transition-opacity duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsOpen(false)}
      />

      <aside
        className={`md:hidden fixed inset-0 z-[70] bg-white transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!isOpen}
      >
        <div className="flex items-center justify-between h-[88px] px-5 border-b border-slate-200 bg-white">
          <span className="font-heading-md uppercase text-slate-900">Menu</span>
          <button type="button" className="text-slate-900 text-3xl leading-none" onClick={() => setIsOpen(false)} aria-label="Close menu">
            ×
          </button>
        </div>

        <nav className="flex flex-col p-5 gap-3 bg-white" aria-label="Mobile">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="block w-full border border-slate-300 text-slate-900 px-4 py-3 font-label-caps uppercase tracking-wider hover:border-ember-orange text-center bg-white"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#quote"
            onClick={() => setIsOpen(false)}
            className="block w-full bg-ember-orange text-white px-4 py-3 font-label-caps uppercase text-center"
          >
            Get a Quote
          </a>
        </nav>
      </aside>
    </header>
  );
}
