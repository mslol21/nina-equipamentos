import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb } from "@/db";
import { conversionEvents } from "@/db/schema";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

const eventBodySchema = z.object({
  eventType: z.enum(["click_whatsapp", "view_item", "submit_quote_intent"]),
  productId: z.string().uuid().optional(),
  ctaLocation: z.string().trim().max(80).optional(),
  pagePath: z.string().trim().max(200).optional(),
});

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rate = checkRateLimit(`public:events:${ip}`, 60, 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json({ ok: false }, { status: 429 });
  }

  const db = getDb();
  if (!db) {
    return NextResponse.json({ ok: true, persisted: false });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = eventBodySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  try {
    await db.insert(conversionEvents).values({
      eventType: parsed.data.eventType,
      productId: parsed.data.productId ?? null,
      ctaLocation: parsed.data.ctaLocation ?? null,
      pagePath: parsed.data.pagePath ?? null,
    });
    return NextResponse.json({ ok: true, persisted: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
