# Checklist de Produção e Publicação

> **Atenção:** Não publicar em produção nem alterar registros DNS sem autorização explícita do cliente.

## 1. Infraestrutura e Variáveis de Ambiente
- [ ] Banco Neon PostgreSQL provisionado e acessível via SSL (`DATABASE_URL`).
- [ ] Migrações Drizzle aplicadas (`npm run db:migrate`).
- [ ] Seed oficial executado (`npm run db:seed`) com `ADMIN_SEED_EMAIL` e `ADMIN_SEED_PASSWORD` seguros (remover credenciais de seed das variáveis após criação do usuário).
- [ ] `AUTH_SECRET` gerado com alta entropia (>= 64 caracteres hexadecimais).
- [ ] `BLOB_READ_WRITE_TOKEN` configurado na Vercel para upload de imagens.
- [ ] Confirmar domínio/estratégia da vitrine com o cliente, inclusive coexistência ou migração do comércio eletrônico em `www.comercioequipamentos.com.br`. Não alterar DNS, canonicals externos nem redirecionar sem autorização.
- [ ] `NEXT_PUBLIC_SITE_URL` apontando para o domínio definitivo com HTTPS; `NEXT_PUBLIC_SITE_INDEXABLE=true` somente após aprovação de domínio, conteúdo e publicação definitiva. Enquanto indefinido, a vitrine responde normalmente, mas usa noindex (inclusive em previews Vercel) e sitemap vazio. O alias Vercel é referência provisória, não implica substituição do domínio comercial.

## 2. Validação em Preview Deploy
- [ ] Verificar todas as rotas públicas (`/`, `/sob-medida/*`, `/catalogo/*`, `/segmentos/*`, `/projetos`, `/contato`, `/politica-de-privacidade`).
- [ ] Confirmar redirecionamento de `/admin` para `/admin/login` quando deslogado.
- [ ] Testar login, criação de produto, upload de imagem, publicação e visualização na vitrine pública.
- [ ] Validar `robots.txt` e `sitemap.xml` no domínio de preview.
- [ ] Validar links do WhatsApp com mensagem pré-preenchida em dispositivo Android e iOS.

## 3. SEO Local, Search Console e Analytics
- [ ] Conferir consistência de NAP (Nome, Endereço e Telefone) com o Perfil da Empresa no Google.
- [ ] Configurar `NEXT_PUBLIC_GSC_VERIFICATION` e enviar `/sitemap.xml` no Google Search Console.
- [ ] Informar IDs oficiais de GTM / GA4 / Google Ads / Meta Pixel em `/admin/configuracoes` ou variáveis de ambiente e validar eventos sem duplicidade no Tag Assistant.
- [ ] Executar auditoria Lighthouse em produção (mobile 390px e desktop 1440px) validando metas de Performance, SEO e Acessibilidade.
