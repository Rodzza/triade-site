export function Logo() {
  return (
    <div className="flex items-center gap-3">
      <svg viewBox="0 0 40 36" className="h-8 w-9 shrink-0 text-primary" aria-hidden="true">
        <path d="M20 0 40 36H0Z" fill="currentColor" />
        <path d="M20 13 29 30H11Z" className="fill-ink" />
      </svg>
      <span className="font-display text-xl font-black tracking-[0.12em]">TRÍADE</span>
    </div>
  );
}
