import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { requireDb } from "./index";
import { categories, segments, siteSettings, users } from "./schema";
import { COMPANY, INITIAL_CATEGORIES, SEGMENTS } from "@/lib/company";

/**
 * Seed idempotente das estruturas oficiais (categorias, segmentos, configurações da empresa).
 * NÃO cadastra produtos fictícios nem projetos fictícios.
 * Opcionalmente cria o administrador inicial a partir de variáveis de ambiente
 * (ADMIN_SEED_EMAIL, ADMIN_SEED_PASSWORD, ADMIN_SEED_NAME).
 */
async function main() {
  const db = requireDb();

  console.log("Seeding categorias oficiais...");
  for (const cat of INITIAL_CATEGORIES) {
    await db
      .insert(categories)
      .values({
        name: cat.name,
        slug: cat.slug,
        description: cat.description,
        sortOrder: cat.sortOrder,
        isVisible: true,
        seoTitle: cat.seoTitle,
        seoDescription: cat.seoDescription,
      })
      .onConflictDoNothing({ target: categories.slug });
  }

  console.log("Seeding segmentos oficiais...");
  for (let i = 0; i < SEGMENTS.length; i++) {
    const seg = SEGMENTS[i]!;
    await db
      .insert(segments)
      .values({
        name: seg.name,
        slug: seg.slug,
        description: seg.description,
        sortOrder: i + 1,
      })
      .onConflictDoNothing({ target: segments.slug });
  }

  console.log("Seeding configurações oficiais da Comércio Nina...");
  await db
    .insert(siteSettings)
    .values({
      id: 1,
      companyName: COMPANY.name,
      address: COMPANY.address.full,
      whatsapp: COMPANY.contact.whatsappDisplay,
      phone: COMPANY.contact.phoneDisplay,
      whatsappCatalogUrl: COMPANY.contact.whatsappCatalogUrl,
    })
    .onConflictDoNothing({ target: siteSettings.id });

  const adminEmail = process.env.ADMIN_SEED_EMAIL?.trim().toLowerCase();
  const adminPassword = process.env.ADMIN_SEED_PASSWORD;
  const adminName = process.env.ADMIN_SEED_NAME?.trim() || "Administrador Nina";

  if (adminEmail && adminPassword) {
    if (adminPassword.length < 10) {
      throw new Error("ADMIN_SEED_PASSWORD deve ter pelo menos 10 caracteres.");
    }
    const existing = await db
      .select({ id: users.id })
      .from(users)
      .where(eq(users.email, adminEmail))
      .limit(1);

    if (existing.length === 0) {
      const passwordHash = await bcrypt.hash(adminPassword, 12);
      await db.insert(users).values({
        name: adminName,
        email: adminEmail,
        passwordHash,
        role: "admin",
        isActive: true,
      });
      console.log(`Usuário administrador criado: ${adminEmail}`);
    } else {
      console.log(`Usuário administrador já existe: ${adminEmail}`);
    }
  } else {
    console.log(
      "ADMIN_SEED_EMAIL / ADMIN_SEED_PASSWORD não definidos; nenhum usuário criado neste seed."
    );
  }

  console.log("Seed concluído com sucesso.");
}

main().catch((err) => {
  console.error("Erro ao executar seed:", err);
  process.exit(1);
});
