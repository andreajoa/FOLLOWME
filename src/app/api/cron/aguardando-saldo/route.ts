import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { listOrdersAwaitingFunds } from "@/lib/order-service";

export const dynamic = "force-dynamic";

/** Só leitura: pedidos pagos esperando saldo no fornecedor (aviso no Mac do dono). Exige CRON_SECRET. */
export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET?.trim() || "";
  const auth = req.headers.get("authorization") || "";
  const bearer = auth.startsWith("Bearer ") ? auth.slice(7).trim() : "";
  const ok = Boolean(secret && bearer) && bearer.length === secret.length &&
    crypto.timingSafeEqual(Buffer.from(bearer), Buffer.from(secret));
  if (!ok) return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  return NextResponse.json({ ok: true, ...(await listOrdersAwaitingFunds()) }, { headers: { "Cache-Control": "no-store" } });
}
