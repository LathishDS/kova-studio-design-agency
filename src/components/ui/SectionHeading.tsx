import type { ReactNode } from "react";

type SectionHeadingProps = {
  id: string;
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
};

export function SectionHeading({
  id,
  index,
  eyebrow,
  title,
  description,
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={className}>
      <div className="flex items-center gap-4 border-t border-line pt-5">
        <span className="font-mono text-[11px] tracking-[0.18em] text-muted">{index}</span>
        <span className="h-px flex-1 bg-line" aria-hidden="true" />
        <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-muted">
          {eyebrow}
        </span>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-end">
        <h2
          id={id}
          className="text-balance font-display text-[clamp(2.4rem,4.6vw,4.25rem)] font-semibold leading-[0.98] tracking-[-0.035em] lg:col-span-8"
        >
          {title}
        </h2>
        {description ? (
          <p className="max-w-md text-sm leading-relaxed text-muted lg:col-span-4 lg:justify-self-end">
            {description}
          </p>
        ) : null}
      </div>
    </div>
  );
}
