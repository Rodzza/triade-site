import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";

const nav = [
  { to: "/", label: "Início" },
  { to: "/treinamentos", label: "Treinamentos" },
  { to: "/certificacoes", label: "Certificações" },
] as const;

export function SiteHeader() {
  return (
    <header className="bg-ink text-ink-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
        <Link to="/" aria-label="Tríade — página inicial">
          <Logo />
        </Link>
        <nav aria-label="Principal">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {nav.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  activeOptions={{ exact: true }}
                  className="font-display text-xs font-bold uppercase tracking-wider text-ink-muted transition-colors hover:text-ink-foreground data-[status=active]:text-primary"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
