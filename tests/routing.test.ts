import { describe, expect, it } from "vitest";
import { suggestRemoteService } from "../src/lib/service-matching";
import { buildDispatchCandidates } from "../src/lib/failover";
import { isRealProvider } from "../src/lib/provider-guard";

const catalog = [
  { service: "1", name: "IG Likes [Worldwide] [Bots]", type: "Default", category: "Instagram Likes", rate: 0.05, min: 10, max: 100000, refill: false, cancel: false, dripfeed: false },
  { service: "2", name: "IG Likes [Brazil] [High Quality] [Instant]", type: "Default", category: "Instagram Likes [Brazil]", rate: 0.79, min: 10, max: 10000, refill: false, cancel: true, dripfeed: false },
  { service: "3", name: "IG Story Views [Brazil]", type: "Default", category: "Instagram Story", rate: 0.2, min: 10, max: 10000, refill: false, cancel: false, dripfeed: false },
  { service: "4", name: "IG Likes [India]", type: "Default", category: "Instagram Likes", rate: 0.1, min: 10, max: 10000, refill: false, cancel: false, dripfeed: false },
  { service: "5", name: "TikTok Likes [Brazil]", type: "Default", category: "TikTok Likes", rate: 0.5, min: 10, max: 10000, refill: false, cancel: false, dripfeed: false },
];

describe("sugestão de equivalente no fornecedor", () => {
  it("escolhe curtidas brasileiras do Instagram para serviço BR", () => {
    const s = suggestRemoteService(
      { id: 1, name: "Curtidas Instagram Brasileiras Reais | Instantâneo", metricType: "likes", type: "DEFAULT", rate: 9.9, min: 100, max: 10000, refill: false, network: "instagram", categoryName: "Instagram — Curtidas" },
      catalog,
      5.5
    );
    expect(s?.providerServiceId).toBe("2");
    expect(s?.costPer1000Brl).toBeCloseTo(4.345, 2);
    expect(s?.confident).toBe(true);
  });

  it("não sugere serviço com prejuízo como confiável", () => {
    const s = suggestRemoteService(
      { id: 2, name: "Curtidas Instagram Brasileiras", metricType: "likes", type: "DEFAULT", rate: 3, min: 100, max: 10000, refill: false, network: "instagram", categoryName: "Instagram" },
      catalog,
      5.5
    );
    expect(s?.confident).toBe(false);
  });
});

describe("fornecedor simulado bloqueado", () => {
  it("não é fornecedor real", () => {
    expect(isRealProvider({ mode: "SIMULATED", isActive: true })).toBe(false);
    expect(isRealProvider({ mode: "LIVE", isActive: true })).toBe(true);
    expect(isRealProvider({ mode: "LIVE", isActive: false })).toBe(false);
  });

  it("nunca vira candidato de envio", () => {
    const sim = { id: "s", name: "Sim", apiUrl: "x", apiKey: "k", mode: "SIMULATED", isActive: true };
    const live = { id: "l", name: "Peakerr", apiUrl: "https://peakerr.com/api/v2", apiKey: "k", mode: "LIVE", isActive: true };
    const c = buildDispatchCandidates({
      primary: { provider: sim, providerServiceId: "9" },
      explicitFallbacks: [{ provider: live, providerServiceId: "2", priority: 1, isActive: true }],
    });
    expect(c.map((x) => x.provider.id)).toEqual(["l"]);
  });
});

describe("FonteSMM first on fixed services", () => {
  it("calls the backup on the higher-priority provider (FonteSMM = 1) before the primary on Peakerr", () => {
    const peakerr = { id: "p", name: "Peakerr", apiUrl: "https://peakerr.com/api/v2", apiKey: "k", mode: "LIVE", priority: 10 };
    const fonte = { id: "f", name: "FonteSMM", apiUrl: "https://fontesmm.com/api/v2", apiKey: "k", mode: "LIVE", priority: 1 };
    const list = buildDispatchCandidates({
      primary: { provider: peakerr, providerServiceId: "36348" },
      explicitFallbacks: [{ provider: fonte, providerServiceId: "1711", priority: 1, isActive: true }],
    });
    expect(list.map((c) => `${c.provider.name}:${c.providerServiceId}`)).toEqual(["FonteSMM:1711", "Peakerr:36348"]);
  });
});
