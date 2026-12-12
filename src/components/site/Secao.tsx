import type { ReactNode } from "react";

// Sobretítulo vermelho + título das seções, no padrão visual do site.
export function TituloSecao({
  sobretitulo,
  children,
  className = "",
}: {
  sobretitulo: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <p
        data-reveal
        className="font-display text-xs font-bold uppercase tracking-[0.25em] text-primary"
      >
        {sobretitulo}
      </p>
      <h2
        data-reveal
        className="mt-3 max-w-3xl font-display text-3xl font-extrabold uppercase md:text-4xl"
      >
        {children}
      </h2>
    </div>
  );
}
