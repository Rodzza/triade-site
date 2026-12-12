// Conteúdo das três frentes da Tríade e das seções institucionais da página inicial.
//
// Fonte: portfólio da Tríade ("PORTIFÓLIO TRÍADE NOVO.pdf", nov/2026). Os textos foram
// encurtados para a web, mas nenhum serviço novo foi criado. Para mudar um texto, edite
// esta lista; as páginas se ajustam sozinhas.

import engenhariaImg from "../assets/area-engenharia.jpg";
import arquiteturaImg from "../assets/area-arquitetura.jpg";
import segurancaImg from "../assets/area-seguranca.jpg";

export type Servico = {
  titulo: string;
  texto: string;
  // Link interno opcional (ex.: para a página de treinamentos).
  link?: { to: "/treinamentos" | "/certificacoes" | "/seguranca"; rotulo: string };
};

export type GrupoServicos = {
  titulo: string;
  servicos: Servico[];
};

export type Frente = {
  to: "/engenharia" | "/arquitetura" | "/seguranca";
  nome: string;
  // Nome curto para o menu.
  menu: string;
  pilar: string;
  chamada: string;
  intro: string;
  imagem: string;
  imagemAlt: string;
  grupos: GrupoServicos[];
  // Produtos Tríade ligados a esta frente (ver `produtos` abaixo).
  produtos: string[];
  mensagemWhatsapp: string;
};

export const engenharia: Frente = {
  to: "/engenharia",
  nome: "Engenharia",
  menu: "Engenharia",
  pilar: "Projetar",
  chamada: "Soluções técnicas com resultados",
  intro:
    "Projetos de engenharia civil, estrutural, PCIP, instalações e soluções técnicas customizadas, em conformidade com as normas técnicas de segurança vigentes.",
  imagem: engenhariaImg,
  imagemAlt: "Capacete, óculos e luvas de proteção sobre plantas de engenharia",
  grupos: [
    {
      titulo: "Projetos",
      servicos: [
        {
          titulo: "Engenharia civil e estrutural",
          texto: "Desenvolvimento de projetos de engenharia civil e estrutural.",
        },
        {
          titulo: "Instalações",
          texto:
            "Projetos de instalações, compatibilizados com a arquitetura e o combate a incêndio.",
        },
        {
          titulo: "PCIP",
          texto:
            "Projeto contra incêndio e pânico desenvolvido junto com os demais projetos do empreendimento.",
          link: { to: "/seguranca", rotulo: "Ver sistemas contra incêndio" },
        },
        {
          titulo: "Soluções técnicas customizadas",
          texto:
            "Projetos, memoriais, especificações e documentação técnica conforme o escopo contratado.",
        },
      ],
    },
    {
      titulo: "Acompanhamento",
      servicos: [
        {
          titulo: "Diagnóstico de engenharia",
          texto:
            "Avaliação inicial das condições de engenharia, com relatório de pendências, prioridades e recomendações.",
        },
        {
          titulo: "Gestão e controle de obras",
          texto:
            "Assessoria continuada com planejamento mensal, inspeções, indicadores, relatórios executivos e acompanhamento de ações.",
        },
      ],
    },
  ],
  produtos: ["Tríade Diagnóstico", "Tríade Gestão", "Tríade Projetos"],
  mensagemWhatsapp: "Olá! Vi a área de engenharia no site da Tríade e quero saber mais.",
};

