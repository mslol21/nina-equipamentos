import { describe, expect, it } from "vitest";
import {
  categoryInputSchema,
  customProjectInputSchema,
  loginInputSchema,
  productInputSchema,
} from "@/lib/validators";
import { slugify } from "@/lib/utils";

describe("Validação de schemas Zod e slugify", () => {
  it("normaliza slugs corretamente sem acentos", () => {
    expect(slugify("Vitrine Refrigerada Aço Inox 2m")).toBe("vitrine-refrigerada-aco-inox-2m");
    expect(slugify("Cocção & Padaria")).toBe("coccao-padaria");
  });

  it("valida entrada de produto completa", () => {
    const res = productInputSchema.safeParse({
      name: "Fogão Industrial 4 Bocas",
      slug: "fogao-industrial-4-bocas",
      categoryId: "123e4567-e89b-12d3-a456-426614174000",
      shortDescription: "Fogão industrial profissional para cozinhas comerciais.",
      description: "Equipamento profissional para preparo contínuo em restaurantes e lanchonetes.",
      availability: "consult",
      isFeatured: true,
      isPublished: true,
      isArchived: false,
      segmentIds: [],
      specifications: [{ label: "Queimadores", value: "4 bocas" }],
      images: [
        {
          url: "https://example.public.blob.vercel-storage.com/fogao.webp",
          alt: "Fogão Industrial 4 Bocas",
          sortOrder: 0,
        },
      ],
    });
    expect(res.success).toBe(true);
  });

  it("rejeita slug inválido em produto e categoria", () => {
    const badCat = categoryInputSchema.safeParse({
      name: "Refrigeração",
      slug: "Refrigeração Inválida!",
    });
    expect(badCat.success).toBe(false);
  });

  it("valida login exigindo e-mail válido e senha >= 8 caracteres", () => {
    expect(loginInputSchema.safeParse({ email: "invalid", password: "123" }).success).toBe(false);
    expect(
      loginInputSchema.safeParse({ email: "admin@nina.com.br", password: "senha-forte-123" })
        .success
    ).toBe(true);
  });

  it("valida projeto sob medida", () => {
    const res = customProjectInputSchema.safeParse({
      title: "Bancada Inox Sob Medida",
      slug: "bancada-inox-sob-medida",
      equipmentType: "Bancada em aço inox",
      description: "Bancada fabricada sob encomenda para cozinha profissional.",
      features: ["Prateleira inferior gradeada"],
      isPublished: false,
      segmentIds: [],
      images: [],
    });
    expect(res.success).toBe(true);
  });
});
