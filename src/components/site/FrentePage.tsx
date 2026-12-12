import { Link } from "@tanstack/react-router";
import { useRef, type ReactNode } from "react";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { ContatoSection } from "./ContatoSection";
import { TituloSecao } from "./Secao";
import { frentes, produtos, type Frente, type Servico } from "../../lib/frentes";
import { useScrollAnimations } from "../../lib/scroll-animations";

function CartaoServico({ servico }: { servico: Servico }) {
  return (
    <div className="flex h-full flex-col bg-card p-7">
      <div className="h-1 w-10 bg-primary" />
      <h3 className="mt-5 font-display text-lg font-bold">{servico.titulo}</h3>
      <p className="mt-2 text-muted-foreground">{servico.texto}</p>
      {servico.link && (
        <Link
          to={servico.link.to}
          className="mt-auto pt-5 font-display text-sm font-bold uppercase tracking-wider text-primary hover:underline"
        >
          {servico.link.rotulo} →
        </Link>
      )}
    </div>
  );
}

// Faz o último card ocupar o espaço que sobraria vazio na grade (o fundo cinza da grade
// apareceria no buraco). 4 itens ficam em 2 colunas; 5 em 3 + 2 com o último mais largo.
function spanUltimo(idx: number, total: number) {
  if (idx !== total - 1) return "";
  const classes: string[] = [];
  if (total % 2 === 1) classes.push("sm:col-span-2");
  if (total % 3 === 2) classes.push("lg:col-span-2");
  else if (total % 3 === 0) classes.push("lg:col-span-1");
  return classes.join(" ");
}

// Página de uma das três frentes (Engenharia, Arquitetura, Segurança e incêndio).
// `extra` entra entre os serviços e os produtos (ex.: o trecho de primeiros socorros).
export function FrentePage({ frente, extra }: { frente: Frente; extra?: ReactNode }) {
  const pageRef = useRef<HTMLDivElement>(null);
  useScrollAnimations(pageRef);
  const produtosDaFrente = produtos.filter((p) => frente.produtos.includes(p.nome));
  const outras = frentes.filter((f) => f.to !== frente.to);

  return (
    <div ref={pageRef} className="min-h-screen bg-background font-sans text-foreground">
      <SiteHeader />

      <section className="relative overflow-hidden bg-ink text-ink-foreground">
        <img
          src={frente.imagem}
          alt={frente.imagemAlt}
          className="absolute inset-0 h-full w-full object-cover opacity-40"
          fetchPriority="high"
          data-parallax
        />
        <div className="absolute inset-0 bg-linear-to-r from-ink via-ink/85 to-ink/30" />
        <div className="relative mx-auto max-w-6xl px-6 py-24 md:py-32" data-reveal-stagger>
          <p className="font-display text-xs font-bold uppercase tracking-[0.25em] text-primary">
            Pilar: {frente.pilar}
          </p>
          <h1 className="mt-5 max-w-3xl font-display text-4xl font-black uppercase leading-[1.05] md:text-6xl">
            {frente.nome}
          </h1>
          <p className="mt-4 font-display text-lg font-bold uppercase tracking-wider text-ink-foreground/90">
            {frente.chamada}
          </p>
          <p className="mt-6 max-w-2xl text-lg text-ink-muted">{frente.intro}</p>
          <div className="mt-10">
            <a
              href="#contato"
              className="inline-flex items-center justify-center rounded-sm bg-primary px-6 py-4 font-display text-sm font-bold uppercase tracking-wider text-primary-foreground hover:bg-primary/90"
            >
              Pedir orçamento
            </a>
          </div>
        </div>
      </section>

      {frente.grupos.map((g, i) => (
        <section key={g.titulo} className={i % 2 === 1 ? "bg-muted" : ""}>
          <div className="mx-auto max-w-6xl px-6 py-20">
            <TituloSecao sobretitulo={i === 0 ? "O que fazemos" : frente.nome}>
              {g.titulo}
            </TituloSecao>
            <ul
              data-reveal-stagger
              className={`mt-12 grid gap-px overflow-hidden rounded-sm border bg-border sm:grid-cols-2 ${
                g.servicos.length % 3 === 0 || g.servicos.length % 3 === 2 ? "lg:grid-cols-3" : ""
              }`}
            >
              {g.servicos.map((s, idx) => (
                <li key={s.titulo} className={spanUltimo(idx, g.servicos.length)}>
                  <CartaoServico servico={s} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      {extra}

      {produtosDaFrente.length > 0 && (
        <section className="bg-ink text-ink-foreground">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <TituloSecao sobretitulo="Como contratar">Produtos Tríade para esta área</TituloSecao>
            <ul data-reveal-stagger className="mt-12 grid gap-4 md:grid-cols-3">
              {produtosDaFrente.map((p) => (
                <li
                  key={p.nome}
                  className="rounded-md bg-ink-surface p-7 shadow-surface transition-[background-color,box-shadow,translate] duration-300 hover:-translate-y-1 hover:bg-ink-raised hover:shadow-raised"
                >
                  <h3 className="font-display text-lg font-bold uppercase text-primary">
                    {p.nome}
                  </h3>
                  <p className="mt-3">{p.texto}</p>
                  <p className="mt-3 text-sm text-ink-muted">{p.entrega}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-6xl px-6 py-20">
        <TituloSecao sobretitulo="Tudo em uma só equipe">Conheça as outras áreas</TituloSecao>
        <ul data-reveal-stagger className="mt-10 grid gap-4 sm:grid-cols-2">
          {outras.map((f) => (
            <li key={f.to}>
              <Link
                to={f.to}
                className="group flex items-center justify-between gap-4 rounded-sm border bg-card p-6 transition-colors hover:border-primary"
              >
                <div>
                  <p className="font-display text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    {f.pilar}
                  </p>
                  <p className="mt-1 font-display text-lg font-bold">{f.nome}</p>
                </div>
                <span
                  aria-hidden
                  className="font-display text-2xl text-primary transition-transform group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <ContatoSection
        titulo={
          <>
            Precisa de {frente.menu.toLowerCase()}?{" "}
            <span className="text-primary">Conte o que precisa.</span>
          </>
        }
        mensagemWhatsapp={frente.mensagemWhatsapp}
      />

      <SiteFooter />
    </div>
  );
}
