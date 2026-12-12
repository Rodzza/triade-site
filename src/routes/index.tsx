import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef } from "react";
import { site } from "../lib/site";
import { CtaButton } from "../components/site/CtaButton";
import { ContatoSection } from "../components/site/ContatoSection";
import { SiteFooter } from "../components/site/SiteFooter";
import { SiteHeader } from "../components/site/SiteHeader";
import { TituloSecao } from "../components/site/Secao";
import { useScrollAnimations } from "../lib/scroll-animations";
import {
  diferenciais,
  engenharia,
  frentes,
  institucional,
  metodologia,
  produtos,
} from "../lib/frentes";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tríade — Arquitetura, engenharia, prevenção e sistemas contra incêndio" },
      {
        name: "description",
        content:
          "Engenharia, arquitetura, segurança do trabalho, sistemas contra incêndio e cursos de primeiros socorros com certificação, em Belém e Ananindeua.",
      },
      { property: "og:title", content: "Tríade — Mais que projetos, segurança em todas as etapas" },
      {
        property: "og:description",
        content:
          "Soluções técnicas integradas para proteger pessoas, patrimônios e operações. Atendimento em Belém e Ananindeua.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const sobre = [
  { titulo: "Quem somos", texto: institucional.quemSomos },
  { titulo: "Nossa visão", texto: institucional.visao },
  { titulo: "Nosso propósito", texto: institucional.proposito },
];

