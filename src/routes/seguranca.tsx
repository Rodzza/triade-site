import { createFileRoute, Link } from "@tanstack/react-router";
import treinamentoImg from "../assets/treinamento-rcp.jpg";
import { FrentePage } from "../components/site/FrentePage";
import { TituloSecao } from "../components/site/Secao";
import predialImg from "../assets/predial.jpg";
import { seguranca } from "../lib/frentes";

const title = "Segurança, incêndio e primeiros socorros — Tríade";
const description =
  "Segurança do trabalho, PGR/PCMSO e laudos, sistemas contra incêndio e pânico, brigada, planos de emergência e cursos de primeiros socorros com certificação em Belém e Ananindeua.";

export const Route = createFileRoute("/seguranca")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: Seguranca,
});

const passosRcp = [
  { n: "01", titulo: "Reconheça", texto: "o que está acontecendo." },
  { n: "02", titulo: "Acione", texto: "o serviço de emergência." },
  { n: "03", titulo: "Inicie", texto: "as compressões torácicas." },
  { n: "04", titulo: "Se possível,", texto: "faça as ventilações de resgate." },
];

const etapas = [
  {
    titulo: "Você vê",
    texto: "Assiste a um trecho do treinamento e avalia a qualidade por conta própria.",
  },
  { titulo: "Você conta o que precisa", texto: "Preenche um formulário rápido com a sua demanda." },
  {
    titulo: "Você recebe o orçamento",
    texto: "Um orçamento sob medida, com o preço apresentado ao final.",
  },
  { titulo: "Você fecha como preferir", texto: "Pelo WhatsApp ou em uma reunião presencial." },
];

function Extra() {
  return (
    <>
      {/* Cursos e certificações */}
      <section className="relative overflow-hidden bg-ink text-ink-foreground">
        <img
          src={predialImg}
          alt="Corredor de edificação com extintor e sinalização de saída de emergência"
          className="absolute inset-y-0 right-0 hidden h-full w-1/2 object-cover opacity-50 md:block"
          loading="lazy"
        />
        <div className="absolute inset-0 hidden bg-linear-to-r from-ink via-ink to-ink/40 md:block" />
        <div className="relative mx-auto max-w-6xl px-6 py-20">
          <TituloSecao sobretitulo="Cursos">
            Treinamentos e certificações internacionais
          </TituloSecao>
          <p data-reveal className="mt-4 max-w-xl text-ink-muted">
            Cursos de primeiros socorros, segurança do trabalho e prevenção de incêndio para a sua
            equipe. Alguns emitem certificação internacional.
          </p>
          <div data-reveal-stagger className="mt-10 grid max-w-xl gap-4 sm:grid-cols-2">
            <Link
              to="/treinamentos"
              className="rounded-md bg-ink-surface p-6 shadow-surface transition-[background-color,box-shadow] hover:bg-ink-raised hover:shadow-raised"
            >
              <span className="font-display text-lg font-bold uppercase">Treinamentos</span>
              <span className="mt-2 block text-sm text-ink-muted">
                Cursos para preparar a equipe
              </span>
              <span className="mt-4 block font-display text-sm font-bold uppercase text-primary">
                Ver cursos →
              </span>
            </Link>
            <Link
              to="/certificacoes"
              className="rounded-md bg-ink-surface p-6 shadow-surface transition-[background-color,box-shadow] hover:bg-ink-raised hover:shadow-raised"
            >
              <span className="font-display text-lg font-bold uppercase">Certificações</span>
              <span className="mt-2 block text-sm text-ink-muted">
                Incluindo certificações internacionais
              </span>
              <span className="mt-4 block font-display text-sm font-bold uppercase text-primary">
                Ver certificações →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Trecho do treinamento de primeiros socorros */}
      <section
        id="trecho"
        className="relative scroll-mt-4 overflow-hidden bg-ink text-ink-foreground"
      >
        <img
          src={treinamentoImg}
          alt="Treinamento de reanimação cardiopulmonar com manequim"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
          loading="lazy"
        />
        <div className="relative mx-auto max-w-6xl border-t border-ink-border px-6 py-20">
          <TituloSecao sobretitulo="Trecho do treinamento">
            Primeiros socorros: os passos da RCP
          </TituloSecao>
          <p data-reveal className="mt-4 max-w-2xl text-ink-muted">
            A RCP (reanimação cardiopulmonar) é simples, pode ser aprendida e aumenta muito as
            chances de sobrevivência em casos de parada cardiorrespiratória.
          </p>
          <ol data-reveal-stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {passosRcp.map((p) => (
              <li
                key={p.n}
                className="rounded-md bg-ink-surface p-7 shadow-surface transition-[background-color,box-shadow,translate] duration-300 hover:-translate-y-1 hover:bg-ink-raised hover:shadow-raised"
              >
                <span className="font-display text-4xl font-black text-primary">{p.n}</span>
                <h3 className="mt-4 font-display text-lg font-bold uppercase">{p.titulo}</h3>
                <p className="mt-1 text-ink-muted">{p.texto}</p>
              </li>
            ))}
          </ol>
          <p data-reveal className="mt-8 text-sm text-ink-muted">
            Este é só um trecho. O treinamento completo é apresentado no orçamento.
          </p>
        </div>
      </section>

      {/* Como funciona */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <TituloSecao sobretitulo="Como funciona">Veja antes, decida depois</TituloSecao>
        <div data-reveal-stagger className="mt-12 grid gap-8 md:grid-cols-4">
          {etapas.map((e, i) => (
            <div key={e.titulo} className="border-t-2 border-primary pt-5">
              <span className="font-display text-sm font-bold text-muted-foreground">
                Passo {i + 1}
              </span>
              <h3 className="mt-2 font-display text-lg font-bold">{e.titulo}</h3>
              <p className="mt-2 text-muted-foreground">{e.texto}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function Seguranca() {
  return <FrentePage frente={seguranca} extra={<Extra />} />;
}
