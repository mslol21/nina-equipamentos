# Matriz de Rotas — Comércio Nina Equipamentos

| Rota | Renderização | Indexável | JSON-LD | Objetivo Comercial |
| --- | --- | --- | --- | --- |
| `/` | Estática / ISR | Sim | Organization, WebSite, LocalBusiness (Store), FAQPage | Vitrine principal, posicionamento local em Guaianases/SP e entrada para WhatsApp |
| `/sob-medida` | Estática | Sim | Service, ItemList, BreadcrumbList | Apresentação da fabricação sob encomenda em inox e exposição |
| `/sob-medida/vitrines-refrigeradas` | SSG | Sim | Service, BreadcrumbList | Página comercial e landing de Google/Meta Ads para vitrines refrigeradas sob medida |
| `/sob-medida/vitrines-secas-e-estufas` | SSG | Sim | Service, BreadcrumbList | Página comercial para vitrines secas e estufas sob medida |
| `/sob-medida/coifas-industriais` | SSG | Sim | Service, BreadcrumbList | Página comercial para coifas industriais sob medida em aço inox |
| `/sob-medida/mesas-bancadas-e-pias-inox` | SSG | Sim | Service, BreadcrumbList | Página comercial para mesas, bancadas e pias em inox sob medida |
| `/catalogo` | Dinâmica (Cache) | Sim | ItemList, BreadcrumbList | Catálogo geral com busca, filtros, ordenação, paginação e lista de orçamento |
| `/catalogo/refrigeracao` | SSG / Dinâmica | Sim | ItemList, BreadcrumbList | Categoria Refrigeração Comercial |
| `/catalogo/coccao-e-padaria` | SSG / Dinâmica | Sim | ItemList, BreadcrumbList | Categoria Cocção e Padaria |
| `/catalogo/mercado-e-exposicao` | SSG / Dinâmica | Sim | ItemList, BreadcrumbList | Categoria Mercado e Exposição |
| `/catalogo/utilidades` | SSG / Dinâmica | Sim | ItemList, BreadcrumbList | Categoria Utilidades Profissionais |
| `/produto/[slug]` | Dinâmica | Sim | Product, BreadcrumbList | Página individual indexável com galeria, especificações, compartilhamento e CTA WhatsApp |
| `/segmentos` | Estática | Sim | ItemList, BreadcrumbList | Hub de segmentos comerciais atendidos |
| `/segmentos/padarias-e-confeitarias` | SSG | Sim | BreadcrumbList | Equipamentos e sob medida para padarias e confeitarias |
| `/segmentos/hamburguerias-e-lanchonetes` | SSG | Sim | BreadcrumbList | Equipamentos e sob medida para hamburguerias e lanchonetes |
| `/segmentos/mercados-e-mercearias` | SSG | Sim | BreadcrumbList | Equipamentos e sob medida para mercados e mercearias |
| `/segmentos/restaurantes-e-cozinhas-industriais` | SSG | Sim | BreadcrumbList | Equipamentos e sob medida para restaurantes e cozinhas industriais |
| `/segmentos/pizzarias` | SSG | Sim | BreadcrumbList | Equipamentos e sob medida para pizzarias |
| `/segmentos/bares-e-conveniencias` | SSG | Sim | BreadcrumbList | Equipamentos e sob medida para bares e conveniências |
| `/projetos` | Dinâmica / ISR | Sim | BreadcrumbList | Portfólio de trabalhos reais (estado transparente até envio das fotos) |
| `/contato` | Estática | Sim | LocalBusiness (Store), BreadcrumbList | Loja física em Guaianases, mapa lazy, WhatsApp, telefone fixo e Como chegar |
| `/politica-de-privacidade` | Estática | Sim | BreadcrumbList | Política de privacidade e transparência LGPD |
| `/robots.txt` | Dinâmica | — | — | Diretivas para crawlers bloqueando `/admin` e `/api` |
| `/sitemap.xml` | Dinâmica | — | — | Sitemap XML com rotas institucionais, categorias, segmentos, sob medida e produtos publicados |
| `/admin/login` | Dinâmica | Não (`noindex`) | — | Autenticação administrativa |
| `/admin` | Dinâmica (Protegida) | Não (`noindex`) | — | Dashboard administrativo |
| `/admin/produtos` | Dinâmica (Protegida) | Não (`noindex`) | — | CRUD de produtos, imagens, especificações e SEO |
| `/admin/categorias` | Dinâmica (Protegida) | Não (`noindex`) | — | CRUD de categorias e ordenação |
| `/admin/projetos` | Dinâmica (Protegida) | Não (`noindex`) | — | CRUD de projetos sob medida |
| `/admin/configuracoes` | Dinâmica (Protegida) | Não (`noindex`) | — | Configurações institucionais e analytics |
