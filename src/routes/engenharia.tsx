import { createFileRoute } from "@tanstack/react-router";
import { FrentePage } from "../components/site/FrentePage";
import { engenharia } from "../lib/frentes";

const title = "Engenharia — Tríade";
const description =
  "Projetos de engenharia civil, estrutural, PCIP e instalações, diagnóstico e gestão de obras em Belém e Ananindeua.";

export const Route = createFileRoute("/engenharia")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: () => <FrentePage frente={engenharia} />,
});
