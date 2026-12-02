// Treinamentos e certificações oferecidos pela Tríade.
//
// CONTEÚDO PROVISÓRIO: os títulos vêm dos serviços já descritos na página inicial,
// mas descrição, público, carga horária, modalidade e validade ainda precisam ser
// confirmados pelo cliente. Campos com valor null aparecem como "A confirmar".
// Para atualizar, basta editar esta lista; as páginas se ajustam sozinhas.

export type ItemCatalogo = {
  titulo: string;
  resumo: string;
  // Para quem é (ex.: "Equipes de empresas", "Síndicos e administradoras").
  publico: string | null;
  // Ex.: "8 horas".
  cargaHoraria: string | null;
  // Ex.: "Presencial, na empresa do cliente".
  modalidade: string | null;
  // Validade do certificado, se houver. Ex.: "2 anos".
  validade: string | null;
  topicos: string[];
};

export const treinamentos: ItemCatalogo[] = [
  {
    titulo: "Primeiros socorros básico",
    resumo:
      "Como agir nos primeiros minutos de uma emergência, incluindo os passos da RCP (reanimação cardiopulmonar).",
    publico: "Equipes de empresas e pessoas interessadas",
    cargaHoraria: null,
    modalidade: null,
    validade: null,
    topicos: [
      "Reconhecer uma emergência",
      "Acionar o serviço de emergência",
      "Compressões torácicas (RCP)",
      "Ventilações de resgate",
    ],
  },
  {
    titulo: "Segurança do trabalho para equipes",
    resumo:
      "Treinamento para equipes sobre prevenção de acidentes e boas práticas de segurança no trabalho.",
    publico: "Equipes de empresas",
    cargaHoraria: null,
    modalidade: null,
    validade: null,
    topicos: [],
  },
  {
    titulo: "Prevenção e combate a incêndio",
    resumo:
      "Noções de prevenção, uso de extintores e o que fazer em situações de incêndio e pânico.",
    publico: "Equipes de empresas, condomínios e edificações",
    cargaHoraria: null,
    modalidade: null,
    validade: null,
    topicos: [],
  },
];

export const certificacoes: ItemCatalogo[] = [
  {
    titulo: "Certificação em segurança do trabalho e primeiros socorros",
    resumo:
      "Certificação de segurança e primeiros socorros no trabalho, com acompanhamento da empresa.",
    publico: "Empresas e seus colaboradores",
    cargaHoraria: null,
    modalidade: null,
    validade: null,
    topicos: [],
  },
  {
    titulo: "Certificações prediais",
    resumo: "Certificações para o seu imóvel ou edificação.",
    publico: "Proprietários, síndicos e administradoras",
    cargaHoraria: null,
    modalidade: null,
    validade: null,
    topicos: [],
  },
];
