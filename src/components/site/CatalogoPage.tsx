import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { CtaButton } from "./CtaButton";
import { site, whatsappLink } from "../../lib/site";
import type { ItemCatalogo } from "../../lib/catalogo";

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

export function CatalogoPage({
  sobretitulo,
  titulo,
  intro,
  itens,
  mensagemWhatsapp,
}: {
  sobretitulo: string;
  titulo: string;
  intro: string;
  itens: ItemCatalogo[];
  mensagemWhatsapp: string;
}) {
  const wa = whatsappLink(mensagemWhatsapp);
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <SiteHeader />

      <section className="bg-ink text-ink-foreground">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
          <p className="font-display text-xs font-bold uppercase tracking-[0.25em] text-primary">
            {sobretitulo}
          </p>
          <h1 className="mt-5 max-w-3xl font-display text-4xl font-black uppercase leading-[1.05] md:text-5xl">
            {titulo}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-ink-muted">{intro}</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <ul className="grid gap-6 md:grid-cols-2">
          {itens.map((item) => (
            <li key={item.titulo} className="flex flex-col rounded-sm border bg-card p-7">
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
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-muted-foreground">
          Atendimento em Belém e Ananindeua. Datas, turmas e valores são combinados no orçamento.
        </p>
      </section>

      <section className="bg-ink text-ink-foreground">
        <div className="mx-auto max-w-4xl px-6 py-20 text-center">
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
