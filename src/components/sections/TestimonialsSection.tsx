"use client";

import Image from "next/image";
import { useState } from "react";
import { SectionHeading } from "@/components/sections/SectionHeading";

// ─── Types ────────────────────────────────────────────────────────────────────

type Testimonial = {
  partner: string;
  project: string;
  summary: string;
  author: string;
  results: string[];
  image: string;
  icon: React.ReactNode;
};

// ─── Partner SVG Icons ────────────────────────────────────────────────────────

const IconApex = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width={22} height={22} aria-hidden>
    <path d="M12 3 2 21h20L12 3z" />
    <path d="M12 9v8M8 17h8" />
  </svg>
);

const IconHeavy = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width={22} height={22} aria-hidden>
    <path d="M3 20h18" />
    <path d="M5 20V10l4-3 3 3 3-3 4 3v10" />
    <path d="M9 20v-5h2v5M13 20v-5h2v5" />
  </svg>
);

const IconIndustrial = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width={22} height={22} aria-hidden>
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1A2 2 0 1 1 4.3 17l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.3-1.8l-.1-.1A2 2 0 1 1 7 4.3l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1A2 2 0 1 1 19.7 7l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
  </svg>
);

const IconPrecision = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width={22} height={22} aria-hidden>
    <circle cx="12" cy="12" r="3" />
    <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1" />
  </svg>
);

const IconGlobal = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width={22} height={22} aria-hidden>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
  </svg>
);

const GearIcon = () => (
  <svg className="gear-icon" viewBox="0 0 24 24" fill="currentColor" width={17} height={17} aria-hidden>
    <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm9 4-2-1.2.3-2.3-2.2-.9-1-2.1L13.8 6 12 4.5 10.2 6 7.9 5.5l-1 2.1-2.2.9.3 2.3L3 12l2 1.2-.3 2.3 2.2.9 1 2.1 2.3-.5L12 19.5l1.8-1.5 2.3.5 1-2.1 2.2-.9-.3-2.3L21 12z" />
  </svg>
);

// ─── Data ─────────────────────────────────────────────────────────────────────

const TESTIMONIALS: Testimonial[] = [
  {
    partner: "Apex Engineering",
    project: "Structural Steel Frame for New Crane Bay Facility",
    summary:
      "The custom steel fabrication for our new crane bay was delivered with exceptional precision and adherence to safety standards. Their technical expertise streamlined the entire assembly process.",
    author: "John Davis, Project Manager, Heavy Machinery Solutions",
    results: [
      "Completed 2 weeks ahead of schedule",
      "100% safety rating (Zero Incidents)",
      "Increased load capacity by 15%",
      "Optimised material usage, reduced waste",
    ],
    image: "https://images.unsplash.com/photo-1565019011521-b0575cbb57c8?w=1200&q=80",
    icon: <IconApex />,
  },
  {
    partner: "Heavy Machinery Solutions",
    project: "New Crane Bay Facility Steel Package",
    summary:
      "S Moat Fabrications handled fabrication and install support with reliable sequencing, strong weld quality, and practical coordination across all site teams.",
    author: "Noel Jensen, Operations Lead, Heavy Machinery Solutions",
    results: [
      "Full handover completed on first inspection",
      "Reduced downtime during installation window",
      "Improved bay throughput for heavy assets",
      "Delivered all components to agreed tolerances",
    ],
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80",
    icon: <IconHeavy />,
  },
  {
    partner: "Industrial Dynamics Co.",
    project: "Process Line Reinforcement and Access Platforms",
    summary:
      "The team executed a phased reinforcement plan while production continued, protecting output while improving structural confidence and access safety.",
    author: "Hassan Ali, Maintenance Manager, Industrial Dynamics Co.",
    results: [
      "No production stoppage during core works",
      "Faster maintenance access after handover",
      "Platform stability increased across key zones",
      "Long-term repair costs reduced",
    ],
    image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1200&q=80",
    icon: <IconIndustrial />,
  },
  {
    partner: "Precision Steelworks",
    project: "High-Tolerance Fabrication for Energy Retrofit",
    summary:
      "From first drawings to final delivery, communication stayed clear and the fabricated assemblies integrated with minimal site adjustment.",
    author: "Daniel Brooks, Senior Site Manager, Precision Steelworks",
    results: [
      "Tolerance compliance achieved across all units",
      "Fewer install adjustments on site",
      "Reduced coordination delays with other trades",
      "Improved commissioning timeline",
    ],
    image: "https://images.unsplash.com/photo-1518709911915-712d5fd04677?w=1200&q=80",
    icon: <IconPrecision />,
  },
  {
    partner: "Global Infrastructure Corp.",
    project: "Heavy Access Stair and Platform Package",
    summary:
      "The delivered package combined speed, durability, and compliance with excellent communication throughout fabrication and fitment windows.",
    author: "Jorge Martinez, Site Supervisor, Global Infrastructure Corp.",
    results: [
      "Programme milestones met without delay",
      "Improved access safety for maintenance teams",
      "Lower snag rate during final QA checks",
      "Long-term durability in high-load areas",
    ],
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80",
    icon: <IconGlobal />,
  },
];

