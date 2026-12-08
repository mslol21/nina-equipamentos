import { test, expect } from "@playwright/test";

test.describe("Vitrine Comercial Comércio Nina Equipamentos", () => {
  test("Home carrega com H1 oficial, links WhatsApp e sem erros de console", async ({ page }) => {
    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });

    await page.goto("/");
    await expect(page.locator("h1")).toContainText(
      "Equipamentos comerciais e projetos sob medida para o seu negócio."
    );
    await expect(page.getByText("Estrada do Lageado Velho, 310").first()).toBeVisible();

    const heroWhatsApp = page.getByRole("link", { name: /Solicitar orçamento no WhatsApp/i }).first();
    await expect(heroWhatsApp).toHaveAttribute("href", /^https:\/\/wa\.me\/5511934499175/);
    expect(consoleErrors).toEqual([]);
  });

  test("Navegação pelas rotas comerciais principais funciona com status 200", async ({ page }) => {
    const routes = [
      "/sob-medida",
      "/sob-medida/vitrines-refrigeradas",
      "/sob-medida/vitrines-secas-e-estufas",
      "/sob-medida/coifas-industriais",
      "/sob-medida/mesas-bancadas-e-pias-inox",
      "/catalogo",
      "/catalogo/refrigeracao",
      "/catalogo/coccao-e-padaria",
      "/catalogo/mercado-e-exposicao",
      "/catalogo/utilidades",
      "/segmentos",
      "/segmentos/padarias-e-confeitarias",
      "/segmentos/hamburguerias-e-lanchonetes",
      "/segmentos/mercados-e-mercearias",
      "/segmentos/restaurantes-e-cozinhas-industriais",
      "/segmentos/pizzarias",
      "/segmentos/bares-e-conveniencias",
      "/projetos",
      "/contato",
      "/politica-de-privacidade",
    ];

    for (const route of routes) {
      const response = await page.goto(route);
      expect(response?.status(), `Rota ${route} deve responder 200`).toBe(200);
      await expect(page.locator("h1")).toBeVisible();
    }
  });

  test("Catálogo permite pesquisa, filtro e abertura da lista de orçamento", async ({ page }) => {
    await page.goto("/catalogo");
    const searchInput = page.getByLabel("Buscar equipamento por nome");
    await searchInput.fill("vitrine");
    await page.getByRole("button", { name: "Buscar" }).click();
    await expect(page).toHaveURL(/q=vitrine/);

    await page.getByRole("button", { name: /Abrir lista de orçamento/i }).click();
    await expect(page.getByRole("dialog", { name: "Lista de orçamento" })).toBeVisible();
  });

  test("Proteção de rotas administrativas redireciona visitante não autenticado para /admin/login", async ({
    page,
  }) => {
    await page.goto("/admin");
    await expect(page).toHaveURL(/\/admin\/login/);
    await expect(page.locator("h1")).toContainText("Acesso Administrativo");
  });

  test("Sitemap XML e Robots.txt respondem corretamente", async ({ request }) => {
    const robots = await request.get("/robots.txt");
    expect(robots.status()).toBe(200);
    const robotsText = await robots.text();
    expect(robotsText).toContain("Disallow: /admin");
    expect(robotsText).toContain("sitemap.xml");

    const sitemap = await request.get("/sitemap.xml");
    expect(sitemap.status()).toBe(200);
    const sitemapText = await sitemap.text();
    expect(sitemapText).toContain("/sob-medida/vitrines-refrigeradas");
    expect(sitemapText).toContain("/catalogo/refrigeracao");
  });
});
