import { Link, useLocation } from "@tanstack/react-router";
import { Logo } from "./Logo";

// Treinamentos e Certificações fazem parte da frente de Segurança: o item dela fica
// ativo também nessas páginas.
const nav = [
  { to: "/", label: "Início", ativoEm: ["/"] },
  { to: "/engenharia", label: "Engenharia", ativoEm: ["/engenharia"] },
  { to: "/arquitetura", label: "Arquitetura", ativoEm: ["/arquitetura"] },
  {
    to: "/seguranca",
    label: "Segurança e incêndio",
    ativoEm: ["/seguranca", "/treinamentos", "/certificacoes"],
  },
] as const;

export function SiteHeader() {
  const pathname = useLocation({ select: (l) => l.pathname.replace(/\/$/, "") || "/" });
  return (
    <header className="bg-ink text-ink-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-5 md:flex-row md:items-center md:justify-between">
        <Link to="/" aria-label="Tríade — página inicial">
          <Logo />
        </Link>
        <nav aria-label="Principal">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {nav.map((item) => {
              const ativo = (item.ativoEm as readonly string[]).includes(pathname);
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    aria-current={ativo ? "page" : undefined}
                    className={`font-display text-xs font-bold uppercase tracking-wider transition-colors ${
                      ativo ? "text-primary" : "text-ink-muted hover:text-ink-foreground"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
