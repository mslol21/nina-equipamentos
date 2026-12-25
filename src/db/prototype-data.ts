import type { PublicProduct } from "./queries";

const UPDATED_AT = new Date("2026-12-08T00:00:00Z");

export const PROTOTYPE_PRODUCTS: PublicProduct[] = [
  {
    id: "11111111-1111-4111-8111-111111111101",
    isIllustrative: true,
    name: "Expositor Vertical Refrigerado 3 Portas",
    slug: "expositor-vertical-refrigerado-3-portas",
    subcategory: "Expositores verticais",
    shortDescription:
      "Expositor vertical refrigerado com 3 portas de vidro para bebidas e produtos refrigerados em mercados, bares e conveniências.",
    description:
      "Equipamento comercial para refrigeração e exposição vertical de bebidas com portas de vidro e prateleiras internas ajustáveis. Consulte valores, dimensões e disponibilidade atualizada pelo WhatsApp.",
    availability: "consult",
    isFeatured: true,
    seoTitle: "Expositor Vertical Refrigerado 3 Portas | Nina Equipamentos",
    seoDescription:
      "Expositor vertical refrigerado 3 portas para mercados, bares e conveniências em São Paulo e Grande SP. Consulte valores pelo WhatsApp.",
    category: {
      id: "static-refrigeracao",
      name: "Refrigeração Comercial",
      slug: "refrigeracao",
    },
    images: [
      {
        id: "img-proto-1",
        url: "/images/equipamentos/cat-refrigeracao.jpg",
        alt: "Expositor vertical refrigerado 3 portas de vidro",
        sortOrder: 0,
      },
    ],
    specifications: [
      { id: "spec-1-1", label: "Portas", value: "3 portas de vidro" },
      { id: "spec-1-2", label: "Aplicação", value: "Bebidas e exposição refrigerada" },
    ],
    segments: [
      { id: "seg-mercados", name: "Mercados e Mercearias", slug: "mercados-e-mercearias" },
      { id: "seg-bares", name: "Bares e Conveniências", slug: "bares-e-conveniencias" },
      { id: "seg-padarias", name: "Padarias e Confeitarias", slug: "padarias-e-confeitarias" },
    ],
    updatedAt: UPDATED_AT,
  },
  {
    id: "11111111-1111-4111-8111-111111111102",
    isIllustrative: true,
    name: "Vitrine Refrigerada Dupla em Aço Inox",
    slug: "vitrine-refrigerada-dupla-aco-inox",
    subcategory: "Vitrines refrigeradas",
    shortDescription:
      "Vitrine expositora com estrutura em aço inox e prateleiras de vidro, disponível para projetos sob medida.",
    description:
      "Vitrine comercial com acabamento em aço inox e ampla área envidraçada para exposição de bolos, doces, frios e salgados. Também fabricamos nas medidas exatas do seu balcão.",
    availability: "on_order",
    isFeatured: true,
    seoTitle: "Vitrine Refrigerada Dupla em Aço Inox | Nina Equipamentos",
    seoDescription:
      "Vitrine refrigerada em aço inox sob encomenda para padarias, confeitarias e lanchonetes em Guaianases, São Paulo.",
    category: {
      id: "static-refrigeracao",
      name: "Refrigeração Comercial",
      slug: "refrigeracao",
    },
    images: [
      {
        id: "img-proto-2a",
        url: "/images/equipamentos/sob-medida-vitrines-refrigeradas.jpg",
        alt: "Vitrine refrigerada dupla em aço inox com prateleiras de vidro",
        sortOrder: 0,
      },
      {
        id: "img-proto-2b",
        url: "/images/equipamentos/equip-vitrine-lateral.jpg",
        alt: "Vista lateral da vitrine em aço inox",
        sortOrder: 1,
      },
    ],
    specifications: [
      { id: "spec-2-1", label: "Acabamento", value: "Aço inox e vidro reto" },
      { id: "spec-2-2", label: "Modalidade", value: "Sob encomenda / sob medida" },
    ],
    segments: [
      { id: "seg-padarias", name: "Padarias e Confeitarias", slug: "padarias-e-confeitarias" },
      { id: "seg-mercados", name: "Mercados e Mercearias", slug: "mercados-e-mercearias" },
      { id: "seg-hamb", name: "Hamburguerias e Lanchonetes", slug: "hamburguerias-e-lanchonetes" },
    ],
    updatedAt: UPDATED_AT,
  },
  {
    id: "11111111-1111-4111-8111-111111111103",
    isIllustrative: true,
    name: "Fogão Industrial 6 Bocas em Aço Inox",
    slug: "fogao-industrial-6-bocas-aco-inox",
    subcategory: "Fogões industriais",
    shortDescription:
      "Fogão industrial de 6 queimadores com estrutura metálica reforçada para cozinhas profissionais e restaurantes.",
    description:
      "Fogão industrial projetado para rotina contínua de preparo em restaurantes, cozinhas industriais, lanchonetes e padarias. Consulte opções de queimadores e disponibilidade pelo WhatsApp.",
    availability: "consult",
    isFeatured: true,
    seoTitle: "Fogão Industrial 6 Bocas em Aço Inox | Nina Equipamentos",
    seoDescription:
      "Fogão industrial 6 bocas para restaurantes e cozinhas comerciais em São Paulo e Grande SP. Solicite orçamento no WhatsApp.",
    category: {
      id: "static-coccao-e-padaria",
      name: "Cocção e Padaria",
      slug: "coccao-e-padaria",
    },
    images: [
      {
        id: "img-proto-3",
        url: "/images/equipamentos/cat-coccao-padaria.jpg",
        alt: "Fogão industrial 6 bocas em aço inox",
        sortOrder: 0,
      },
    ],
    specifications: [
      { id: "spec-3-1", label: "Queimadores", value: "6 bocas" },
      { id: "spec-3-2", label: "Estrutura", value: "Aço inox com base de apoio" },
    ],
    segments: [
      {
        id: "seg-rest",
        name: "Restaurantes e Cozinhas Industriais",
        slug: "restaurantes-e-cozinhas-industriais",
      },
      { id: "seg-hamb", name: "Hamburguerias e Lanchonetes", slug: "hamburguerias-e-lanchonetes" },
      { id: "seg-padarias", name: "Padarias e Confeitarias", slug: "padarias-e-confeitarias" },
    ],
    updatedAt: UPDATED_AT,
  },
  {
    id: "11111111-1111-4111-8111-111111111104",
    isIllustrative: true,
    name: "Amassadeira Profissional para Padaria e Pizzaria",
    slug: "amassadeira-profissional-padaria-pizzaria",
    subcategory: "Amassadeiras",
    shortDescription:
      "Amassadeira comercial com cuba em aço inox e grade de proteção para preparo de massas de pães, pizzas e salgados.",
    description:
      "Equipamento indicado para padronizar e agilizar o preparo de massas em padarias, pizzarias e cozinhas comerciais. Consulte capacidades e disponibilidade diretamente pelo WhatsApp.",
    availability: "consult",
    isFeatured: true,
    seoTitle: "Amassadeira Profissional para Padaria e Pizzaria | Nina Equipamentos",
    seoDescription:
      "Amassadeira profissional para padarias, confeitarias e pizzarias em Guaianases, São Paulo. Consulte valores no WhatsApp.",
    category: {
      id: "static-coccao-e-padaria",
      name: "Cocção e Padaria",
      slug: "coccao-e-padaria",
    },
    images: [
      {
        id: "img-proto-4",
        url: "/images/equipamentos/cat-utilidades.jpg",
        alt: "Amassadeira profissional comercial",
        sortOrder: 0,
      },
    ],
    specifications: [
      { id: "spec-4-1", label: "Uso indicado", value: "Massas de pães, pizzas e salgados" },
    ],
    segments: [
      { id: "seg-padarias", name: "Padarias e Confeitarias", slug: "padarias-e-confeitarias" },
      { id: "seg-pizzarias", name: "Pizzarias", slug: "pizzarias" },
    ],
    updatedAt: UPDATED_AT,
  },
  {
    id: "11111111-1111-4111-8111-111111111105",
    isIllustrative: true,
    name: "Cilindro Laminador Profissional",
    slug: "cilindro-laminador-profissional",
    subcategory: "Cilindros",
    shortDescription:
      "Cilindro laminador comercial para abertura uniforme de massas em padarias, pizzarias e pastelarias.",
    description:
      "Cilindro profissional com regulagem de espessura e grade de proteção superior para preparo contínuo de massas. Consulte modelos e disponibilidade com nossa equipe.",
    availability: "consult",
    isFeatured: true,
    seoTitle: "Cilindro Laminador Profissional em SP | Nina Equipamentos",
    seoDescription:
      "Cilindro laminador profissional para padarias e pizzarias na Zona Leste e Grande São Paulo. Consulte valores pelo WhatsApp.",
    category: {
      id: "static-coccao-e-padaria",
      name: "Cocção e Padaria",
      slug: "coccao-e-padaria",
    },
    images: [
      {
        id: "img-proto-5",
        url: "/images/equipamentos/equip-cilindro.jpg",
        alt: "Cilindro laminador profissional para massas",
        sortOrder: 0,
      },
    ],
    specifications: [
      { id: "spec-5-1", label: "Aplicação", value: "Laminação de massas comerciais" },
    ],
    segments: [
      { id: "seg-padarias", name: "Padarias e Confeitarias", slug: "padarias-e-confeitarias" },
      { id: "seg-pizzarias", name: "Pizzarias", slug: "pizzarias" },
    ],
    updatedAt: UPDATED_AT,
  },
  {
    id: "11111111-1111-4111-8111-111111111106",
    isIllustrative: true,
    name: "Balcão Gabinete em Aço Inox com Cuba e Gavetas",
    slug: "balcao-gabinete-aco-inox-cuba-gavetas",
    subcategory: "Expositores",
    shortDescription:
      "Balcão fechado em aço inox com cuba central, frontão traseiro, gaveteiro e portas de correr fabricado sob medida.",
    description:
      "Mobiliário profissional em aço inox desenvolvido sob medida para unir área de lavagem, manipulação e armazenamento fechado em cozinhas comerciais e áreas de atendimento.",
    availability: "on_order",
    isFeatured: true,
    seoTitle: "Balcão Gabinete em Aço Inox com Cuba e Gavetas | Nina Equipamentos",
    seoDescription:
      "Balcão em aço inox sob medida com cuba, gavetas e portas de correr em Guaianases, São Paulo. Solicite orçamento.",
    category: {
      id: "static-mercado-e-exposicao",
      name: "Mercado e Exposição",
      slug: "mercado-e-exposicao",
    },
    images: [
      {
        id: "img-proto-6",
        url: "/images/equipamentos/hero-inox.jpg",
        alt: "Balcão gabinete em aço inox com cuba, 3 gavetas e portas de correr",
        sortOrder: 0,
      },
    ],
    specifications: [
      { id: "spec-6-1", label: "Material", value: "Aço inox" },
      { id: "spec-6-2", label: "Configuração", value: "Cuba integrada, 3 gavetas e portas de correr" },
    ],
    segments: [
      {
        id: "seg-rest",
        name: "Restaurantes e Cozinhas Industriais",
        slug: "restaurantes-e-cozinhas-industriais",
      },
      { id: "seg-padarias", name: "Padarias e Confeitarias", slug: "padarias-e-confeitarias" },
      { id: "seg-hamb", name: "Hamburguerias e Lanchonetes", slug: "hamburguerias-e-lanchonetes" },
    ],
    updatedAt: UPDATED_AT,
  },
  {
    id: "11111111-1111-4111-8111-111111111107",
    isIllustrative: true,
    name: "Vitrine Expositora em Aço Inox com Portas Traseiras",
    slug: "vitrine-expositora-inox-portas-traseiras",
    subcategory: "Expositores",
    shortDescription:
      "Vitrine comercial em aço inox com portas deslizantes traseiras para agilidade no atendimento de balcão.",
    description:
      "Vitrine expositora fabricada sob medida para integração em linha de atendimento de padarias, confeitarias, mercados e lanchonetes. Consulte medidas e configurações disponíveis.",
    availability: "on_order",
    isFeatured: true,
    seoTitle: "Vitrine Expositora em Aço Inox | Nina Equipamentos",
    seoDescription:
      "Vitrine expositora comercial em aço inox sob encomenda em São Paulo e Grande SP. Consulte valores no WhatsApp.",
    category: {
      id: "static-mercado-e-exposicao",
      name: "Mercado e Exposição",
      slug: "mercado-e-exposicao",
    },
    images: [
      {
        id: "img-proto-7",
        url: "/images/equipamentos/sob-medida-vitrines-secas.jpg",
        alt: "Vitrine expositora em aço inox com portas traseiras",
        sortOrder: 0,
      },
    ],
    specifications: [
      { id: "spec-7-1", label: "Acesso", value: "Portas deslizantes traseiras" },
      { id: "spec-7-2", label: "Modalidade", value: "Fabricação sob medida" },
    ],
    segments: [
      { id: "seg-padarias", name: "Padarias e Confeitarias", slug: "padarias-e-confeitarias" },
      { id: "seg-mercados", name: "Mercados e Mercearias", slug: "mercados-e-mercearias" },
      { id: "seg-bares", name: "Bares e Conveniências", slug: "bares-e-conveniencias" },
    ],
    updatedAt: UPDATED_AT,
  },
  {
    id: "11111111-1111-4111-8111-111111111108",
    isIllustrative: true,
    name: "Pia Dupla Industrial em Aço Inox com Prateleira",
    slug: "pia-dupla-industrial-aco-inox-prateleira",
    subcategory: "Acessórios comerciais",
    shortDescription:
      "Pia de duas cubas em aço inox com escorredor, frontão traseiro e prateleira inferior para apoio operacional.",
    description:
      "Pia profissional em aço inox fabricada sob medida para áreas de higienização e preparo em cozinhas industriais, restaurantes, padarias e lanchonetes.",
    availability: "on_order",
    isFeatured: true,
    seoTitle: "Pia Dupla Industrial em Aço Inox | Nina Equipamentos",
    seoDescription:
      "Pia dupla industrial em aço inox com prateleira inferior fabricada sob medida em Guaianases, São Paulo.",
    category: {
      id: "static-utilidades",
      name: "Utilidades Profissionais",
      slug: "utilidades",
    },
    images: [
      {
        id: "img-proto-8",
        url: "/images/equipamentos/sob-medida-mesas-pias-inox.jpg",
        alt: "Pia dupla industrial em aço inox com prateleira inferior",
        sortOrder: 0,
      },
    ],
    specifications: [
      { id: "spec-8-1", label: "Cubas", value: "2 cubas integradas" },
      { id: "spec-8-2", label: "Base", value: "Prateleira inferior lisa e pés tubulares" },
    ],
    segments: [
      {
        id: "seg-rest",
        name: "Restaurantes e Cozinhas Industriais",
        slug: "restaurantes-e-cozinhas-industriais",
      },
      { id: "seg-padarias", name: "Padarias e Confeitarias", slug: "padarias-e-confeitarias" },
      { id: "seg-pizzarias", name: "Pizzarias", slug: "pizzarias" },
    ],
    updatedAt: UPDATED_AT,
  },
  {
    id: "11111111-1111-4111-8111-111111111109",
    isIllustrative: true,
    name: "Coifa Industrial em Aço Inox Sob Medida",
    slug: "coifa-industrial-aco-inox-sob-medida",
    subcategory: "Acessórios comerciais",
    shortDescription:
      "Coifa industrial em aço inox confeccionada nas medidas exatas da sua linha de cocção.",
    description:
      "Coifa industrial fabricada sob encomenda em aço inox para fogões, chapas, fritadeiras e fornos comerciais. Envie as dimensões da área de cocção pelo WhatsApp para orçamento.",
    availability: "on_order",
    isFeatured: false,
    seoTitle: "Coifa Industrial em Aço Inox Sob Medida | Nina Equipamentos",
    seoDescription:
      "Coifa industrial em aço inox sob medida para restaurantes, hamburguerias e pizzarias em São Paulo e Grande SP.",
    category: {
      id: "static-utilidades",
      name: "Utilidades Profissionais",
      slug: "utilidades",
    },
    images: [
      {
        id: "img-proto-9",
        url: "/images/equipamentos/sob-medida-coifas.jpg",
        alt: "Coifa industrial em aço inox sob medida",
        sortOrder: 0,
      },
    ],
    specifications: [
      { id: "spec-9-1", label: "Material", value: "Aço inox" },
      { id: "spec-9-2", label: "Fabricação", value: "Sob medida conforme área de cocção" },
    ],
    segments: [
      {
        id: "seg-rest",
        name: "Restaurantes e Cozinhas Industriais",
        slug: "restaurantes-e-cozinhas-industriais",
      },
      { id: "seg-hamb", name: "Hamburguerias e Lanchonetes", slug: "hamburguerias-e-lanchonetes" },
      { id: "seg-pizzarias", name: "Pizzarias", slug: "pizzarias" },
    ],
    updatedAt: UPDATED_AT,
  },
];
