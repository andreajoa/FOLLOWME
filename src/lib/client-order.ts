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
  if (o.status === "PENDING" || o.status === "FAILED" || o.status === "CANCELED") return 0;
  // "remains" 0 antes da conclusão costuma ser "ainda não informado" pelo fornecedor:
  // nunca mostrar como entregue o que não foi confirmado.
  if (o.remains <= 0) return 0;
  const remains = Math.min(o.remains, o.quantity);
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
    remains: status === "COMPLETED" ? 0 : o.quantity - delivered,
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

/** Assinatura como o CLIENTE pode ver (sem fornecedor nem ID externo). */
export function toClientSubscription<S>(sub: {
  id: number;
  username: string;
  min: number;
  max: number;
  posts: number | null;
  oldPosts: number;
  delay: number;
  expiry: Date | null;
  postsDelivered: number;
  status: string;
  createdAt: Date;
  service?: S;
}) {
  return {
    id: sub.id,
    username: sub.username,
    min: sub.min,
    max: sub.max,
    posts: sub.posts,
    oldPosts: sub.oldPosts,
    delay: sub.delay,
    expiry: sub.expiry ? sub.expiry.toISOString() : null,
    postsDelivered: sub.postsDelivered,
    status: sub.status,
    createdAt: sub.createdAt.toISOString(),
    ...(sub.service !== undefined ? { service: sub.service } : {}),
  };
}
