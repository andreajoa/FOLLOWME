/**
 * Fornecedor REAL = ativo e em modo LIVE. O fornecedor SIMULADO (que veio de fábrica
 * no seed) não entrega nada: em produção ele nunca recebe pedido de cliente.
 * Para testes locais: ALLOW_SIMULATED_PROVIDER=1.
 */
export function isRealProvider(
  p: { mode: string; isActive?: boolean } | null | undefined
): boolean {
  if (!p) return false;
  if (p.isActive === false) return false;
  if (p.mode === "LIVE") return true;
  return process.env.ALLOW_SIMULATED_PROVIDER === "1";
}

export const UNAVAILABLE_SERVICE_MESSAGE =
  "Este serviço está temporariamente indisponível e nenhum valor foi cobrado. Escolha outro serviço ou fale com o suporte.";

/** Erro do fornecedor que indica falta de saldo na conta dele (pedido deve ser reenviado depois). */
export const PROVIDER_FUNDS_ERROR =
  /not enough|insufficient|low balance|no balance|balance is|funds|saldo|fundos/i;
