import type { ReactNode } from "react";
import { CtaButton } from "./CtaButton";
import { site, whatsappLink } from "../../lib/site";

// Bloco final de contato (formulário + WhatsApp), usado em todas as páginas.
export function ContatoSection({
  titulo,
  mensagemWhatsapp,
}: {
  titulo: ReactNode;
  mensagemWhatsapp: string;
}) {
  const wa = whatsappLink(mensagemWhatsapp);
  return (
    <section id="contato" className="scroll-mt-4 bg-ink text-ink-foreground sm:px-6 sm:py-16">
      <div
        className="mx-auto max-w-4xl rounded-none bg-ink-surface px-6 py-14 text-center shadow-surface sm:rounded-md sm:px-10"
        data-reveal-stagger
      >
        <h2 className="font-display text-3xl font-black uppercase md:text-4xl">{titulo}</h2>
        <p className="mx-auto mt-4 max-w-xl text-ink-muted">
          Sem compromisso. Você recebe um orçamento sob medida, com o preço apresentado ao final.
          Atendimento em Belém e Ananindeua.
        </p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <CtaButton href={site.formUrl}>Preencher formulário de demanda</CtaButton>
          <CtaButton href={wa} variant="outline">
            Falar no WhatsApp
          </CtaButton>
        </div>
      </div>
    </section>
  );
}
