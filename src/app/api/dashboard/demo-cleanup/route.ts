import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

/**
 * Remove os dados de DEMONSTRAÇÃO que o prisma/seed.ts criou na instalação
 * (2 clientes fictícios, depósitos "INIT", pedidos de exemplo, comissão e ticket)
 * e zera o saldo fictício da conta admin do seed. Nada de cliente real é tocado:
 * só as contas com estes e-mails exatos, e só se não tiverem nenhum pagamento real.
 */
const DEMO_EMAILS = ["agencia@followme.nexaclouds.online", "criador@followme.nexaclouds.online"];
const SEED_ADMIN_EMAIL = "admin@followme.nexaclouds.online";
const SEED_TXID = /^FLWM20261122INIT\d{4}$/;

async function requireAdmin() {
  const admin = await getCurrentUser();
  return admin && admin.role === "ADMIN" ? admin : null;
}

async function inventory() {
  const users = await prisma.user.findMany({
    where: { email: { in: DEMO_EMAILS }, role: "USER" },
    select: {
      id: true,
      email: true,
      username: true,
      balance: true,
      deposits: { select: { id: true, txid: true, amount: true, status: true } },
      _count: { select: { orders: true, tickets: true, subscriptions: true } },
    },
  });
  const realPayments = users.flatMap((u) =>
    u.deposits.filter((d) => d.status === "PAID" && !SEED_TXID.test(d.txid))
  );
  const seedAdmin = await prisma.user.findUnique({
    where: { email: SEED_ADMIN_EMAIL },
    select: { id: true, role: true, balance: true },
  });
  return { users, realPayments, seedAdmin };
}

export async function GET() {
  if (!(await requireAdmin())) return NextResponse.json({ error: "Acesso negado." }, { status: 403 });
  const inv = await inventory();
  return NextResponse.json({
    demoUsers: inv.users.map((u) => ({
      email: u.email,
      username: u.username,
      balance: u.balance,
      deposits: u.deposits.length,
      orders: u._count.orders,
      tickets: u._count.tickets,
      subscriptions: u._count.subscriptions,
    })),
    blockedByRealPayments: inv.realPayments.length,
    seedAdminBalance: inv.seedAdmin?.role === "ADMIN" ? inv.seedAdmin.balance : null,
  });
}

export async function POST(req: NextRequest) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "Acesso negado." }, { status: 403 });
  const body = await req.json().catch(() => null);
  if (body?.confirm !== "APAGAR-DADOS-DEMO") {
    return NextResponse.json({ error: 'Envie {"confirm":"APAGAR-DADOS-DEMO"}.' }, { status: 400 });
  }
  const inv = await inventory();
  if (inv.realPayments.length > 0) {
    return NextResponse.json(
      { error: "Uma conta demo tem pagamento real; nada foi apagado." },
      { status: 409 }
    );
  }
  const ids = inv.users.map((u) => u.id);
  const result = await prisma.$transaction(async (tx) => {
    // Comissão em que a conta demo é a indicada (o lado "indicador" cai junto no cascade).
    const earnings = await tx.affiliateEarning.deleteMany({
      where: { OR: [{ referrerId: { in: ids } }, { referredUserId: { in: ids } }] },
    });
    const users = await tx.user.deleteMany({ where: { id: { in: ids }, role: "USER" } });
    const admin =
      inv.seedAdmin?.role === "ADMIN"
        ? await tx.user.update({ where: { id: inv.seedAdmin.id }, data: { balance: 0 } })
        : null;
    return { earnings: earnings.count, users: users.count, seedAdminBalance: admin?.balance ?? null };
  });
  return NextResponse.json({ ok: true, removed: result });
}
