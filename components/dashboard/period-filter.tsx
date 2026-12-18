"use client";

import { PERIODS, type Period } from "@/lib/mock/dashboard";
import { cn } from "@/lib/utils";

type PeriodFilterProps = {
  value: Period;
  onChange: (period: Period) => void;
};

export function PeriodFilter({ value, onChange }: PeriodFilterProps) {
  return (
    <div
      role="radiogroup"
      aria-label="Período"
      className="inline-flex rounded-lg border border-line bg-surface p-0.5 shadow-card"
    >
      {PERIODS.map((p) => {
        const ativo = p.id === value;
        return (
          <button
            key={p.id}
            type="button"
            role="radio"
            aria-checked={ativo}
            onClick={() => onChange(p.id)}
            className={cn(
              "h-7 rounded-md px-3 text-[13px] font-medium transition-colors",
              ativo ? "bg-brand-50 text-brand-700" : "text-muted hover:text-ink",
            )}
          >
            {p.label}
          </button>
        );
      })}
    </div>
  );
}
