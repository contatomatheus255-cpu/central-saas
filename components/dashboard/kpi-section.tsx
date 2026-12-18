"use client";

import { useState } from "react";
import { KPIS, PERIODS, type Period } from "@/lib/mock/dashboard";
import { KpiCard } from "./kpi-card";
import { PeriodFilter } from "./period-filter";

/** Cabeçalho da página + 4 indicadores. O filtro troca entre os conjuntos de dados de demonstração. */
export function KpiSection() {
  const [periodo, setPeriodo] = useState<Period>("7d");
  const comparacao = PERIODS.find((p) => p.id === periodo)?.comparison ?? "";

  return (
    <section aria-labelledby="titulo-visao-geral" className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h1 id="titulo-visao-geral" className="text-xl font-semibold tracking-tight text-ink">
              Visão geral
            </h1>
          </div>
          <p className="mt-1 text-sm text-muted">
            Resumo da operação comercial e o que a inteligência encontrou.
          </p>
        </div>
        <PeriodFilter value={periodo} onChange={setPeriodo} />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {KPIS[periodo].map((kpi) => (
          <KpiCard key={kpi.id} kpi={kpi} comparison={comparacao} />
        ))}
      </div>
    </section>
  );
}
