"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Shield } from "lucide-react";
import { COMPANY } from "@/lib/company";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function onFormSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const payload = (await response.json()) as { error?: string };
      if (!response.ok) {
        setErrorMsg(payload.error || "Não foi possível validar o acesso.");
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setErrorMsg("Falha de comunicação com o servidor.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F8FAFC] p-4">
      <section className="w-full max-w-md border border-[#CBD5E1] bg-white p-7 rounded-sm shadow-xs">
        <div className="flex items-center gap-3 pb-6 border-b border-[#E2E8F0]">
          <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-[#111827] text-white">
            <Shield className="h-5 w-5" />
          </div>
          <div>
            <h1 className="font-display text-xl font-bold text-[#111827]">
              Acesso Administrativo
            </h1>
            <p className="text-xs text-[#64748B]">{COMPANY.name}</p>
          </div>
        </div>

        <form onSubmit={onFormSubmit} className="mt-6 space-y-4">
          <div className="space-y-1">
            <label htmlFor="email-input" className="text-xs font-semibold text-[#334155]">
              E-mail
            </label>
            <Input
              id="email-input"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="password-input" className="text-xs font-semibold text-[#334155]">
              Senha
            </label>
            <Input
              id="password-input"
              type="password"
              required
              minLength={8}
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {errorMsg ? (
            <div
              role="alert"
              className="rounded-sm border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-800"
            >
              {errorMsg}
            </div>
          ) : null}

          <Button type="submit" size="lg" className="w-full" disabled={submitting}>
            {submitting ? "Validando..." : "Entrar"}
          </Button>
        </form>

        <p className="mt-6 text-center text-xs text-[#64748B]">
          <Link href="/" className="font-semibold hover:text-[#111827]">
            Retornar ao catálogo público
          </Link>
        </p>
      </section>
    </main>
  );
}
