import { createFileRoute } from "@tanstack/react-router";
import { CatalogoPage } from "../components/site/CatalogoPage";
import { treinamentos } from "../lib/catalogo";

const title = "Treinamentos — Tríade";
const description =
  "Treinamentos de primeiros socorros, segurança do trabalho e prevenção de incêndio para equipes em Belém e Ananindeua.";

export const Route = createFileRoute("/treinamentos")({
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
      sobretitulo="Treinamentos"
      titulo="Cursos para preparar a sua equipe"
      intro="Treinamentos práticos sobre primeiros socorros, segurança do trabalho e prevenção, levados até a sua empresa."
      itens={treinamentos}
      mensagemWhatsapp="Olá! Vi os treinamentos no site da Tríade e quero saber mais."
    />
  ),
});
