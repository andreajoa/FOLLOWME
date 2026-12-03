import type { Tool } from "./content";

export function calculate(
  tool: Tool,
  fields: string[],
  caption = "",
): number | null {
  if (tool === "caption") return Array.from(caption).length;
  const inputs = fields.slice(0, tool === "engagement" ? 3 : 2);
  if (
    inputs.length !== (tool === "engagement" ? 3 : 2) ||
    inputs.some((v) => !v.trim())
  )
    return null;
  const numbers = inputs.map(Number);
  if (numbers.some((n) => !Number.isFinite(n) || n < 0)) return null;
  const [count, factor, followers] = numbers;
  if (!Number.isSafeInteger(count)) return null;
  if (tool === "earnings") {
    const amount = (count / 1000) * factor;
    return Number.isFinite(amount) ? amount : null;
  }
  if (
    !Number.isSafeInteger(factor) ||
    !Number.isSafeInteger(followers) ||
    !factor ||
    !followers
  )
    return null;
  return (100 * count) / factor / followers;
}
