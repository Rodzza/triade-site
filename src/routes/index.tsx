import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import treinamentoImg from "../assets/treinamento-rcp.jpg";
import predialImg from "../assets/predial.jpg";
import { site, whatsappLink } from "../lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tríade — Veja um trecho do nosso treinamento de primeiros socorros" },
      {
        name: "description",
        content:
          "Segurança do trabalho, primeiros socorros, arquitetura, engenharia, certificações prediais e sistemas contra incêndio e pânico em Belém e Ananindeua.",
      },
      { property: "og:title", content: "Tríade — Mais do que projetos, prevenção em cada detalhe" },
      {
        property: "og:description",
        content: "Veja um trecho do treinamento antes de decidir. Atendimento em Belém e Ananindeua.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const WA_MSG = "Olá! Vi o trecho do treinamento no site da Tríade e quero saber mais.";

const servicos = [
  {
    titulo: "Segurança do trabalho e primeiros socorros",
    texto: "Certificações de segurança e primeiros socorros no trabalho, com acompanhamento da empresa.",
  },
  {
    titulo: "Treinamentos",
    texto: "Treinamentos para equipes sobre segurança e primeiros socorros.",
  },
  {
    titulo: "Arquitetura e engenharia",
    texto: "Serviços de arquitetura e engenharia para o seu projeto.",
  },
  {
    titulo: "Certificações prediais",
    texto: "Certificações para o seu imóvel ou edificação.",
  },
  {
    titulo: "Sistemas contra incêndio e pânico",
    texto: "Prevenção e sistemas contra incêndio e pânico.",
  },
];

const passosRcp = [
  { n: "01", titulo: "Reconheça", texto: "o que está acontecendo." },
  { n: "02", titulo: "Acione", texto: "o serviço de emergência." },
  { n: "03", titulo: "Inicie", texto: "as compressões torácicas." },
  { n: "04", titulo: "Se possível,", texto: "faça as ventilações de resgate." },
];

const etapas = [
  { titulo: "Você vê", texto: "Assiste a um trecho do treinamento e avalia a qualidade por conta própria." },
  { titulo: "Você conta o que precisa", texto: "Preenche um formulário rápido com a sua demanda." },
  { titulo: "Você recebe o orçamento", texto: "Um orçamento sob medida, com o preço apresentado ao final." },
  { titulo: "Você fecha como preferir", texto: "Pelo WhatsApp ou em uma reunião presencial." },
];

function Logo() {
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

function CtaButton({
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

function Index() {
  const wa = whatsappLink(WA_MSG);
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      {/* Topo */}
      <header className="bg-ink text-ink-foreground">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-5">
          <Logo />
          <a
            href="#trecho"
            className="hidden font-display text-xs font-bold uppercase tracking-wider text-ink-muted hover:text-ink-foreground sm:inline"
          >
            Ver o trecho do treinamento
          </a>
        </div>
      </header>

      {/* Promessa */}
      <section className="relative overflow-hidden bg-ink text-ink-foreground">
        <img
          src={treinamentoImg}
          alt="Treinamento de reanimação cardiopulmonar com manequim"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-linear-to-r from-ink via-ink/85 to-transparent" />
        <div className="relative mx-auto max-w-6xl px-6 py-24 md:py-32">
          <p className="font-display text-xs font-bold uppercase tracking-[0.25em] text-primary">
            Belém e Ananindeua
          </p>
          <h1 className="mt-5 max-w-3xl font-display text-4xl font-black uppercase leading-[1.05] md:text-6xl">
            Veja como treinamos antes de <span className="text-primary">decidir qualquer coisa.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-ink-muted">
            Assista a um trecho do nosso treinamento básico de primeiros socorros. Se fizer sentido para a
            sua empresa ou o seu imóvel, conte o que você precisa e receba um orçamento sob medida.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href="#trecho"
              className="inline-flex items-center justify-center rounded-sm bg-primary px-6 py-4 font-display text-sm font-bold uppercase tracking-wider text-primary-foreground hover:bg-primary/90"
            >
              Ver o trecho do treinamento
            </a>
          </div>
          <p className="mt-6 text-sm text-ink-muted">Sem compromisso · Resposta em até 24h</p>
        </div>
      </section>

      {/* Serviços */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <p className="font-display text-xs font-bold uppercase tracking-[0.25em] text-primary">O que fazemos</p>
        <h2 className="mt-3 max-w-2xl font-display text-3xl font-extrabold uppercase md:text-4xl">
          Arquitetura, engenharia, prevenção e sistemas contra incêndio e pânico
        </h2>
        <div className="mt-12 grid gap-px overflow-hidden rounded-sm border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {servicos.map((s) => (
            <div key={s.titulo} className="bg-card p-7">
              <div className="h-1 w-10 bg-primary" />
              <h3 className="mt-5 font-display text-lg font-bold">{s.titulo}</h3>
              <p className="mt-2 text-muted-foreground">{s.texto}</p>
            </div>
          ))}
          <div className="relative min-h-48 bg-ink">
            <img
              src={predialImg}
              alt="Corredor de edificação com extintor e sinalização de saída de emergência"
              className="absolute inset-0 h-full w-full object-cover opacity-80"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Amostra do material */}
      <section id="trecho" className="scroll-mt-4 bg-ink text-ink-foreground">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="font-display text-xs font-bold uppercase tracking-[0.25em] text-primary">
            Trecho do treinamento
          </p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-extrabold uppercase md:text-4xl">
            Primeiros socorros: os passos da RCP
          </h2>
          <p className="mt-4 max-w-2xl text-ink-muted">
            A RCP (reanimação cardiopulmonar) é simples, pode ser aprendida e aumenta muito as chances de
            sobrevivência em casos de parada cardiorrespiratória.
          </p>
          <ol className="mt-12 grid gap-px overflow-hidden rounded-sm bg-ink-border sm:grid-cols-2 lg:grid-cols-4">
            {passosRcp.map((p) => (
              <li key={p.n} className="bg-ink p-7">
                <span className="font-display text-4xl font-black text-primary">{p.n}</span>
                <h3 className="mt-4 font-display text-lg font-bold uppercase">{p.titulo}</h3>
                <p className="mt-1 text-ink-muted">{p.texto}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-sm text-ink-muted">
            Este é só um trecho. O treinamento completo é apresentado no orçamento.
          </p>
        </div>
      </section>

      {/* Mecanismo */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <p className="font-display text-xs font-bold uppercase tracking-[0.25em] text-primary">Como funciona</p>
        <h2 className="mt-3 font-display text-3xl font-extrabold uppercase md:text-4xl">
          Veja antes, decida depois
        </h2>
        <div className="mt-12 grid gap-8 md:grid-cols-4">
          {etapas.map((e, i) => (
            <div key={e.titulo} className="border-t-2 border-primary pt-5">
              <span className="font-display text-sm font-bold text-muted-foreground">Passo {i + 1}</span>
              <h3 className="mt-2 font-display text-lg font-bold">{e.titulo}</h3>
              <p className="mt-2 text-muted-foreground">{e.texto}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Prova */}
      <section className="bg-muted">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-2">
          <div>
            <p className="font-display text-xs font-bold uppercase tracking-[0.25em] text-primary">
              Nossos trabalhos
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold uppercase">Veja o que já fizemos</h2>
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

      {/* Segurança + Decisão */}
      <section className="bg-ink text-ink-foreground">
        <div className="mx-auto max-w-4xl px-6 py-24 text-center">
          <h2 className="font-display text-3xl font-black uppercase md:text-5xl">
            Fez sentido para você? <span className="text-primary">Conte o que precisa.</span>
          </h2>
          <ul className="mx-auto mt-8 grid max-w-2xl gap-3 text-left text-ink-muted sm:grid-cols-2">
            {[
              "Sem compromisso: ver o material não obriga a contratar.",
              "Resposta em até 24h pelo WhatsApp.",
              "Preço apresentado ao final do orçamento, conforme o serviço.",
              "Atendimento em Belém e Ananindeua.",
            ].map((t) => (
              <li key={t} className="flex gap-3">
                <span className="mt-2 h-2 w-2 shrink-0 bg-primary" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
          <div className="mt-12 flex flex-col justify-center gap-3 sm:flex-row">
            <CtaButton href={site.formUrl}>Preencher formulário de demanda</CtaButton>
            <CtaButton href={wa} variant="outline">
              Falar no WhatsApp
            </CtaButton>
          </div>
        </div>
      </section>

      <footer className="border-t border-ink-border bg-ink text-ink-foreground">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
          <Logo />
          <p className="text-sm text-ink-muted">Mais do que projetos, prevenção em cada detalhe.</p>
        </div>
      </footer>
    </div>
  );
}