export const arquitetura: Frente = {
  to: "/arquitetura",
  nome: "Arquitetura",
  menu: "Arquitetura",
  pilar: "Projetar",
  chamada: "Projetos funcionais e seguros",
  intro:
    "Pensamos em espaços inteligentes, seguros e otimizados, esteticamente alinhados à identidade do cliente e rigorosamente em conformidade com as normas técnicas de segurança vigentes.",
  imagem: arquiteturaImg,
  imagemAlt: "Fachada de edifício com plantas de arquitetura ao fundo",
  grupos: [
    {
      titulo: "Projetos de arquitetura",
      servicos: [
        {
          titulo: "Projeto de arquitetura",
          texto:
            "Projetos para empreendimentos comerciais, industriais, corporativos ou residenciais, sob medida para cada operação.",
        },
        {
          titulo: "Identidade do cliente",
          texto:
            "Espaços esteticamente alinhados à identidade de quem vai usá-los, sem abrir mão da função.",
        },
        {
          titulo: "Segurança desde o projeto",
          texto:
            "Conformidade com as normas técnicas de segurança vigentes, incluindo as ITs do Corpo de Bombeiros.",
        },
        {
          titulo: "Projeto compatibilizado",
          texto:
            "Arquitetura, engenharia e combate a incêndio na mesma equipe, sem ruídos de comunicação ou falhas de interface entre projetos.",
        },
        {
          titulo: "Documentação técnica",
          texto: "Projetos, memoriais e especificações conforme o escopo contratado.",
        },
      ],
    },
  ],
  produtos: ["Tríade Projetos", "Tríade Integral"],
  mensagemWhatsapp: "Olá! Vi a área de arquitetura no site da Tríade e quero saber mais.",
};

export const seguranca: Frente = {
  to: "/seguranca",
  nome: "Segurança, incêndio e primeiros socorros",
  menu: "Segurança e incêndio",
  pilar: "Prevenir e proteger",
  chamada: "Prevenção, resposta rápida e equipes preparadas",
  intro:
    "Segurança do trabalho, sistemas contra incêndio e pânico, planos de emergência e cursos de primeiros socorros, alguns com certificação internacional.",
  imagem: segurancaImg,
  imagemAlt: "Profissional de segurança do trabalho com capacete e colete refletivo",
  grupos: [
    {
      titulo: "Segurança do trabalho (SST)",
      servicos: [
        {
          titulo: "Gestão de SST",
          texto:
            "Gestão de saúde e segurança do trabalho com inspeções, indicadores e acompanhamento das medidas preventivas.",
        },
        {
          titulo: "PGR, PCMSO e laudos",
          texto:
            "Gerenciamento de riscos ocupacionais, programas de prevenção e elaboração de laudos.",
        },
        {
          titulo: "Análise de riscos e conformidade legal",
          texto: "Adequação às normas regulamentadoras (NR) e às legislações federais e estaduais.",
        },
      ],
    },
    {
      titulo: "Prevenção e combate a incêndio",
      servicos: [
        {
          titulo: "Sistemas contra incêndio e pânico",
          texto: "Projeto, instalação e manutenção de sistemas contra incêndio e pânico.",
        },
        {
          titulo: "Homologação no Corpo de Bombeiros",
          texto:
            "Homologações junto aos órgãos competentes, conforme as ITs do Corpo de Bombeiros.",
        },
        {
          titulo: "Brigada e planos de emergência",
          texto:
            "Elaboração de brigada eventual e de planos de emergência para o seu empreendimento.",
        },
        {
          titulo: "Exercícios simulados",
          texto:
            "Preparação para situações críticas com planos, treinamentos, simulados, avaliação e recomendações.",
        },
      ],
    },
    {
      titulo: "Primeiros socorros e capacitação",
      servicos: [
        {
          titulo: "Cursos e treinamentos regulamentares",
          texto: "Primeiros socorros, segurança do trabalho e prevenção de incêndio para equipes.",
          link: { to: "/treinamentos", rotulo: "Ver treinamentos" },
        },
        {
          titulo: "Cursos com certificação internacional",
          texto: "Alguns cursos da Tríade emitem certificação internacional.",
          link: { to: "/certificacoes", rotulo: "Ver certificações" },
        },
        {
          titulo: "Capacitação prática de equipes",
          texto:
            "Treino prático para que a equipe saiba agir rápido e com segurança em uma emergência.",
        },
      ],
    },
  ],
  produtos: ["Tríade Diagnóstico", "Tríade Gestão", "Tríade Emergência"],
  mensagemWhatsapp:
    "Olá! Vi a área de segurança, incêndio e primeiros socorros no site da Tríade e quero saber mais.",
};

