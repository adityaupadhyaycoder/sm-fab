type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  theme?: "light" | "dark";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  theme = "light",
  className = "",
}: SectionHeadingProps) {
  const isDark = theme === "dark";

  return (
    <div className={`mb-lg ${className}`.trim()}>
      <p
        className={`font-label-caps text-[11px] sm:text-[12px] md:text-[13px] uppercase tracking-[0.16em] mb-2 ${isDark ? "text-molten-amber" : "text-ember-orange"}`}
      >
        {eyebrow}
      </p>
      <h2
        className={`font-heading-lg text-[2rem] sm:text-[2.35rem] lg:text-[2.7rem] leading-[1.08] mb-3 ${isDark ? "text-white" : "text-primary"}`}
      >
        {title}
      </h2>
      <p
        className={`text-[1rem] sm:text-[1.05rem] lg:text-[1.1rem] leading-[1.6] max-w-2xl ${isDark ? "text-white/85" : "text-on-surface-variant"}`}
      >
        {description}
      </p>
    </div>
  );
}
