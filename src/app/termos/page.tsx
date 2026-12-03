import type { Metadata } from "next";
import { getCurrentUser, getRequestPreferences } from "@/lib/auth";
import { getSiteSettings } from "@/lib/settings";
import { PublicHeader } from "@/components/public-header";
import { PublicFooter } from "@/components/public-footer";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Termos de Uso, Garantia de Reposição e Reembolso | FollowMe",
  description:
    "Consulte as regras de uso do FollowMe para perfis públicos, recargas via Pix ou cartão, reposição conforme o serviço, reembolso de créditos e acesso à API v2.",
  alternates: { canonical: "/termos" },
};

export default async function TermsPage() {
  const [user, settings, prefs] = await Promise.all([
    getCurrentUser(),
    getSiteSettings(),
    getRequestPreferences(),
  ]);

  return (
    <div className="min-h-screen flex flex-col fn-hero-canvas text-[#111015]">
      <PublicHeader
        brandName={settings.brandName}
        user={user ? { username: user.username, role: user.role } : null}
        locale={prefs.locale}
        currency={prefs.currency}
      />

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-12 sm:px-6 lg:px-8 space-y-6">
        <div>
          <span className="fn-eyebrow-pill inline-flex items-center gap-2 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#18141d]">
            <span className="h-2 w-2 rounded-full bg-[#8c42ed]" />
            Regulamento Oficial
          </span>
          <h1 className="mt-4 font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-black tracking-[-0.045em] text-[#111015]">
            Termos de Uso e Política de Reembolso
          </h1>
        </div>

        <div className="surface-card p-6 sm:p-8 space-y-6 text-sm text-[#5e5868] leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-[family-name:var(--font-display)] text-lg font-extrabold text-[#111015]">
              1. Aceitação dos Termos
            </h2>
            <p>
              Ao criar uma conta ou enviar um pedido na plataforma{" "}
              <strong className="text-[#111015]">{settings.brandName}</strong>,
              você declara concordar integralmente com as regras operacionais
              descritas nesta página.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-[family-name:var(--font-display)] text-lg font-extrabold text-[#111015]">
              2. Responsabilidade sobre Links e Perfis
            </h2>
            <p>
              O usuário é responsável por informar links válidos e manter os
              perfis de destino em modo público durante toda a execução do
              pedido. Não envie dois pedidos simultâneos para o mesmo link antes
              que o primeiro seja concluído, pois isso impede o cálculo correto
              da contagem inicial e anula a garantia de reposição.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-[family-name:var(--font-display)] text-lg font-extrabold text-[#111015]">
              3. Créditos, Cancelamentos e Reembolso
            </h2>
            <p>
              Pedidos cancelados antes da entrega ou finalizados com status
              Parcial têm o valor correspondente devolvido automaticamente como
              saldo em conta na plataforma. Para saldo recarregado via Pix e
              ainda não utilizado, solicitações de estorno podem ser abertas via
              ticket em até 7 dias corridos após a recarga.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-[family-name:var(--font-display)] text-lg font-extrabold text-[#111015]">
              4. Uso da API e Revenda
            </h2>
            <p>
              A chave de API é pessoal e intransferível. Caso suspeite de
              exposição indevida, realize a rotação imediata da chave na aba
              Conta & API. Tentativas de abuso, automação maliciosa contra a
              infraestrutura ou fraudes de pagamento resultam em suspensão da
              conta.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-[family-name:var(--font-display)] text-lg font-extrabold text-[#111015]">
              5. Privacidade e Contato
            </h2>
            <p>
              Nunca solicitamos a senha das suas redes sociais. Para dúvidas
              formais, entre em contato pelo e-mail{" "}
              <span className="font-mono font-bold text-[#7c3ee9]">
                {settings.supportEmail}
              </span>
              .
            </p>
          </section>
        </div>
      </main>

      <PublicFooter
        brandName={settings.brandName}
        supportEmail={settings.supportEmail}
        supportWhatsapp={settings.supportWhatsapp}
        locale={prefs.locale}
      />
    </div>
  );
}
