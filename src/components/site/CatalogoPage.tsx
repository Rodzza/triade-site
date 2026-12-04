import { useRef } from "react";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { CtaButton } from "./CtaButton";
import { site, whatsappLink } from "../../lib/site";
import type { ItemCatalogo } from "../../lib/catalogo";
import { useScrollAnimations } from "../../lib/scroll-animations";

function Detalhe({ rotulo, valor }: { rotulo: string; valor: string | null }) {
  return (
    <div>
      <dt className="font-display text-[0.7rem] font-bold uppercase tracking-wider text-muted-foreground">
        {rotulo}
      </dt>
      <dd className={valor ? "mt-1" : "mt-1 text-muted-foreground italic"}>
        {valor ?? "A confirmar"}
      </dd>
    </div>
  );
}

function CartaoItem({ item }: { item: ItemCatalogo }) {
  return (
    <>
      <div className="h-1 w-10 bg-primary" />
      <h2 className="mt-5 font-display text-xl font-bold">{item.titulo}</h2>
      <p className="mt-2 text-muted-foreground">{item.resumo}</p>
      {item.topicos.length > 0 && (
        <ul className="mt-5 space-y-2">
          {item.topicos.map((t) => (
            <li key={t} className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-primary" />
              <span>{t}</span>
            </li>
          ))}
        </ul>
      )}
      <dl className="mt-6 grid grid-cols-2 gap-4 border-t pt-5 text-sm">
        <Detalhe rotulo="Para quem" valor={item.publico} />
        <Detalhe rotulo="Carga horária" valor={item.cargaHoraria} />
        <Detalhe rotulo="Modalidade" valor={item.modalidade} />
        <Detalhe rotulo="Validade" valor={item.validade} />
      </dl>
    </>
  );
}

