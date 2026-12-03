"use client";

import { calculate } from "@/lib/seo/calculations";
import { useState } from "react";
import type { AppLocale } from "@/lib/i18n";
import { local, type Tool, type Translation } from "@/lib/seo/content";

export function SeoCalculator({
  tool,
  locale,
}: {
  tool: Tool;
  locale: AppLocale;
}) {
  const [inputs, setInputs] = useState<string[]>(["", "", ""]);
  const [caption, setCaption] = useState("");
  const t = (v: Translation) => local(locale, v);
  const labels =
    tool === "engagement"
      ? [
          t([
            "Total interactions",
            "Interações totais",
            "Interacciones totales",
          ]),
          t(["Posts", "Publicações", "Publicaciones"]),
          t(["Followers", "Seguidores", "Seguidores"]),
        ]
      : [
          t(["Eligible views", "Visualizações elegíveis", "Vistas válidas"]),
          t([
            "Revenue per thousand (RPM)",
            "Receita por mil (RPM)",
            "Ingresos por mil (RPM)",
          ]),
        ];
  const value = calculate(tool, inputs, caption);
  const suffix =
    tool === "engagement"
      ? "%"
      : tool === "caption"
        ? t([" characters", " caracteres", " caracteres"])
        : t([" (RPM currency)", " (moeda do RPM)", " (moneda del RPM)"]);
  return (
    <section className="surface-card p-6 space-y-4">
      {tool === "caption" ? (
        <label className="block">
          {t(["Caption", "Legenda", "Descripción"])}
          <textarea
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            rows={4}
            className="block w-full border rounded-lg p-3"
          />
        </label>
      ) : (
        <div className="grid gap-3 sm:grid-cols-3">
          {labels.map((label, i) => (
            <label key={label}>
              {label}
              <input
                className="block w-full border rounded-lg p-2"
                type="number"
                min={tool === "engagement" && i > 0 ? 1 : 0}
                step={tool === "earnings" && i === 1 ? "any" : 1}
                value={inputs[i]}
                onChange={(e) =>
                  setInputs(
                    inputs.map((v, j) => (i === j ? e.target.value : v)),
                  )
                }
              />
            </label>
          ))}
        </div>
      )}
      <output aria-live="polite" className="block font-bold">
        {value === null || !Number.isFinite(value)
          ? t([
              "Enter valid values for each field.",
              "Preencha todos os campos com valores válidos.",
              "Completa los campos con valores válidos.",
            ])
          : new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }).format(
              value,
            ) + suffix}
      </output>
    </section>
  );
}
