import { COMPANY_NAME, EMAIL, INSTAGRAM_URL, PHONE_DISPLAY, PHONE_HREF, SERVICE_AREA, WHATSAPP_URL } from "@/data/content";

function SocialIcon({ type }: { type: "facebook" | "twitter" | "linkedin" | "instagram" | "youtube" }) {
  if (type === "facebook") return <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true"><path d="M13.5 8.5V6.8c0-.8.5-1 1-1h1.4V3.1h-2.1c-2.5 0-3.3 1.8-3.3 3.5v1.9H8v2.9h2.5v8h3v-8H16l.4-2.9h-2.9Z"/></svg>;
  if (type === "twitter") return <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true"><path d="M18.9 7.2c.8-.1 1.5-.5 2.1-1-.3.8-.9 1.4-1.7 1.9.8-.1 1.5-.3 2.2-.6-.5.8-1.2 1.4-1.9 2 0 .2 0 .5 0 .7 0 4.8-3.7 10.4-10.4 10.4-2.1 0-4-.6-5.6-1.5h.8c1.7 0 3.3-.6 4.5-1.6-1.6 0-2.9-1.1-3.4-2.5.2 0 .4.1.7.1.3 0 .6 0 .9-.1-1.7-.3-2.9-1.8-2.9-3.5v-.1c.5.3 1.1.5 1.8.5-1.1-.7-1.8-1.9-1.8-3.2 0-.7.2-1.4.5-2 .9 1.1 2.2 2 3.6 2.7 1.4.7 2.9 1.2 4.4 1.3-.1-.3-.1-.6-.1-.9 0-2.2 1.8-4 4-4 1.1 0 2.2.5 2.9 1.2Z"/></svg>;
  if (type === "linkedin") return <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true"><path d="M6.4 8.5a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6ZM4.9 9.8h3v9.3h-3V9.8Zm5 0h2.9v1.3h.1c.4-.8 1.4-1.6 2.9-1.6 3.1 0 3.7 2.1 3.7 4.8v4.8h-3v-4.3c0-1 0-2.4-1.5-2.4s-1.7 1.1-1.7 2.3v4.4h-3V9.8Z"/></svg>;
  if (type === "instagram") return <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true"><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 0 1 12 7.5Zm0 2A2.5 2.5 0 1 0 14.5 12 2.5 2.5 0 0 0 12 9.5Zm4.75-3a1.25 1.25 0 1 1-1.25 1.25A1.25 1.25 0 0 1 16.75 6.5Z"/></svg>;
  return <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true"><path d="M22 7.5a3 3 0 0 0-2.1-2.1c-1.8-.5-7.9-.5-7.9-.5s-6.1 0-7.9.5A3 3 0 0 0 2 7.5C1.5 9.3 1.5 12 1.5 12s0 2.7.5 4.5a3 3 0 0 0 2.1 2.1c1.8.5 7.9.5 7.9.5s6.1 0 7.9-.5a3 3 0 0 0 2.1-2.1c.5-1.8.5-4.5.5-4.5s0-2.7-.5-4.5ZM10 15.4V8.6l5.9 3.4-5.9 3.4Z"/></svg>;
}

export function Footer() {
  return (
    <footer className="mt-16 border-t border-white/20 bg-[#0b1830] text-white">
      <div className="container mx-auto px-6 lg:px-10 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center pb-10 border-b border-white/15">
          <div className="max-w-2xl">
            <p className="font-heading-md text-4xl mb-3">Stay Updated</p>
            <p className="text-white/75 text-lg leading-relaxed">
              Get project updates, availability notifications, and practical fabrication insights from {COMPANY_NAME}.
            </p>
          </div>

          <form className="flex w-full items-stretch border border-white/30 bg-white/10 overflow-hidden">
            <input
              type="email"
              placeholder="Enter your email address..."
              className="min-w-0 flex-1 bg-transparent px-5 py-4 text-white placeholder:text-white/55 outline-none"
            />
            <button type="button" className="bg-ember-orange px-6 text-white hover:bg-molten-amber hover:text-[#1b1b1b] transition-colors font-label-caps uppercase">
              Join
            </button>
          </form>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 py-10 border-b border-white/15">
          <div>
            <p className="font-label-caps uppercase tracking-wider text-white mb-4">Company</p>
            <ul className="space-y-3 text-white/75">
              <li><a href="#" className="hover:text-molten-amber">About Us</a></li>
              <li><a href="#why-us" className="hover:text-molten-amber">Why {COMPANY_NAME}</a></li>
              <li><a href="#process" className="hover:text-molten-amber">How We Work</a></li>
              <li><a href="#quote" className="hover:text-molten-amber">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <p className="font-label-caps uppercase tracking-wider text-white mb-4">Services</p>
            <ul className="space-y-3 text-white/75">
              <li><a href="#services" className="hover:text-molten-amber">Structural Fabrication</a></li>
              <li><a href="#services" className="hover:text-molten-amber">On-Site Welding</a></li>
              <li><a href="#services" className="hover:text-molten-amber">Custom Metalwork</a></li>
            </ul>
          </div>

          <div>
            <p className="font-label-caps uppercase tracking-wider text-white mb-4">Resources</p>
            <ul className="space-y-3 text-white/75">
              <li><a href="#projects" className="hover:text-molten-amber">Project Gallery</a></li>
              <li><a href={`mailto:${EMAIL}`} className="hover:text-molten-amber">Email Support</a></li>
              <li><a href={WHATSAPP_URL} className="hover:text-molten-amber" target="_blank" rel="noreferrer">WhatsApp</a></li>
            </ul>
          </div>

          <div>
            <p className="font-label-caps uppercase tracking-wider text-white mb-4">Contact</p>
            <ul className="space-y-3 text-white/75">
              <li><a href={PHONE_HREF} className="hover:text-molten-amber">{PHONE_DISPLAY}</a></li>
              <li><a href={`mailto:${EMAIL}`} className="hover:text-molten-amber">{EMAIL}</a></li>
              <li className="text-white/65">{SERVICE_AREA}</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <p className="text-white/70 text-sm">© {new Date().getFullYear()} {COMPANY_NAME}. All rights reserved.</p>

          <div className="flex items-center gap-3">
            <a href="#" className="h-11 w-11 border border-white/25 bg-white/5 hover:bg-ember-orange transition-colors flex items-center justify-center" aria-label="Facebook">
              <SocialIcon type="facebook" />
            </a>
            <a href="#" className="h-11 w-11 border border-white/25 bg-white/5 hover:bg-ember-orange transition-colors flex items-center justify-center" aria-label="Twitter">
              <SocialIcon type="twitter" />
            </a>
            <a href="#" className="h-11 w-11 border border-white/25 bg-white/5 hover:bg-ember-orange transition-colors flex items-center justify-center" aria-label="LinkedIn">
              <SocialIcon type="linkedin" />
            </a>
            <a href={INSTAGRAM_URL} className="h-11 w-11 border border-white/25 bg-white/5 hover:bg-ember-orange transition-colors flex items-center justify-center" aria-label="Instagram" target="_blank" rel="noreferrer">
              <SocialIcon type="instagram" />
            </a>
            <a href="#" className="h-11 w-11 border border-white/25 bg-white/5 hover:bg-ember-orange transition-colors flex items-center justify-center" aria-label="YouTube">
              <SocialIcon type="youtube" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
