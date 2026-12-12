import { createFileRoute } from "@tanstack/react-router";
import { FrentePage } from "../components/site/FrentePage";
import { arquitetura } from "../lib/frentes";

const title = "Arquitetura — Tríade";
const description =
  "Projetos de arquitetura funcionais e seguros, alinhados à identidade do cliente e às normas técnicas, em Belém e Ananindeua.";

export const Route = createFileRoute("/arquitetura")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: () => <FrentePage frente={arquitetura} />,
});
