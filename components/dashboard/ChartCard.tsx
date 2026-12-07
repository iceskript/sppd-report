import type { ReactNode } from "react";

type ChartCardProps = {
  children: ReactNode;
  className?: string;
  eyebrow: string;
  periodLabel?: string;
  title: string;
  titleId: string;
};

export default function ChartCard({
  children,
  className = "",
  eyebrow,
  periodLabel,
  title,
  titleId,
}: ChartCardProps) {
  return (
    <article
      aria-labelledby={titleId}
      className={`min-w-0 rounded-[14px] border border-border bg-card-bg p-5 shadow-[0_4px_24px_rgba(20,23,43,0.06)] sm:p-6 ${className}`}
    >
      <header className="mb-5 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-text-muted">{eyebrow}</p>
          <h2
            id={titleId}
            className="mt-1 text-base font-semibold tracking-[-0.01em] text-text-primary"
          >
            {title}
          </h2>
        </div>
        {periodLabel ? (
          <span className="shrink-0 rounded-full bg-page-bg px-3 py-1.5 text-[11px] font-medium text-text-muted">
            {periodLabel}
          </span>
        ) : null}
      </header>
      {children}
    </article>
  );
}
