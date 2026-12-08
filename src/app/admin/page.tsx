import React from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { getAdminDashboardStats } from "@/db/queries";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const stats = await getAdminDashboardStats();

  const metrics = [
    { title: "Total de produtos", count: stats.totalProducts },
    { title: "Produtos publicados", count: stats.publishedProducts },
    { title: "Produtos ocultos", count: stats.hiddenProducts },
    { title: "Categorias cadastradas", count: stats.categoriesCount },
    { title: "Projetos publicados", count: stats.publishedProjects },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-[#111827] sm:text-3xl">
            Painel Geral
          </h1>
          <p className="text-sm text-[#64748B]">
            Resumo do catálogo, projetos sob medida e interesse comercial.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button asChild size="sm">
            <Link href="/admin/produtos">Produtos</Link>
          </Button>
          <Button asChild variant="outline" size="sm">
            <Link href="/admin/projetos">Projetos</Link>
          </Button>
        </div>
      </div>

      {!stats.databaseConnected ? (
        <div className="rounded-sm border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
          Configure a variável <code>DATABASE_URL</code> para conectar ao Neon PostgreSQL.
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {metrics.map((metric) => (
          <div
            key={metric.title}
            className="border border-[#E2E8F0] bg-white p-5 rounded-sm"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
              {metric.title}
            </p>
            <p className="mt-2 font-display text-3xl font-extrabold text-[#111827]">
              {metric.count}
            </p>
          </div>
        ))}
      </div>

      <section className="border border-[#E2E8F0] bg-white p-6 rounded-sm">
        <h2 className="font-display text-lg font-bold text-[#111827]">
          Produtos mais consultados
        </h2>
        {stats.topConsultedProducts.length > 0 ? (
          <ul className="mt-4 divide-y divide-[#E2E8F0]">
            {stats.topConsultedProducts.map((item) => (
              <li
                key={item.productId}
                className="flex items-center justify-between py-2.5 text-sm"
              >
                <Link
                  href={`/produto/${item.slug}`}
                  target="_blank"
                  className="font-medium text-[#111827] hover:underline"
                >
                  {item.name}
                </Link>
                <span className="font-semibold text-[#15803D]">
                  {item.count} consultas
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-sm text-[#64748B]">
            Sem consultas registradas até o momento.
          </p>
        )}
      </section>
    </div>
  );
}
