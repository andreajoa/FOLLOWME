import { brandEmail } from "@/lib/email/brand-email.mjs";
import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { checkRateLimit, hashPassword } from "@/lib/auth";
import { getSiteSettings } from "@/lib/settings";

const requestResetSchema = z.object({
  email: z.string().trim().email("Informe um e-mail válido."),
});

const confirmResetSchema = z.object({
  token: z.string().trim().min(20, "Token inválido."),
  password: z.string().min(6, "A nova senha deve ter pelo menos 6 caracteres.").max(100),
});

function hashToken(raw: string): string {
  return crypto.createHash("sha256").update(raw).digest("hex");
}

async function sendResetEmail(to: string, brandName: string, resetUrl: string): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) return false;
  const rawFrom = process.env.RESEND_FROM_EMAIL?.trim();
  const from =
    rawFrom && !rawFrom.includes("onboarding@resend.dev")
      ? rawFrom
      : `${brandName} <followme@nexaclouds.online>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject: `[${brandName}] Recuperação de senha`,
      html: brandEmail({ title: "Redefinir senha", label: brandName, body: "Recebemos uma solicitação para redefinir sua senha. O link é válido por uma hora.", url: resetUrl, cta: "Redefinir minha senha", footer: "Se você não solicitou a alteração, ignore este e-mail." }),
    }),
    signal: AbortSignal.timeout(10000),
  }).catch(() => null);

  return Boolean(res?.ok);
}

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!checkRateLimit(`reset:${ip}`, 8, 60_000)) {
    return NextResponse.json(
      { error: "Muitas tentativas. Aguarde um minuto." },
      { status: 429 }
    );
  }

  const parsed = requestResetSchema.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "E-mail inválido." },
      { status: 400 }
    );
  }

  const email = parsed.data.email.toLowerCase();
  const user = await prisma.user.findUnique({ where: { email } });

  // Resposta uniforme para evitar enumeração de contas
  if (!user || user.status !== "ACTIVE") {
    return NextResponse.json({
      ok: true,
      message:
        "Se este e-mail estiver cadastrado, enviaremos instruções para redefinir sua senha.",
    });
  }

  const rawToken = crypto.randomBytes(32).toString("hex");
  const tokenHash = hashToken(rawToken);
  const expiresAt = new Date(Date.now() + 60 * 60 * 1000);

  await prisma.passwordResetToken.create({
    data: {
      userId: user.id,
      tokenHash,
      expiresAt,
    },
  });

  const settings = await getSiteSettings();
  const origin =
    process.env.APP_URL?.trim()?.replace(/\/+$/, "") ||
    `${req.headers.get("x-forwarded-proto") || "https"}://${req.headers.get("host") || "localhost:3000"}`;
  const resetUrl = `${origin}/esqueci-senha?token=${rawToken}`;

  const emailSent = await sendResetEmail(user.email, settings.brandName, resetUrl);

  return NextResponse.json({
    ok: true,
    emailSent,
    message: emailSent
      ? "Enviamos um link de recuperação para o seu e-mail (válido por 1 hora)."
      : "Solicitação registrada. Caso não receba o e-mail em instantes, fale com nosso suporte informando seu e-mail cadastrado.",
  });
}

export async function PATCH(req: NextRequest) {
  const parsed = confirmResetSchema.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Dados inválidos." },
      { status: 400 }
    );
  }

  const tokenHash = hashToken(parsed.data.token);
  const record = await prisma.passwordResetToken.findUnique({
    where: { tokenHash },
  });

  if (!record || record.usedAt || record.expiresAt < new Date()) {
    return NextResponse.json(
      { error: "Link de recuperação inválido ou expirado. Solicite um novo." },
      { status: 400 }
    );
  }

  const newHash = await hashPassword(parsed.data.password);

  await prisma.$transaction([
    prisma.user.update({
      where: { id: record.userId },
      data: { passwordHash: newHash },
    }),
    prisma.passwordResetToken.update({
      where: { id: record.id },
      data: { usedAt: new Date() },
    }),
  ]);

  return NextResponse.json({
    ok: true,
    message: "Senha redefinida com sucesso! Agora você já pode entrar.",
  });
}
