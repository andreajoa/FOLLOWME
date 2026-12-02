/**
 * Versão do pedido que o CLIENTE pode ver. Nunca expõe fornecedor, ID no
 * fornecedor, tentativas de envio, erros internos, custo ou lucro — para o
 * cliente tudo é FollowMe.
 */
type OrderLike<S = unknown> = {
  id: number;
  link: string;
  quantity: number;
  charge: number;
  startCount: number;
  remains: number;
  status: string;
  refillStatus: string | null;
  source: string;
  dripfeed: boolean;
  runs: number | null;
  interval: number | null;
  createdAt: Date | string;
  updatedAt?: Date | string;
  service: S;
};

/** Quantas unidades já foram entregues (0..quantidade). */
export function deliveredCount(o: { quantity: number; remains: number; status: string }): number {
  if (o.status === "COMPLETED") return o.quantity;
  if (o.status === "PENDING" || o.status === "FAILED") return 0;
  const remains = Math.min(Math.max(o.remains, 0), o.quantity);
  return o.quantity - remains;
}

export function toClientOrder<S>(o: OrderLike<S>) {
  const status = o.status === "FAILED" ? "PENDING" : o.status; // falha interna aparece como "Na fila"
  const delivered = deliveredCount({ quantity: o.quantity, remains: o.remains, status });
  return {
    id: o.id,
    link: o.link,
    quantity: o.quantity,
    charge: o.charge,
    startCount: o.startCount,
    remains: status === "COMPLETED" ? 0 : Math.min(Math.max(o.remains, 0), o.quantity),
    delivered,
    deliveredPercent: o.quantity > 0 ? Math.round((delivered / o.quantity) * 100) : 0,
    status,
    refillStatus: o.refillStatus,
    source: o.source,
    dripfeed: o.dripfeed,
    runs: o.runs,
    interval: o.interval,
    createdAt: o.createdAt instanceof Date ? o.createdAt.toISOString() : o.createdAt,
    updatedAt:
      o.updatedAt instanceof Date ? o.updatedAt.toISOString() : (o.updatedAt ?? null),
    service: o.service,
  };
}
