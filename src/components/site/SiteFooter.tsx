import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";
import { frentes, institucional } from "../../lib/frentes";

export function SiteFooter() {
  return (
    <footer className="border-t border-ink-border bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-10 md:grid-cols-[1fr_auto] md:items-start">
        <div>
          <Logo />
          <p className="mt-4 text-sm text-ink-muted">{institucional.slogan}</p>
          <p className="mt-1 text-sm text-ink-muted">Atendimento em Belém e Ananindeua.</p>
        </div>
        <nav aria-label="Áreas">
          <ul className="flex flex-col gap-2 text-sm">
            {frentes.map((f) => (
              <li key={f.to}>
                <Link to={f.to} className="text-ink-muted hover:text-ink-foreground">
                  {f.nome}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/treinamentos" className="text-ink-muted hover:text-ink-foreground">
                Treinamentos
              </Link>
            </li>
            <li>
              <Link to="/certificacoes" className="text-ink-muted hover:text-ink-foreground">
                Certificações
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
