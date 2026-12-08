# Guia do Painel Administrativo — Comércio Nina Equipamentos

O painel administrativo está disponível em `/admin` e foi projetado para uso rápido tanto em computador quanto pelo celular.

## 1. Acesso e Segurança

- Acesse `/admin/login` com o e-mail e senha cadastrados.
- Caso o usuário não esteja autenticado, qualquer tentativa de acesso a `/admin/*` redireciona automaticamente para a tela de login.
- Todas as operações de criação, edição, publicação, arquivamento e upload são validadas novamente no servidor.

## 2. Módulos Disponíveis

### Dashboard (`/admin`)
Exibe em tempo real:
- Total de produtos ativos (não arquivados);
- Produtos publicados e ocultos;
- Quantidade de categorias cadastradas;
- Quantidade de projetos sob medida publicados;
- Ranking de **Produtos mais consultados** (alimentado automaticamente conforme visitantes clicam em consultar itens no catálogo).

### Produtos (`/admin/produtos`)
- **Novo produto:** preencha Nome (o slug é gerado automaticamente), Categoria, Subcategoria, Descrição curta e Descrição comercial completa.
- **Imagens:** clique em **Enviar arquivo** (JPEG, PNG, WebP ou AVIF até 5MB) ou informe uma URL válida com texto alternativo (importante para SEO).
- **Especificações técnicas:** adicione somente dados confirmados (ex.: dimensões, voltagem, capacidade).
- **Publicação e Destaque:** marque **Publicado** para exibir no catálogo e **Destaque na Home** para aparecer na vitrine principal.
- **Ocultar ou Arquivar:** use os ícones de olho (publicar/ocultar) ou arquivo para retirar itens da vitrine sem perder histórico.

### Categorias (`/admin/categorias`)
- Crie ou edite categorias, ajuste a **Ordem** de exibição, insira imagem, descrição e metadados SEO ou defina se a categoria fica visível.

### Projetos sob medida (`/admin/projetos`)
- Cadastre exclusivamente trabalhos reais com **fotografias reais**.
- Enquanto não houver projetos publicados com imagens reais, a seção de portfólio na página inicial permanece automaticamente oculta em produção.

### Configurações (`/admin/configuracoes`)
- Atualize logotipo oficial, endereço, WhatsApp, telefone fixo, redes sociais, horário de funcionamento (quando confirmado) e IDs oficiais de **GTM**, **GA4**, **Google Ads** e **Meta Pixel**.
- **Importante:** se o GTM estiver preenchido, o site dispara eventos apenas pelo `dataLayer` do GTM para evitar duplicidade.
