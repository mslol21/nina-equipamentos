import { afterEach, describe, expect, it, vi } from "vitest";
import {
  buildBreadcrumbJsonLd,
  buildLocalBusinessJsonLd,
  buildOrganizationJsonLd,
  buildPageMetadata,
  buildServiceJsonLd,
  buildProductJsonLd,
} from "@/lib/seo";
import { COMPANY } from "@/lib/company";
import { getSiteUrl } from "@/lib/utils";
import { PROTOTYPE_PRODUCTS } from "@/db/prototype-data";
import sitemap from "@/app/sitemap";
import robots from "@/app/robots";
import { getAllPublishedProductSlugs, getPublicCategories } from "@/db/queries";

vi.mock("@/db/queries", () => ({ getAllPublishedProductSlugs: vi.fn(async () => []), getPublicCategories: vi.fn(async () => []) }));

afterEach(() => { vi.unstubAllEnvs(); vi.clearAllMocks(); });

describe("SEO Metadata e JSON-LD", () => {
  it("usa domínio HTTPS oficial também sem variáveis ou com localhost inválido", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");
    expect(getSiteUrl()).toBe("https://nina-equipamentos.vercel.app");
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "http://localhost:3000");
    expect(getSiteUrl()).toBe("https://nina-equipamentos.vercel.app");
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://nina-equipamentos.vercel.app/");
    expect(getSiteUrl()).toBe("https://nina-equipamentos.vercel.app");
  });

  it("mantém canonical, imagens sociais e raiz absolutas, inclusive no preview", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");
    vi.stubEnv("VERCEL_ENV", "preview");
    const meta = buildPageMetadata({ title: "Nina", description: "Descrição", path: "/" });
    expect(meta.alternates?.canonical).toBe("https://nina-equipamentos.vercel.app/");
    expect(meta.openGraph?.images).toEqual([{ url: "https://nina-equipamentos.vercel.app/images/equipamentos/hero-inox.jpg", alt: "Referência ilustrativa de mobiliário comercial em aço inox" }]);
    expect(meta.twitter?.images).toBeDefined();
    expect(meta.robots).toEqual({index: false, follow: false});
  });

  it("exclui catálogo demonstrativo e páginas privadas do sitemap e aceita registros reais", async () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");
    vi.stubEnv("VERCEL_ENV", "production");
    vi.stubEnv("NEXT_PUBLIC_SITE_INDEXABLE", "false");
    expect(await sitemap()).toEqual([]);
    expect(robots().sitemap).toBeUndefined();
    expect(buildPageMetadata({title:"Nina",description:"Descrição",path:"/"}).robots).toEqual({index:false,follow:false});
    vi.stubEnv("NEXT_PUBLIC_SITE_INDEXABLE", "true");
    expect(PROTOTYPE_PRODUCTS.every(p => p.isIllustrative)).toBe(true);
    const publicUrls = (await sitemap()).map(item => item.url);
    expect(publicUrls.every(url => url.startsWith("https://nina-equipamentos.vercel.app/"))).toBe(true);
    expect(publicUrls.some(url => url.includes("/produto/") || url.includes("/admin") || url.includes("/api/"))).toBe(false);
    vi.mocked(getAllPublishedProductSlugs).mockResolvedValueOnce([{slug:"modelo-confirmado",updatedAt:new Date("2026-12-08T00:00:00Z")}]);
    vi.mocked(getPublicCategories).mockResolvedValueOnce([{id:"cat-1",slug:"nova-categoria",name:"Nova categoria",description:"",imageUrl:null,sortOrder:1,seoTitle:null,seoDescription:null}]);
    const confirmed = await sitemap();
    expect(confirmed.some(item=>item.url.endsWith("/produto/modelo-confirmado") && !!item.lastModified)).toBe(true);
    expect(confirmed.some(item=>item.url.endsWith("/catalogo/nova-categoria"))).toBe(true);
    vi.stubEnv("VERCEL_ENV", "preview");
    expect(await sitemap()).toEqual([]);
    expect(robots().sitemap).toBeUndefined();
  });

  it("constrói imagens absolutas e não cria ofertas inexistentes", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");
    const schema = buildProductJsonLd(PROTOTYPE_PRODUCTS[0]!);
    expect(schema.image?.every(img => img.startsWith("https://nina-equipamentos.vercel.app/"))).toBe(true);
    expect("offers" in schema).toBe(false);
    expect("aggregateRating" in schema).toBe(false);
  });

  it("gera canonical URL e OpenGraph consistentes", () => {
    const meta = buildPageMetadata({
      title: COMPANY.seo.defaultTitle,
      description: COMPANY.seo.defaultDescription,
      path: "/sob-medida",
    });
    expect(meta.alternates?.canonical).toContain("/sob-medida");
    expect(meta.openGraph?.locale).toBe("pt_BR");
  });

  it("mantém NAP oficial consistente em Organization e LocalBusiness", () => {
    const org = buildOrganizationJsonLd();
    const local = buildLocalBusinessJsonLd();

    expect(org.name).toBe(COMPANY.name);
    expect(org["@id"]).toBe(local["@id"]);
    expect(local.name).toBe(COMPANY.name);
    expect(local.address.streetAddress).toBe(COMPANY.address.street);
    expect(local.telephone).toBe("+55-11-4213-0595");
    // Não deve inventar avaliações ou ofertas fictícias
    expect("aggregateRating" in local).toBe(false);
    expect("priceRange" in local).toBe(false);
  });

  it("gera BreadcrumbList e Service estruturados", () => {
    const bc = buildBreadcrumbJsonLd([
      { name: "Início", href: "/" },
      { name: "Catálogo", href: "/catalogo" },
    ]);
    expect(bc.itemListElement).toHaveLength(2);
    expect(bc.itemListElement[1]?.position).toBe(2);

    const svc = buildServiceJsonLd({
      name: "Coifas Industriais Sob Medida",
      description: "Fabricação sob encomenda",
      path: "/sob-medida/coifas-industriais",
    });
    expect(svc["@type"]).toBe("Service");
    expect(svc.areaServed).toBe(COMPANY.serviceArea);
  });
});
