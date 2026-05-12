import { PROCESS_STEPS } from "@/data/content";
import { SectionHeading } from "@/components/sections/SectionHeading";

const STEP_THEME = [
  {
    ring: "ring-[#f5b700]",
    pin: "before:border-t-[#f5b700]",
    chip: "bg-[#f4e8c7]",
    iconBg: "bg-[#fffdf6]",
  },
  {
    ring: "ring-[#f79a00]",
    pin: "before:border-t-[#f79a00]",
    chip: "bg-[#f1e3ca]",
    iconBg: "bg-[#fffaf2]",
  },
  {
    ring: "ring-[#1689d7]",
    pin: "before:border-t-[#1689d7]",
    chip: "bg-[#cfe1ef]",
    iconBg: "bg-[#f4faff]",
  },
  {
    ring: "ring-[#18a9c9]",
    pin: "before:border-t-[#18a9c9]",
    chip: "bg-[#cfeaf1]",
    iconBg: "bg-[#f3fcff]",
  },
  {
    ring: "ring-[#48bda9]",
    pin: "before:border-t-[#48bda9]",
    chip: "bg-[#d6ece8]",
    iconBg: "bg-[#f2fffc]",
  },
] as const;

function StepIcon({ index }: { index: number }) {
  const classes = "h-8 w-8 stroke-[#2b2f39] fill-none stroke-[1.8]";

  if (index === 0) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={classes}>
        <path d="m14 7 3-3 3 3-3 3M4 20l5-5M10 14 4 8l3-3 6 6M13 17l-2 2" />
      </svg>
    );
  }

  if (index === 1) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={classes}>
        <path d="M4 17v-2a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v2M7.5 10.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM13 7h7M13 11h7M13 15h7" />
      </svg>
    );
  }

  if (index === 2) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={classes}>
        <path d="M12 3c3 3 4 6 4 8a4 4 0 1 1-8 0c0-2 1-5 4-8ZM12 18v3M9 21h6" />
      </svg>
    );
  }

  if (index === 3) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={classes}>
        <rect x="5" y="4" width="14" height="17" rx="2" />
        <path d="M9 2h6M8 9h8M8 13h8M8 17h5" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={classes}>
      <path d="M6 4h12v16H6zM9 8h6M9 12h6M9 16h3" />
      <path d="m15 17 2 2 3-3" />
    </svg>
  );
}

export function ProcessSection() {
  return (
    <section className="py-xl bg-surface" id="process">
      <div className="container mx-auto px-6 lg:px-10">
        <SectionHeading
          eyebrow="How We Work"
          title="Clear Process from First Call to Handover"
          description="A practical five-step delivery flow designed to keep scope, quality, and timeline aligned throughout your project."
        />

        <ol className="relative reveal grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-8 xl:gap-5">
          <div
            className="hidden xl:block absolute left-0 right-0 top-[95px] h-2 bg-[radial-gradient(circle,_#c8ccd6_4px,_transparent_5px)] bg-[length:24px_8px] bg-repeat-x"
            aria-hidden="true"
          />

          {PROCESS_STEPS.map((step, index) => {
            const theme = STEP_THEME[index] ?? STEP_THEME[STEP_THEME.length - 1];

            return (
              <li key={step.title} className="relative text-center px-2">
                <p className="font-heading-md text-primary mb-4">{`Step ${index + 1}`}</p>

                <div
                  className={`relative mx-auto h-24 w-24 rounded-full bg-white ring-8 ${theme.ring} ${theme.pin} before:content-[''] before:absolute before:left-1/2 before:-translate-x-1/2 before:top-full before:border-x-[9px] before:border-x-transparent before:border-t-[18px]`}
                >
                  <span
                    className={`absolute inset-2 rounded-full ${theme.iconBg} flex items-center justify-center`}
                  >
                    <StepIcon index={index} />
                  </span>
                </div>

                <div className={`mt-8 rounded-full ${theme.chip} px-5 py-3 inline-flex items-center justify-center min-w-[180px]`}>
                  <h3 className="font-heading-md text-primary">{step.title}</h3>
                </div>
                <p className="mt-4 text-on-surface-variant max-w-[220px] mx-auto">{step.description}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
} 
