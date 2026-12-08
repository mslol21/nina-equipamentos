export const COMPANY = {
  name: "Comércio Nina Equipamentos & Utilidades",
  shortName: "Nina Equipamentos",
  ecosystem: "Konnexy",
  address: {
    street: "Estrada do Lageado Velho, 310",
    neighborhood: "Guaianases",
    city: "São Paulo",
    state: "SP",
    country: "BR",
    full: "Estrada do Lageado Velho, 310 — Guaianases, São Paulo — SP",
    googleMapsQuery: "Estrada do Lageado Velho, 310 - Guaianases, São Paulo - SP",
    googleMapsDirectionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Estrada+do+Lageado+Velho%2C+310+-+Guaianases%2C+S%C3%A3o+Paulo+-+SP",
    googleMapsEmbedUrl:
      "https://maps.google.com/maps?q=Estrada%20do%20Lageado%20Velho%2C%20310%20-%20Guaianases%2C%20S%C3%A3o%20Paulo%20-%20SP&t=&z=16&ie=UTF8&iwloc=&output=embed",
  },
  contact: {
    whatsappDisplay: "(11) 93449-9175",
    whatsappE164: "5511934499175",
    whatsappUrl: "https://wa.me/5511934499175",
    whatsappCatalogUrl: "https://wa.me/c/5511934499175",
    phoneDisplay: "(11) 4213-0595",
    phoneHref: "tel:+551142130595",
  },
  serviceArea: "São Paulo e Grande São Paulo",
  seo: {
    defaultTitle: "Nina Equipamentos | Equipamentos Comerciais e Inox Sob Medida em SP",
    defaultDescription:
      "Equipamentos comerciais, vitrines refrigeradas, coifas, mesas e pias em inox sob medida em Guaianases, São Paulo. Consulte nosso catálogo e solicite orçamento.",
  },
} as const;

export interface StaticCategoryDefinition {
  slug: "refrigeracao" | "coccao-e-padaria" | "mercado-e-exposicao" | "utilidades";
  name: string;
  shortName: string;
  description: string;
  image: string;
  seoTitle: string;
  seoDescription: string;
  subcategories: string[];
  applications: string[];
  sortOrder: number;
}