// ─── Component ────────────────────────────────────────────────────────────────

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(1);
  const active = TESTIMONIALS[activeIndex];

  return (
    <section className="bg-[#0f1d39]" id="testimonials" aria-label="Technical Results Testimonials">
      <div className="stage">
        <div className="section">
          <SectionHeading
            eyebrow="Testimonials"
            title="Technical Results from Real Projects"
            description="See how commercial and industrial teams describe delivery quality, coordination, and measurable outcomes."
            theme="dark"
          />

          <div className="grid">
            {/* ── Left: Partners ───────────────────────────────────────── */}
            <aside className="partners" aria-label="Client partner list">
              <h2>Client Partners</h2>

              <nav>
                {TESTIMONIALS.map((item, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <button
                      key={item.partner}
                      type="button"
                      className={`partner${isActive ? " active" : ""}`}
                      onClick={() => setActiveIndex(index)}
                      aria-current={isActive ? "true" : undefined}
                    >
                      <span className="partner-icon">{item.icon}</span>
                      <span className="partner-name">{item.partner}</span>
                      {isActive && <span className="arrow" aria-hidden="true" />}
                    </button>
                  );
                })}
              </nav>
            </aside>

            {/* ── Right: Content ───────────────────────────────────────── */}
            <div className="right">

              {/* Image frame */}
              <div className="image-frame">
                {/* Circuit line top-right */}
                <svg
                  className="circuit circuit-tr"
                  viewBox="0 0 260 30"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path d="M0 20 L60 20 L70 10 L160 10 L170 20 L260 20" />
                  <circle cx="60" cy="20" r="2.5" fill="currentColor" />
                  <circle cx="170" cy="20" r="2.5" fill="currentColor" />
                </svg>

                {/* Circuit line bottom-left */}
                <svg
                  className="circuit circuit-bl"
                  viewBox="0 0 340 30"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path d="M0 15 L80 15 L90 5 L210 5 L220 15 L340 15" />
                  <circle cx="90" cy="5" r="2.5" fill="currentColor" />
                  <circle cx="220" cy="15" r="2.5" fill="currentColor" />
                </svg>

                {/* Corner brackets (pseudo-elements via CSS) */}
                <span className="corner bl" aria-hidden="true" />
                <span className="corner br" aria-hidden="true" />

                {/* Project image */}
                <div className="image-wrapper">
                  <Image
                    key={active.image}
                    src={active.image}
                    alt={`Project image for ${active.project}`}
                    fill
                    sizes="(max-width: 980px) 100vw, calc(100vw - 440px)"
                    className="project-image"
                    priority
                  />
                  <div className="image-overlay" aria-hidden="true" />
                </div>
              </div>

              {/* Below: quote + results */}
              <div className="below">
                {/* Quote */}
                <div className="quote">
                  <h3>{active.project}</h3>
                  <p>{active.summary}</p>
                  <div className="author">— {active.author}</div>
                </div>

                {/* Results */}
                <div>
                  <div className="results" role="region" aria-label="Project results">
                    <h4>Project Results</h4>
                    <ul>
                      {active.results.map((result) => (
                        <li key={result}>
                          <GearIcon />
                          {result}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="cta-wrap">
                    <a
                      href="#quote"
                      className="cta"
                      aria-label={`View case study for ${active.project}`}
                    >
                      View Case Study
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Scoped styles via styled-jsx (built into Next.js) ──────────── */}
      <style jsx>{`
        /* ── Design tokens ─────────────────────────────────────────────── */
        :global(:root) {
          --t-bg: #0c1d3a;
          --t-bg-deep: #08152b;
          --t-grid: rgba(120, 160, 220, 0.1);
          --t-grid-strong: rgba(140, 180, 230, 0.18);
          --t-line: #3b6fb0;
          --t-line-soft: rgba(120, 170, 220, 0.55);
          --t-text: #e7eef9;
          --t-muted: #a9bcd8;
          --t-orange: #f7931e;
          --t-orange-glow: rgba(247, 147, 30, 0.55);
          --t-orange-glow-dim: rgba(247, 147, 30, 0.18);
        }

        /* ── Stage / background ────────────────────────────────────────── */
        .stage {
          background-color: var(--t-bg-deep);
          background-image:
            linear-gradient(var(--t-grid) 1px, transparent 1px),
            linear-gradient(90deg, var(--t-grid) 1px, transparent 1px),
            linear-gradient(var(--t-grid-strong) 1px, transparent 1px),
            linear-gradient(90deg, var(--t-grid-strong) 1px, transparent 1px),
            radial-gradient(ellipse at 30% 20%, #102a55 0%, #08152b 70%);
          background-size:
            40px 40px,
            40px 40px,
            200px 200px,
            200px 200px,
            100% 100%;
          min-height: 100vh;
          padding: 40px;
          font-family: "Inter", sans-serif;
          -webkit-font-smoothing: antialiased;
          color: var(--t-text);
        }

        /* ── Section wrapper ───────────────────────────────────────────── */
        .section {
          max-width: 1320px;
          margin: 0 auto;
          padding: 30px 10px;
        }

        /* ── Heading ───────────────────────────────────────────────────── */
        .title {
          font-size: 44px;
          font-weight: 800;
          letter-spacing: 1px;
          line-height: 1.05;
          text-transform: uppercase;
          margin-bottom: 34px;
        }

        /* ── Main grid ─────────────────────────────────────────────────── */
        .grid {
          display: grid;
          grid-template-columns: 360px 1fr;
          gap: 40px;
          align-items: start;
        }

        /* ── Partners sidebar ──────────────────────────────────────────── */
        .partners {
          position: relative;
          border: 1px solid var(--t-line-soft);
          border-radius: 6px;
          padding: 22px 22px 26px;
          background: rgba(10, 28, 58, 0.35);
        }

        .partners h2 {
          font-size: 14px;
          letter-spacing: 2px;
          font-weight: 700;
          text-transform: uppercase;
          color: #cfdcf2;
          margin-bottom: 18px;
        }

        /* partner button reset + base */
        .partner {
          display: flex;
          align-items: center;
          gap: 14px;
          width: 100%;
          border: 1px solid var(--t-line-soft);
          border-radius: 4px;
          padding: 14px 16px;
          margin-bottom: 12px;
          background: rgba(8, 22, 48, 0.4);
          font-size: 15px;
          color: #dde7f7;
          position: relative;
          cursor: pointer;
          text-align: left;
          transition: border-color 0.2s, background 0.2s, box-shadow 0.2s;
          font-family: inherit;
        }

        .partner:hover:not(.active) {
          border-color: rgba(120, 170, 220, 0.85);
          background: rgba(15, 35, 70, 0.5);
        }

        .partner:focus-visible {
          outline: 2px solid var(--t-orange);
          outline-offset: 2px;
        }

        /* Active state */
        .partner.active {
          border-color: var(--t-orange);
          box-shadow:
            0 0 0 1px var(--t-orange),
            0 0 18px var(--t-orange-glow) inset,
            0 0 12px var(--t-orange-glow);
          color: #fff;
        }

        /* Active corner tick (top-right decorative dots) */
        .partner.active::after {
          content: "";
          position: absolute;
          top: 6px;
          right: 6px;
          width: 14px;
          height: 14px;
          background:
            linear-gradient(
                45deg,
                transparent 46%,
                var(--t-orange) 46% 54%,
                transparent 54%
              )
              0 0 / 4px 4px,
            linear-gradient(
                -45deg,
                transparent 46%,
                var(--t-orange) 46% 54%,
                transparent 54%
              )
              0 0 / 4px 4px;
          opacity: 0.9;
        }

        .partner-icon {
          display: flex;
          align-items: center;
          flex-shrink: 0;
          color: #cfdcf2;
          transition: color 0.2s;
        }

        .partner.active .partner-icon {
          color: var(--t-orange);
        }

        .partner-name {
          flex: 1;
          line-height: 1.3;
        }

        /* Arrow from active partner pointing toward image */
        .arrow {
          position: absolute;
          right: -22px;
          top: 50%;
          width: 22px;
          height: 2px;
          background: var(--t-orange);
          transform: translateY(-1px);
          pointer-events: none;
          z-index: 10;
        }

        .arrow::after {
          content: "";
          position: absolute;
          right: -1px;
          top: -5px;
          border: 6px solid transparent;
          border-left-color: var(--t-orange);
        }

        /* ── Right column ──────────────────────────────────────────────── */
        .right {
          display: flex;
          flex-direction: column;
          gap: 30px;
        }

        /* ── Image frame ───────────────────────────────────────────────── */
        .image-frame {
          position: relative;
          padding: 10px;
        }

        /* Orange corner brackets — TL and TR via pseudo-elements */
        .image-frame::before,
        .image-frame::after {
          content: "";
          position: absolute;
          width: 34px;
          height: 34px;
          border: 2px solid var(--t-orange);
          box-shadow: 0 0 8px var(--t-orange-glow);
          pointer-events: none;
          z-index: 2;
        }

        .image-frame::before {
          top: 0;
          left: 0;
          border-right: none;
          border-bottom: none;
          border-top-left-radius: 6px;
        }

        .image-frame::after {
          top: 0;
          right: 0;
          border-left: none;
          border-bottom: none;
          border-top-right-radius: 6px;
        }

        /* BL + BR corners via explicit span elements */
        .corner {
          position: absolute;
          width: 34px;
          height: 34px;
          border: 2px solid var(--t-orange);
          box-shadow: 0 0 8px var(--t-orange-glow);
          pointer-events: none;
          z-index: 2;
        }

        .corner.bl {
          bottom: 0;
          left: 0;
          border-right: none;
          border-top: none;
          border-bottom-left-radius: 6px;
        }

        .corner.br {
          bottom: 0;
          right: 0;
          border-left: none;
          border-top: none;
          border-bottom-right-radius: 6px;
        }

        /* Circuit line decorations */
        .circuit {
          position: absolute;
          pointer-events: none;
          stroke: var(--t-orange);
          fill: none;
          stroke-width: 1.2;
          opacity: 0.85;
          z-index: 2;
        }

        .circuit-tr {
          top: -14px;
          right: 30px;
          width: 260px;
          height: 30px;
        }

        .circuit-bl {
          bottom: -18px;
          left: 60px;
          width: 340px;
          height: 30px;
        }

        /* Image wrapper — fills the frame */
        .image-wrapper {
          position: relative;
          width: 100%;
          height: 300px;
          overflow: hidden;
          border-radius: 2px;
        }

        .project-image {
          object-fit: cover;
          transition: opacity 0.4s ease;
        }

        .image-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to right,
            rgba(8, 21, 40, 0.45) 0%,
            rgba(8, 21, 40, 0.15) 40%,
            transparent 100%
          );
          pointer-events: none;
        }

        /* ── Below grid ────────────────────────────────────────────────── */
        .below {
          display: grid;
          grid-template-columns: 1.3fr 1fr;
          gap: 30px;
          align-items: start;
        }

        /* ── Quote ─────────────────────────────────────────────────────── */
        .quote h3 {
          font-size: 26px;
          font-weight: 700;
          line-height: 1.25;
          margin-bottom: 16px;
        }

        .quote p {
          color: #c8d3e8;
          font-size: 15px;
          line-height: 1.65;
          margin-bottom: 18px;
          max-width: 540px;
        }

        .author {
          color: #aab8d2;
          font-size: 14px;
        }

        /* ── Results panel ─────────────────────────────────────────────── */
        .results {
          position: relative;
          border: 1.5px solid var(--t-orange);
          border-radius: 8px;
          padding: 20px 22px;
          background: rgba(15, 30, 58, 0.5);
          box-shadow:
            0 0 0 1px rgba(247, 147, 30, 0.15),
            0 0 22px rgba(247, 147, 30, 0.18);
          clip-path: polygon(
            0 0,
            calc(100% - 18px) 0,
            100% 18px,
            100% 100%,
            18px 100%,
            0 calc(100% - 18px)
          );
        }

        .results h4 {
          color: var(--t-orange);
          font-size: 15px;
          letter-spacing: 2px;
          text-transform: uppercase;
          font-weight: 700;
          margin-bottom: 14px;
        }

        .results ul {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .results li {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 14.5px;
          color: #e3ebf9;
        }

        :global(.gear-icon) {
          color: var(--t-orange);
          flex-shrink: 0;
        }

        /* ── CTA ───────────────────────────────────────────────────────── */
        .cta-wrap {
          display: flex;
          justify-content: flex-end;
          margin-top: 18px;
        }

        .cta {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 12px 26px;
          border: 1.5px solid var(--t-orange);
          color: #fff;
          font-weight: 700;
          letter-spacing: 2px;
          font-size: 13px;
          text-transform: uppercase;
          cursor: pointer;
          background: rgba(247, 147, 30, 0.08);
          clip-path: polygon(
            10px 0,
            100% 0,
            100% calc(100% - 10px),
            calc(100% - 10px) 100%,
            0 100%,
            0 10px
          );
          box-shadow: 0 0 14px rgba(247, 147, 30, 0.35);
          text-decoration: none;
          font-family: inherit;
          transition: background 0.2s, box-shadow 0.2s;
        }

        .cta:hover {
          background: rgba(247, 147, 30, 0.2);
          box-shadow: 0 0 20px rgba(247, 147, 30, 0.5);
        }

        .cta:focus-visible {
          outline: 2px solid var(--t-orange);
          outline-offset: 3px;
        }

        /* ── Responsive ────────────────────────────────────────────────── */
        @media (max-width: 980px) {
          .grid {
            grid-template-columns: 1fr;
          }

          .below {
            grid-template-columns: 1fr;
          }

          .arrow {
            display: none;
          }

          .circuit-tr,
          .circuit-bl {
            display: none;
          }

          .title {
            font-size: 32px;
          }
        }

        @media (max-width: 640px) {
          .stage {
            padding: 20px;
          }

          .title {
            font-size: 28px;
          }
        }
      `}</style>
    </section>
  );
}