export const frentes = [engenharia, arquitetura, seguranca];

export const institucional = {
  slogan: "Mais que projetos, segurança em todas as etapas.",
  quemSomos:
    "A Tríade nasceu com o compromisso de oferecer uma visão holística e multidisciplinar para o mercado. Mais do que executar serviços isolados, unimos técnica, rigor normativo e inovação para entregar projetos seguros, funcionais e eficientes de ponta a ponta.",
  visao:
    "Ser referência nacional em soluções integradas de engenharia, arquitetura, segurança e proteção contra incêndio, reconhecida pela excelência técnica, confiabilidade e capacidade de transformar complexidade em segurança operacional.",
  proposito:
    "Garantir a continuidade dos negócios e a preservação de vidas por meio de soluções inteligentes e integradas, que conectam o planejamento à execução e a prevenção à resposta imediata.",
};

export const diferenciais = [
  {
    titulo: "Integração técnica",
    texto:
      "Arquitetura, engenharia, SST e combate a incêndio em uma única estrutura. Você não precisa de vários fornecedores.",
  },
  {
    titulo: "Visão estratégica e preventiva",
    texto:
      "Vamos além da conformidade burocrática: unimos a segurança das pessoas à eficiência operacional e à preservação do patrimônio.",
  },
  {
    titulo: "Experiência e rigor normativo",
    texto:
      "Equipe qualificada, com domínio das legislações federais e estaduais e das normas ABNT, NR e ITs do Corpo de Bombeiros.",
  },
  {
    titulo: "Soluções sob medida",
    texto:
      "Cada operação é única. Estratégias para empreendimentos comerciais, industriais, corporativos ou residenciais, otimizando investimentos e prazos.",
  },
];

export const metodologia = [
  {
    titulo: "Diagnosticar",
    texto: "Compreender o empreendimento, suas instalações, atividades, necessidades e riscos.",
  },
  {
    titulo: "Planejar",
    texto: "Definir soluções técnicas, prioridades, recursos e responsabilidades.",
  },
  {
    titulo: "Desenvolver",
    texto: "Elaborar projetos, documentos, procedimentos e planos de ação.",
  },
  {
    titulo: "Implementar",
    texto: "Executar ou coordenar as soluções por profissionais e empresas habilitados.",
  },
  {
    titulo: "Monitorar",
    texto: "Realizar inspeções, acompanhamento, treinamentos e avaliações de desempenho.",
  },
  {
    titulo: "Aperfeiçoar",
    texto: "Promover melhorias contínuas e atualizar as soluções conforme as necessidades.",
  },
];

export const produtos = [
  {
    nome: "Tríade Diagnóstico",
    texto:
      "Avaliação inicial das condições de engenharia, segurança ocupacional e proteção contra incêndio.",
    entrega: "Relatório de diagnóstico, pendências, prioridades e recomendações.",
  },
  {
    nome: "Tríade Gestão",
    texto: "Assessoria continuada para gestão e controle de obras e gestão de SST.",
    entrega: "Planejamento mensal, inspeções, indicadores, relatórios executivos e acompanhamento.",
  },
  {
    nome: "Tríade Projetos",
    texto: "Soluções técnicas em arquitetura, engenharia e proteção contra incêndio.",
    entrega: "Projetos, memoriais, especificações e documentação técnica.",
  },
  {
    nome: "Tríade Emergência",
    texto: "Preparação de organizações para responder a situações críticas.",
    entrega: "Planos, treinamentos, exercícios simulados, avaliação e recomendações.",
  },
  {
    nome: "Tríade Integral",
    texto: "As quatro unidades juntas em um programa de soluções técnicas para a organização.",
    entrega:
      "Diagnóstico multidisciplinar, planejamento integrado, projetos, gestão de riscos, capacitação e acompanhamento.",
  },
];