export const INITIAL_CATEGORIES: StaticCategoryDefinition[] = [
  {
    slug: "refrigeracao",
    name: "Refrigeração Comercial",
    shortName: "Refrigeração",
    description:
      "Equipamentos para conservação e exposição refrigerada de bebidas, alimentos, confeitaria e produtos perecíveis.",
    image: "/images/equipamentos/cat-refrigeracao.jpg",
    seoTitle: "Refrigeração Comercial em São Paulo | Nina Equipamentos",
    seoDescription:
      "Cervejeiras, expositores verticais, freezers horizontais e verticais e vitrines refrigeradas em Guaianases, São Paulo. Consulte valores e disponibilidade pelo WhatsApp.",
    subcategories: [
      "Cervejeiras",
      "Expositores verticais",
      "Freezers horizontais",
      "Freezers verticais",
      "Vitrines refrigeradas",
    ],
    applications: [
      "Padarias e confeitarias",
      "Mercados e mercearias",
      "Bares e conveniências",
      "Restaurantes e lanchonetes",
    ],
    sortOrder: 1,
  },
  {
    slug: "coccao-e-padaria",
    name: "Cocção e Padaria",
    shortName: "Cocção e Padaria",
    description:
      "Linha profissional para preparo, assamento, masseira e produção contínua em cozinhas comerciais e panificadoras.",
    image: "/images/equipamentos/cat-coccao-padaria.jpg",
    seoTitle: "Equipamentos para Cocção e Padaria em SP | Nina Equipamentos",
    seoDescription:
      "Fogões industriais, chapas, fornos, amassadeiras, cilindros e modeladoras para padarias e cozinhas profissionais na Zona Leste e Grande São Paulo.",
    subcategories: [
      "Fogões industriais",
      "Chapas",
      "Fornos",
      "Amassadeiras",
      "Cilindros",
      "Modeladoras",
    ],
    applications: [
      "Padarias e confeitarias",
      "Hamburguerias e lanchonetes",
      "Pizzarias",
      "Restaurantes e cozinhas industriais",
    ],
    sortOrder: 2,
  },
  {
    slug: "mercado-e-exposicao",
    name: "Mercado e Exposição",
    shortName: "Mercado e Exposição",
    description:
      "Estruturas comerciais para organização de corredores, atendimento no caixa e apresentação de mercadorias.",
    image: "/images/equipamentos/cat-mercado-exposicao.jpg",
    seoTitle: "Equipamentos para Mercado e Exposição em SP | Nina Equipamentos",
    seoDescription:
      "Gôndolas, prateleiras, check-outs e expositores para mercados, mercearias e lojas comerciais em Guaianases, São Paulo e Grande SP.",
    subcategories: ["Gôndolas", "Prateleiras", "Check-outs", "Expositores"],
    applications: [
      "Mercados e mercearias",
      "Bares e conveniências",
      "Padarias e confeitarias",
    ],
    sortOrder: 3,
  },
  {
    slug: "utilidades",
    name: "Utilidades Profissionais",
    shortName: "Utilidades",
    description:
      "Panelas profissionais, utensílios e acessórios comerciais selecionados para a rotina de cozinhas e pontos de venda.",
    image: "/images/equipamentos/cat-utilidades.jpg",
    seoTitle: "Utilidades Profissionais para Cozinha Comercial | Nina Equipamentos",
    seoDescription:
      "Panelas profissionais, utensílios e acessórios comerciais em Guaianases, São Paulo. Atendimento personalizado para restaurantes, padarias e lanchonetes.",
    subcategories: [
      "Panelas profissionais",
      "Utensílios",
      "Acessórios comerciais",
    ],
    applications: [
      "Restaurantes e cozinhas industriais",
      "Padarias e confeitarias",
      "Hamburguerias e lanchonetes",
      "Pizzarias",
    ],
    sortOrder: 4,
  },
];

export interface CustomSolutionDefinition {
  slug:
    | "vitrines-refrigeradas"
    | "vitrines-secas-e-estufas"
    | "coifas-industriais"
    | "mesas-bancadas-e-pias-inox";
  title: string;
  shortTitle: string;
  quoteType: string;
  summary: string;
  description: string;
  image: string;
  seoTitle: string;
  seoDescription: string;
  highlights: string[];
  recommendedFor: string[];
  infoToSend: string[];
}

