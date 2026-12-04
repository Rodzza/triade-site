import { createFileRoute } from "@tanstack/react-router";
import { CatalogoPage } from "../components/site/CatalogoPage";
import { certificacoes } from "../lib/catalogo";

const title = "Certificações — Tríade";
const description =
  "Certificações de segurança do trabalho, primeiros socorros e certificações prediais em Belém e Ananindeua.";

export const Route = createFileRoute("/certificacoes")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: () => (
    <CatalogoPage
      sobretitulo="Certificações"
      titulo="Certificações para a sua empresa e o seu imóvel"
      intro="Certificações em segurança do trabalho e primeiros socorros, e certificações prediais para edificações."
      itens={certificacoes}
      mensagemWhatsapp="Olá! Vi as certificações no site da Tríade e quero saber mais."
      layout="horizontal"
    />
  ),
});
