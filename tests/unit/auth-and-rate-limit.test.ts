import { beforeAll, describe, expect, it } from "vitest";
import { createSessionToken, verifySessionToken } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";

describe("Segurança: JWT admin session e rate limiting", () => {
  beforeAll(() => {
    process.env.AUTH_SECRET =
      "test-secret-key-with-at-least-64-characters-for-jwt-signing-validation-1234";
  });

  it("cria e verifica token de sessão administrativa corretamente", async () => {
    const token = await createSessionToken({
      userId: "user-123",
      email: "admin@ninaequipamentos.com.br",
      name: "Administrador",
      role: "admin",
    });

    const verified = await verifySessionToken(token);
    expect(verified).not.toBeNull();
    expect(verified?.userId).toBe("user-123");
    expect(verified?.role).toBe("admin");
  });

  it("rejeita token adulterado ou inválido", async () => {
    const verified = await verifySessionToken("invalid.jwt.token");
    expect(verified).toBeNull();
  });

  it("aplica rate limit por chave e bloqueia após limite", () => {
    const key = `test-bucket-${Date.now()}`;
    expect(checkRateLimit(key, 2, 60_000).allowed).toBe(true);
    expect(checkRateLimit(key, 2, 60_000).allowed).toBe(true);
    const blocked = checkRateLimit(key, 2, 60_000);
    expect(blocked.allowed).toBe(false);
    expect(blocked.remaining).toBe(0);
  });
});