export const CUSTOM_SOLUTIONS: CustomSolutionDefinition[] = [
  {
    slug: "vitrines-refrigeradas",
    title: "Vitrines Refrigeradas Sob Medida",
    shortTitle: "Vitrines refrigeradas",
    quoteType: "Vitrine Refrigerada",
    summary:
      "Exposição refrigerada projetada nas medidas exatas do seu balcão para valorizar bolos, doces, frios e bebidas.",
    description:
      "Desenvolvemos vitrines refrigeradas sob encomenda adaptadas ao layout do seu estabelecimento, priorizando aproveitamento de espaço, visualização dos produtos e acabamento profissional.",
    image: "/images/equipamentos/sob-medida-vitrines-refrigeradas.jpg",
    seoTitle: "Vitrines Refrigeradas Sob Medida em São Paulo | Nina Equipamentos",
    seoDescription:
      "Fabricação de vitrines refrigeradas sob medida para padarias, confeitarias, mercados e lanchonetes em São Paulo e Grande SP. Envie suas medidas e solicite orçamento.",
    highlights: [
      "Dimensões ajustadas à planta e ao fluxo do balcão de atendimento",
      "Acabamento comercial alinhado à rotina de exposição de alimentos",
      "Projeto desenvolvido sob encomenda conforme a necessidade da operação",
      "Atendimento consultivo para definição de medidas e formato",
    ],
    recommendedFor: [
      "Padarias e confeitarias",
      "Mercados e mercearias",
      "Hamburguerias e lanchonetes",
      "Bares e conveniências",
    ],
    infoToSend: [
      "Largura, profundidade e altura disponíveis no ponto de instalação",
      "Tipo de produtos que serão expostos na vitrine",
      "Se o atendimento será pela frente, por trás ou autosserviço",
      "Bairro ou cidade para combinar retirada na loja ou entrega",
    ],
  },
  {
    slug: "vitrines-secas-e-estufas",
    title: "Vitrines Secas e Estufas Sob Medida",
    shortTitle: "Vitrines secas e estufas",
    quoteType: "Vitrine Seca ou Estufa",
    summary:
      "Soluções sob medida para exposição de pães, salgados e produtos secos com organização e acesso prático no balcão.",
    description:
      "Fabricamos vitrines secas e estufas sob encomenda para pontos de venda que precisam integrar exposição organizada ao espaço disponível no atendimento.",
    image: "/images/equipamentos/sob-medida-vitrines-secas.jpg",
    seoTitle: "Vitrines Secas e Estufas Sob Medida em SP | Nina Equipamentos",
    seoDescription:
      "Vitrines secas e estufas comerciais fabricadas sob medida em Guaianases, São Paulo. Ideal para padarias, lanchonetes e cafés. Solicite orçamento no WhatsApp.",
    highlights: [
      "Aproveitamento linear do balcão sem desperdício de área útil",
      "Configuração adaptada ao volume de exposição do seu estabelecimento",
      "Acabamento voltado para limpeza prática e apresentação comercial",
      "Alinhamento visual com vitrines refrigeradas e mobiliário da loja",
    ],
    recommendedFor: [
      "Padarias e confeitarias",
      "Hamburguerias e lanchonetes",
      "Bares e conveniências",
      "Mercados e mercearias",
    ],
    infoToSend: [
      "Comprimento, altura e profundidade desejados",
      "Indicação se o projeto é vitrine seca ou estufa aquecida",
      "Quantidade aproximada de prateleiras ou níveis necessários",
      "Foto ou rascunho simples do balcão atual, se disponível",
    ],
  },
  {
    slug: "coifas-industriais",
    title: "Coifas Industriais Sob Medida",
    shortTitle: "Coifas industriais",
    quoteType: "Coifa Industrial",
    summary:
      "Coifas em aço inox fabricadas sob medida para áreas de cocção, fogões, chapas, fritadeiras e fornos.",
    description:
      "Projetamos e fabricamos coifas industriais sob encomenda de acordo com a disposição da sua linha de cocção, contribuindo para a organização técnica da cozinha profissional.",
    image: "/images/equipamentos/sob-medida-coifas.jpg",
    seoTitle: "Coifas Industriais Sob Medida em Aço Inox SP | Nina Equipamentos",
    seoDescription:
      "Fabricação de coifas industriais sob medida em São Paulo e Grande SP para restaurantes, hamburguerias, pizzarias e cozinhas comerciais. Solicite orçamento.",
    highlights: [
      "Dimensionamento alinhado aos equipamentos de cocção abaixo da coifa",
      "Fabricação em aço inox adequada ao uso contínuo em cozinhas comerciais",
      "Adaptação para instalação de parede ou ilha conforme o layout",
      "Orientação comercial direta pelo WhatsApp para envio das medidas",
    ],
    recommendedFor: [
      "Restaurantes e cozinhas industriais",
      "Hamburguerias e lanchonetes",
      "Pizzarias",
      "Padarias e confeitarias",
    ],
    infoToSend: [
      "Medidas da área de cocção (largura e profundidade dos equipamentos)",
      "Tipo de instalação: parede ou centro (ilha)",
      "Equipamentos posicionados abaixo (fogão, chapa, fritadeira, forno)",
      "Bairro ou cidade para retirada ou entrega a combinar",
    ],
  },
  {
    slug: "mesas-bancadas-e-pias-inox",
    title: "Mesas, Bancadas e Pias em Aço Inox Sob Medida",
    shortTitle: "Mesas, bancadas e pias em inox",
    quoteType: "Mesa, Bancada ou Pia em Aço Inox",
    summary:
      "Mobiliário em aço inox fabricado sob encomenda para manipulação, apoio, higienização e linha de produção.",
    description:
      "Fabricamos mesas de apoio, bancadas com prateleira inferior, frontão e pias em aço inox nas dimensões exatas da sua cozinha ou área de preparo.",
    image: "/images/equipamentos/sob-medida-mesas-pias-inox.jpg",
    seoTitle: "Mesas, Bancadas e Pias em Aço Inox Sob Medida em SP | Nina Equipamentos",
    seoDescription:
      "Fabricação sob medida de mesas, bancadas e pias em aço inox em Guaianases, São Paulo. Soluções sob encomenda para cozinhas profissionais e padarias.",
    highlights: [
      "Medidas personalizadas para encaixe exato em áreas de preparo e lavagem",
      "Opções sob consulta com prateleira inferior, gradeado, espelho ou cuba",
      "Superfície voltada à higiene e praticidade na rotina profissional",
      "Estrutura robusta para operações de alimentação de pequeno a grande porte",
    ],
    recommendedFor: [
      "Restaurantes e cozinhas industriais",
      "Padarias e confeitarias",
      "Pizzarias",
      "Hamburguerias e lanchonetes",
    ],
    infoToSend: [
      "Comprimento, largura e altura desejados para a peça",
      "Se precisa de cuba (e posição da cuba), frontão traseiro ou prateleira",
      "Uso principal (manipulação, apoio de equipamentos ou higienização)",
      "Foto ou croqui simples do espaço, caso já tenha definido o layout",
    ],
  },
];