// Faixa horizontal: o scroll vertical move os cards para o lado enquanto a seção fica
// fixada na tela (ver data-hscroll em src/lib/scroll-animations.ts). Sem animação
// (ou com "reduzir movimento"), vira um carrossel comum de arrastar.
function FaixaHorizontal({ itens }: { itens: ItemCatalogo[] }) {
  // Alinha o primeiro card à coluna de conteúdo (max-w-6xl + px-6) do resto do site.
  const recuo = "max(1.5rem, calc((100vw - 72rem) / 2 + 1.5rem))";
  const borda = "clamp(1.5rem, 8vw, 7rem)";
  const fade = `linear-gradient(90deg, transparent, #000 ${borda}, #000 calc(100% - ${borda}), transparent)`;
  return (
    <section
      data-hscroll
      aria-label="Lista de certificações"
      className="flex min-h-svh flex-col justify-center overflow-hidden py-8 md:py-16"
    >
      <div className="mx-auto w-full max-w-6xl px-6" data-reveal-stagger>
        <p className="font-display text-xs font-bold uppercase tracking-[0.25em] text-primary">
          {itens.length} {itens.length === 1 ? "certificação" : "certificações"}
        </p>
        <div className="mt-3 flex items-end justify-between gap-6">
          <h2 className="font-display text-xl font-extrabold uppercase sm:text-2xl md:text-3xl">
            Role para conhecer cada uma
          </h2>
          <span aria-hidden className="hidden font-display text-2xl text-primary sm:block">
            →
          </span>
        </div>
        <div className="mt-4 h-1 w-full md:mt-6 overflow-hidden rounded-full bg-border">
          <div data-hscroll-progress className="h-full w-full bg-primary" />
        </div>
      </div>
      {/* Fade nas bordas: os cards somem suavemente ao entrar e sair da tela. */}
      <div
        data-hscroll-viewport
        className="w-full snap-x snap-mandatory overflow-x-auto py-8 md:py-10"
        // scroll-padding: o "snap" do carrossel respeita o recuo e não desloca os cards.
        style={{ maskImage: fade, WebkitMaskImage: fade, scrollPaddingInline: recuo }}
      >
        <ul
          data-hscroll-track
          className="flex w-max gap-4 md:gap-6"
          style={{ paddingLeft: recuo, paddingRight: recuo }}
        >
          {itens.map((item, i) => (
            <li
              key={item.titulo}
              className="flex w-[82vw] shrink-0 snap-start flex-col rounded-sm border bg-card p-5 sm:w-[26rem] sm:p-7 lg:w-[34rem]"
            >
              <span className="font-display text-3xl font-black text-primary/25 sm:text-4xl">
                {String(i + 1).padStart(2, "0")}
              </span>
              <CartaoItem item={item} />
            </li>
          ))}
          <li className="flex w-[82vw] shrink-0 snap-start flex-col justify-between rounded-md bg-ink p-5 text-ink-foreground shadow-raised sm:w-[26rem] sm:p-7 lg:w-[34rem]">
            <div>
              <div className="h-1 w-10 bg-primary" />
              <p className="mt-5 font-display text-xl font-bold uppercase">
                Não achou o que precisa?
              </p>
              <p className="mt-2 text-ink-muted">
                Atendimento em Belém e Ananindeua. Datas, turmas e valores são combinados no
                orçamento.
              </p>
            </div>
            <a
              href="#contato"
              className="mt-8 font-display text-sm font-bold uppercase tracking-wider text-primary hover:underline"
            >
              Pedir orçamento ↓
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}

export function CatalogoPage({
  sobretitulo,
  titulo,
  intro,
  itens,
  mensagemWhatsapp,
  layout = "grade",
}: {
  sobretitulo: string;
  titulo: string;
  intro: string;
  itens: ItemCatalogo[];
  mensagemWhatsapp: string;
  // "horizontal": cards em faixa com scroll horizontal fixado (usado em Certificações).
  layout?: "grade" | "horizontal";
}) {
  const wa = whatsappLink(mensagemWhatsapp);
  const pageRef = useRef<HTMLDivElement>(null);
  useScrollAnimations(pageRef);
  return (
    <div ref={pageRef} className="min-h-screen bg-background font-sans text-foreground">
      <SiteHeader />

      <section className="bg-ink text-ink-foreground">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-24" data-reveal-stagger>
          <p className="font-display text-xs font-bold uppercase tracking-[0.25em] text-primary">
            {sobretitulo}
          </p>
          <h1 className="mt-5 max-w-3xl font-display text-4xl font-black uppercase leading-[1.05] md:text-5xl">
            {titulo}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-ink-muted">{intro}</p>
        </div>
      </section>

      {layout === "horizontal" ? (
        <FaixaHorizontal itens={itens} />
      ) : (
        <section className="mx-auto max-w-6xl px-6 py-20">
          <ul data-reveal-stagger className="grid gap-6 md:grid-cols-2">
            {itens.map((item) => (
              <li key={item.titulo} className="flex flex-col rounded-sm border bg-card p-7">
                <CartaoItem item={item} />
              </li>
            ))}
          </ul>
          <p data-reveal className="mt-8 text-sm text-muted-foreground">
            Atendimento em Belém e Ananindeua. Datas, turmas e valores são combinados no orçamento.
          </p>
        </section>
      )}

      <section id="contato" className="scroll-mt-4 bg-ink text-ink-foreground sm:px-6 sm:py-16">
        <div
          className="mx-auto max-w-4xl rounded-none bg-ink-surface px-6 py-14 text-center shadow-surface sm:rounded-md sm:px-10"
          data-reveal-stagger
        >
          <h2 className="font-display text-3xl font-black uppercase md:text-4xl">
            Quer para a sua equipe? <span className="text-primary">Conte o que precisa.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-ink-muted">
            Sem compromisso. Você recebe um orçamento sob medida, com o preço apresentado ao final.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <CtaButton href={site.formUrl}>Preencher formulário de demanda</CtaButton>
            <CtaButton href={wa} variant="outline">
              Falar no WhatsApp
            </CtaButton>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
