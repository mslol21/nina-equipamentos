import { describe, expect, it } from "vitest";
import {
  buildBreadcrumbJsonLd,
  buildLocalBusinessJsonLd,
  buildOrganizationJsonLd,
  buildPageMetadata,
  buildServiceJsonLd,
} from "@/lib/seo";
import { COMPANY } from "@/lib/company";

describe("SEO Metadata e JSON-LD", () => {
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
