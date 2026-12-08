# Comércio Nina Equipamentos & Utilidades — Plataforma Comercial

Vitrine comercial de equipamentos profissionais, páginas indexáveis de fabricação sob medida em aço inox, catálogo dinâmico com lista de orçamento e painel administrativo independente, desenvolvida para a **Comércio Nina Equipamentos & Utilidades** dentro do ecossistema **Konnexy**.

## Informações Oficiais Incorporadas

- **Empresa:** Comércio Nina Equipamentos & Utilidades
- **Endereço:** Estrada do Lageado Velho, 310 — Guaianases, São Paulo — SP
- **WhatsApp:** (11) 93449-9175 (`https://wa.me/5511934499175`)
- **Telefone fixo:** (11) 4213-0595
- **Catálogo oficial:** `https://wa.me/c/5511934499175`
- **Região de atendimento:** São Paulo e Grande São Paulo

## Stack Tecnológica

- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript (`strict: true`)
- **Estilização e UI:** Tailwind CSS v4, Radix UI (padrão shadcn/ui), Lucide Icons
- **Animações:** GSAP pontual respeitando `prefers-reduced-motion` (Lenis omitido para preservar acessibilidade e performance mobile)
- **Banco de Dados:** Neon PostgreSQL (`@neondatabase/serverless`) + Drizzle ORM com migrações versionadas em `drizzle/`
- **Validação:** Zod
- **Autenticação Administrativa:** JWT HS256 (`jose`) em cookie `HttpOnly` + hash de senha `bcryptjs` (pronto para extensão com Neon Auth/OIDC quando provisionado)
- **Armazenamento de Imagens:** Vercel Blob (`@vercel/blob`) com validação de MIME, assinatura binária (magic bytes) e limite de 5MB
- **Testes:** Vitest (unitários/integração) e Playwright (E2E desktop + mobile)

## Instalação Local

1. Instale as dependências:
   ```bash
   npm install
   ```
2. Copie o arquivo de exemplo de variáveis de ambiente:
   ```bash
   cp .env.example .env.local
   ```
3. Preencha `.env.local` com:
   - `NEXT_PUBLIC_SITE_URL` (ex.: `http://localhost:3000`)
   - `DATABASE_URL` (string de conexão do Neon PostgreSQL)
   - `AUTH_SECRET` (chave aleatória com pelo menos 32 caracteres)
   - `BLOB_READ_WRITE_TOKEN` (opcional em dev; obrigatório para upload no painel)
   - `ADMIN_SEED_EMAIL`, `ADMIN_SEED_PASSWORD` e `ADMIN_SEED_NAME` (apenas para criar o primeiro usuário administrador via seed)

4. Aplique as migrações e o seed oficial (categorias, segmentos, configurações e admin inicial):
   ```bash
   npm run db:migrate
   npm run db:seed
   ```
   > O seed **não** cadastra produtos fictícios nem projetos fictícios.

5. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

## Scripts Disponíveis

| Script | Finalidade |
| --- | --- |
| `npm run dev` | Ambiente de desenvolvimento (Turbopack) |
| `npm run build` | Build otimizado de produção |
| `npm run start` | Inicia o servidor de produção |
| `npm run typecheck` | Verificação estrita de tipos TypeScript |
| `npm run lint` | Auditoria ESLint |
| `npm run test` | Testes unitários e de segurança (Vitest) |
| `npm run test:e2e` | Testes E2E desktop e mobile (Playwright) |
| `npm run db:generate` | Gera migrações SQL a partir de `src/db/schema.ts` |
| `npm run db:migrate` | Aplica migrações no Neon PostgreSQL |
| `npm run db:seed` | Popula categorias oficiais, segmentos e configurações |

## Deploy na Vercel (Preview / Produção)

1. Conecte o repositório na Vercel.
2. Configure todas as variáveis de ambiente listadas em `.env.example` no painel da Vercel (Preview e Production separadamente).
3. Execute `npm run db:migrate` e `npm run db:seed` apontando para o banco Neon de destino.
4. Valide no ambiente de Preview antes de apontar qualquer domínio ou DNS de produção (alterações de DNS exigem autorização explícita).

## Documentação Adicional

- [Guia Administrativo](docs/ADMIN_GUIDE.md)
- [Matriz de Rotas](docs/ROUTES_MATRIX.md)
- [Conteúdos Pendentes do Cliente](docs/CLIENT_CONTENT_CHECKLIST.md)
- [Checklist de Produção e Deploy](docs/PRODUCTION_CHECKLIST.md)

## Nota Técnica sobre Referências Externas

As skills externas mencionadas no escopo (`gsap-skills`, `emilkowalski/skills`, `img2threejs` e ferramentas de revisão `Ponytail`, `pstack`, `thermo-nuclear`) não estavam instaladas neste ambiente local e, conforme política de segurança, nenhum script externo desconhecido foi executado. Em substituição, foram aplicadas boas práticas equivalentes de engenharia: animações pontuais GSAP com `prefers-reduced-motion`, sem Three.js decorativo, revisão rigorosa de tipagem/lint/segurança, validação server-side e suíte automatizada de testes.