export interface SegmentDefinition {
  slug:
    | "padarias-e-confeitarias"
    | "hamburguerias-e-lanchonetes"
    | "mercados-e-mercearias"
    | "restaurantes-e-cozinhas-industriais"
    | "pizzarias"
    | "bares-e-conveniencias";
  name: string;
  shortDescription: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  recommendedCategories: StaticCategoryDefinition["slug"][];
  recommendedCustomSolutions: CustomSolutionDefinition["slug"][];
  typicalEquipment: string[];
}

export const SEGMENTS: SegmentDefinition[] = [
  {
    slug: "padarias-e-confeitarias",
    name: "Padarias e Confeitarias",
    shortDescription:
      "Vitrines refrigeradas e secas sob medida, fornos, amassadeiras, cilindros, modeladoras e bancadas em inox.",
    description:
      "Reunimos equipamentos comerciais para produção de panificação e soluções sob medida para exposição de confeitaria, pães e salgados no ponto de venda.",
    seoTitle: "Equipamentos para Padarias e Confeitarias em SP | Nina Equipamentos",
    seoDescription:
      "Equipamentos para padaria na Zona Leste e Grande São Paulo: vitrines refrigeradas sob medida, fornos, amassadeiras, cilindros e bancadas em aço inox.",
    recommendedCategories: ["coccao-e-padaria", "refrigeracao", "utilidades"],
    recommendedCustomSolutions: [
      "vitrines-refrigeradas",
      "vitrines-secas-e-estufas",
      "mesas-bancadas-e-pias-inox",
    ],
    typicalEquipment: [
      "Vitrines refrigeradas sob medida para bolos e tortas",
      "Vitrines secas e estufas sob medida",
      "Fornos, amassadeiras, cilindros e modeladoras",
      "Mesas e bancadas em aço inox para manipulação",
      "Freezers e expositores verticais",
    ],
  },
  {
    slug: "hamburguerias-e-lanchonetes",
    name: "Hamburguerias e Lanchonetes",
    shortDescription:
      "Chapas, coifas industriais, bancadas em inox, cervejeiras, expositores de bebidas e estufas sob medida.",
    description:
      "Equipamentos voltados à agilidade no preparo, organização da chapa e conservação de bebidas e insumos para lanchonetes e hamburguerias.",
    seoTitle: "Equipamentos para Hamburguerias e Lanchonetes em SP | Nina Equipamentos",
    seoDescription:
      "Chapas, coifas industriais sob medida, mesas em inox, expositores e freezers para hamburguerias e lanchonetes em São Paulo e Grande SP.",
    recommendedCategories: ["coccao-e-padaria", "refrigeracao", "utilidades"],
    recommendedCustomSolutions: [
      "coifas-industriais",
      "mesas-bancadas-e-pias-inox",
      "vitrines-secas-e-estufas",
    ],
    typicalEquipment: [
      "Chapas e fogões industriais",
      "Coifas industriais sob medida",
      "Bancadas e pias em aço inox",
      "Expositores verticais e freezers",
      "Estufas e vitrines para atendimento",
    ],
  },
  {
    slug: "mercados-e-mercearias",
    name: "Mercados e Mercearias",
    shortDescription:
      "Gôndolas, prateleiras, check-outs, expositores refrigerados, freezers e vitrines para atendimento.",
    description:
      "Soluções para estruturação de corredores, frente de caixa e conservação refrigerada em mercados de bairro, mercearias e empórios.",
    seoTitle: "Equipamentos para Mercados e Mercearias em SP | Nina Equipamentos",
    seoDescription:
      "Gôndolas, check-outs, prateleiras, freezers e expositores refrigerados para mercados e mercearias em Guaianases, São Paulo e Grande SP.",
    recommendedCategories: ["mercado-e-exposicao", "refrigeracao"],
    recommendedCustomSolutions: [
      "vitrines-refrigeradas",
      "mesas-bancadas-e-pias-inox",
    ],
    typicalEquipment: [
      "Gôndolas e prateleiras comerciais",
      "Check-outs para frente de caixa",
      "Expositores verticais refrigerados",
      "Freezers horizontais e verticais",
      "Vitrines refrigeradas para frios e atendimento",
    ],
  },
  {
    slug: "restaurantes-e-cozinhas-industriais",
    name: "Restaurantes e Cozinhas Industriais",
    shortDescription:
      "Fogões industriais, coifas sob medida, mesas, bancadas e pias em inox, refrigeração e utilidades profissionais.",
    description:
      "Infraestrutura completa para montagem ou ampliação de cozinhas profissionais, com foco em fluxo de preparo, higiene e aproveitamento de espaço.",
    seoTitle: "Equipamentos para Restaurantes e Cozinhas Industriais em SP | Nina Equipamentos",
    seoDescription:
      "Fogões industriais, coifas sob medida, mesas e pias em aço inox, freezers e panelas profissionais para restaurantes em São Paulo.",
    recommendedCategories: ["coccao-e-padaria", "refrigeracao", "utilidades"],
    recommendedCustomSolutions: [
      "coifas-industriais",
      "mesas-bancadas-e-pias-inox",
    ],
    typicalEquipment: [
      "Fogões industriais e fornos",
      "Coifas industriais sob medida",
      "Mesas, bancadas e pias em aço inox sob encomenda",
      "Freezers horizontais e verticais",
      "Panelas profissionais e utensílios",
    ],
  },
  {
    slug: "pizzarias",
    name: "Pizzarias",
    shortDescription:
      "Fornos, amassadeiras, bancadas em aço inox sob medida, coifas e refrigeração para insumos e bebidas.",
    description:
      "Equipamentos para preparo de massas, montagem, assamento e organização da linha de trabalho em pizzarias de salão ou delivery.",
    seoTitle: "Equipamentos para Pizzarias em São Paulo | Nina Equipamentos",
    seoDescription:
      "Amassadeiras, fornos, bancadas em aço inox sob medida, coifas e expositores de bebidas para pizzarias em São Paulo e Grande SP.",
    recommendedCategories: ["coccao-e-padaria", "refrigeracao", "utilidades"],
    recommendedCustomSolutions: [
      "mesas-bancadas-e-pias-inox",
      "coifas-industriais",
    ],
    typicalEquipment: [
      "Amassadeiras e equipamentos de preparo",
      "Fornos comerciais",
      "Mesas e bancadas em aço inox sob medida",
      "Coifas industriais",
      "Expositores verticais e freezers",
    ],
  },
  {
    slug: "bares-e-conveniencias",
    name: "Bares e Conveniências",
    shortDescription:
      "Cervejeiras, expositores verticais, freezers, prateleiras, estufas e mobiliário de apoio em inox.",
    description:
      "Equipamentos para conservação de bebidas, exposição rápida de produtos e apoio operacional para bares, adegas e lojas de conveniência.",
    seoTitle: "Equipamentos para Bares e Conveniências em SP | Nina Equipamentos",
    seoDescription:
      "Cervejeiras, expositores verticais, freezers, estufas e expositores para bares e conveniências em Guaianases, São Paulo e Grande SP.",
    recommendedCategories: ["refrigeracao", "mercado-e-exposicao", "utilidades"],
    recommendedCustomSolutions: [
      "vitrines-secas-e-estufas",
      "mesas-bancadas-e-pias-inox",
    ],
    typicalEquipment: [
      "Cervejeiras e expositores verticais",
      "Freezers horizontais e verticais",
      "Gôndolas, prateleiras e expositores",
      "Vitrines secas e estufas de balcão",
      "Pias e bancadas de apoio em aço inox",
    ],
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const HOME_FAQS: FaqItem[] = [
  {
    question: "A Comércio Nina fabrica equipamentos sob medida?",
    answer:
      "Sim. Desenvolvemos projetos sob encomenda como vitrines refrigeradas, vitrines secas e estufas, coifas industriais, mesas, bancadas e pias em aço inox, adaptados às medidas e necessidades do seu estabelecimento.",
  },
  {
    question: "Como solicitar um orçamento para equipamento ou projeto em inox?",
    answer:
      "Você pode clicar em qualquer botão de WhatsApp do site ou montar uma lista de orçamento com os itens desejados. Para projetos sob medida, envie as medidas aproximadas do espaço (largura, profundidade e altura) e o tipo de equipamento que precisa pelo WhatsApp (11) 93449-9175.",
  },
  {
    question: "A Comércio Nina possui loja física? Onde fica localizada?",
    answer:
      "Sim. Nossa loja física fica na Estrada do Lageado Velho, 310 — Guaianases, São Paulo — SP. Também atendemos pelo WhatsApp (11) 93449-9175 e telefone fixo (11) 4213-0595.",
  },
  {
    question: "Qual é a região de atendimento?",
    answer:
      "Atendemos clientes em São Paulo e Grande São Paulo, com foco em soluções comerciais para padarias, mercados, restaurantes, hamburguerias, pizzarias, bares e conveniências.",
  },
  {
    question: "Como consultar valores e disponibilidade de um equipamento?",
    answer:
      "Os valores e a disponibilidade são confirmados diretamente no atendimento pelo WhatsApp, garantindo informações atualizadas para o modelo ou configuração que o seu negócio precisa.",
  },
  {
    question: "Quais são as opções de pagamento e parcelamento?",
    answer:
      "Consulte diretamente nossa equipe comercial no WhatsApp para verificar as opções de pagamento e parcelamento vigentes para o seu orçamento.",
  },
  {
    question: "Como funciona a retirada na loja ou entrega?",
    answer:
      "Trabalhamos com retirada na loja física em Guaianases ou entrega a combinar conforme o tipo de equipamento, dimensões e endereço na região de São Paulo e Grande São Paulo.",
  },
];
