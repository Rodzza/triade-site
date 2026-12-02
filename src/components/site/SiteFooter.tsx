import { Logo } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-ink-border bg-ink text-ink-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <Logo />
        <p className="text-sm text-ink-muted">Mais do que projetos, prevenção em cada detalhe.</p>
      </div>
    </footer>
  );
}
