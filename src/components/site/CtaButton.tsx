import type { ReactNode } from "react";

// Button for an external link. A null href renders a disabled "em breve" state
// instead of a broken link (see src/lib/site.ts).
export function CtaButton({
  href,
  children,
  variant = "primary",
}: {
  href: string | null;
  children: ReactNode;
  variant?: "primary" | "outline";
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-sm px-6 py-4 font-display text-sm font-bold uppercase tracking-wider transition-colors";
  const styles =
    variant === "primary"
      ? "bg-primary text-primary-foreground hover:bg-primary/90"
      : "border border-current hover:bg-primary hover:border-primary hover:text-primary-foreground";
  if (!href) {
    return (
      <span className={`${base} ${styles} cursor-not-allowed opacity-60`} aria-disabled="true">
        {children} <span className="text-xs normal-case tracking-normal">(em breve)</span>
      </span>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`${base} ${styles}`}>
      {children}
    </a>
  );
}