function Index() {
  const pageRef = useRef<HTMLDivElement>(null);
  useScrollAnimations(pageRef);
  return (
    <div ref={pageRef} className="min-h-screen bg-background font-sans text-foreground">
      <SiteHeader />

      {/* Promessa */}
      <section className="relative overflow-hidden bg-ink text-ink-foreground">
        <img
          src={engenharia.imagem}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-30"
          fetchPriority="high"
          data-parallax
        />
        <div className="absolute inset-0 bg-linear-to-r from-ink via-ink/85 to-ink/40" />
        <div className="relative mx-auto max-w-6xl px-6 py-24 md:py-32" data-reveal-stagger>
          <p className="font-display text-xs font-bold uppercase tracking-[0.25em] text-primary">
            Planejamento · Segurança · Continuidade
          </p>
          <h1 className="mt-5 max-w-4xl font-display text-4xl font-black uppercase leading-[1.05] md:text-6xl">
            Arquitetura, engenharia,{" "}
            <span className="text-primary">prevenção e sistemas contra incêndio.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-ink-muted">
            Soluções técnicas integradas para proteger pessoas, patrimônios e operações em Belém e
            Ananindeua.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href="#areas"
              className="inline-flex items-center justify-center rounded-sm bg-primary px-6 py-4 font-display text-sm font-bold uppercase tracking-wider text-primary-foreground hover:bg-primary/90"
            >
              Escolha a sua área
            </a>
          </div>
          <p className="mt-6 inline-flex rounded-full bg-ink-surface/80 px-4 py-2 text-sm text-ink-muted shadow-surface backdrop-blur-sm">
            {institucional.slogan}
          </p>
        </div>
      </section>

      {/* As três frentes */}
      <section id="areas" className="scroll-mt-4 mx-auto max-w-6xl px-6 py-20">
        <TituloSecao sobretitulo="Nossas áreas">Três frentes, uma só equipe</TituloSecao>
        <ul data-reveal-stagger className="mt-12 grid gap-4 md:grid-cols-3">
          {frentes.map((f) => (
            <li key={f.to}>
              <Link
                to={f.to}
                className="group relative flex h-full min-h-96 flex-col justify-end overflow-hidden rounded-md bg-ink p-7 text-ink-foreground shadow-raised"
              >
                <img
                  src={f.imagem}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover opacity-50 transition-[opacity,scale] duration-500 group-hover:scale-105 group-hover:opacity-60"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/70 to-transparent" />
                <div className="relative">
                  <p className="font-display text-xs font-bold uppercase tracking-[0.25em] text-primary">
                    {f.pilar}
                  </p>
                  <h3 className="mt-3 font-display text-2xl font-black uppercase leading-tight">
                    {f.nome}
                  </h3>
                  <p className="mt-3 text-ink-muted">{f.chamada}</p>
                  <span className="mt-6 inline-flex font-display text-sm font-bold uppercase tracking-wider text-primary">
                    Conhecer a área{" "}
                    <span
                      aria-hidden
                      className="ml-2 transition-transform group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Quem somos */}
      <section className="bg-ink text-ink-foreground">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <TituloSecao sobretitulo="A Tríade">Quem somos, nossa visão, nosso propósito</TituloSecao>
          <div data-reveal-stagger className="mt-12 grid gap-4 md:grid-cols-3">
            {sobre.map((s) => (
              <div key={s.titulo} className="rounded-md bg-ink-surface p-7 shadow-surface">
                <div className="h-1 w-10 bg-primary" />
                <h3 className="mt-5 font-display text-lg font-bold uppercase">{s.titulo}</h3>
                <p className="mt-3 text-ink-muted">{s.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Diferenciais */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <TituloSecao sobretitulo="Diferenciais Tríade">
          Por que ter um parceiro só para o projeto e a operação
        </TituloSecao>
        <div
          data-reveal-stagger
          className="mt-12 grid gap-px overflow-hidden rounded-sm border bg-border sm:grid-cols-2"
        >
          {diferenciais.map((d, i) => (
            <div key={d.titulo} className="bg-card p-7">
              <span className="font-display text-3xl font-black text-primary/25">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-display text-lg font-bold">{d.titulo}</h3>
              <p className="mt-2 text-muted-foreground">{d.texto}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Metodologia */}
      <section className="bg-muted">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <TituloSecao sobretitulo="Metodologia Tríade">
            Do diagnóstico à melhoria contínua
          </TituloSecao>
          <ol data-reveal-stagger className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {metodologia.map((m, i) => (
              <li key={m.titulo} className="border-t-2 border-primary pt-5">
                <span className="font-display text-sm font-bold text-muted-foreground">
                  Etapa {i + 1}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold">{m.titulo}</h3>
                <p className="mt-2 text-muted-foreground">{m.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Produtos */}
      <section className="bg-ink text-ink-foreground">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <TituloSecao sobretitulo="Produtos Tríade">Escolha o formato de atendimento</TituloSecao>
          <ul data-reveal-stagger className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {produtos.map((p) => (
              <li
                key={p.nome}
                className="rounded-md bg-ink-surface p-7 shadow-surface transition-[background-color,box-shadow,translate] duration-300 hover:-translate-y-1 hover:bg-ink-raised hover:shadow-raised"
              >
                <h3 className="font-display text-lg font-bold uppercase text-primary">{p.nome}</h3>
                <p className="mt-3">{p.texto}</p>
                <p className="mt-3 text-sm text-ink-muted">{p.entrega}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Prova */}
      <section className="bg-muted">
        <div
          data-reveal-stagger
          className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-2"
        >
          <div>
            <p className="font-display text-xs font-bold uppercase tracking-[0.25em] text-primary">
              Nossos trabalhos
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold uppercase">
              Veja o que já fizemos
            </h2>
            <p className="mt-4 text-muted-foreground">
              Fotos de serviços realizados e o portfólio completo no Instagram.
            </p>
            <div className="mt-8">
              <CtaButton href={site.instagramUrl} variant="outline">
                Ver portfólio no Instagram
              </CtaButton>
            </div>
          </div>
          <div>
            <p className="font-display text-xs font-bold uppercase tracking-[0.25em] text-primary">
              Quem já contratou
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold uppercase">Depoimentos</h2>
            <div className="mt-6 rounded-sm border border-dashed border-muted-foreground/40 p-6 text-muted-foreground">
              Os depoimentos de clientes entram aqui em breve.
            </div>
          </div>
        </div>
      </section>

      <ContatoSection
        titulo={
          <>
            Vamos conversar? <span className="text-primary">Conte o que precisa.</span>
          </>
        }
        mensagemWhatsapp="Olá! Vi o site da Tríade e quero saber mais."
      />

      <SiteFooter />
    </div>
  );
}
