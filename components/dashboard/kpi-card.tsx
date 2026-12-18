import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Sparkline } from "@/components/ui/sparkline";
import type { Kpi } from "@/lib/mock/dashboard";
import { cn, formatNumber, formatPercent } from "@/lib/utils";

type KpiCardProps = {
  kpi: Kpi;
  comparison: string;
};

export function KpiCard({ kpi, comparison }: KpiCardProps) {
  const subiu = kpi.delta >= 0;
  const Seta = subiu ? ArrowUpRight : ArrowDownRight;
  const valor = kpi.format === "percent" ? formatPercent(kpi.value) : formatNumber(kpi.value);

  return (
    <Card className="flex flex-col gap-3 p-5">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[13px] font-medium text-muted">{kpi.label}</p>
          <p className="mt-0.5 truncate text-xs text-subtle">{kpi.hint}</p>
        </div>
        <span
          className={cn(
            "inline-flex shrink-0 items-center gap-0.5 rounded-full px-1.5 py-0.5 text-xs font-semibold tabular-nums",
            subiu ? "bg-up-50 text-up" : "bg-down-50 text-down",
          )}
        >
          <Seta size={12} strokeWidth={2.25} />
          {formatPercent(Math.abs(kpi.delta))}
        </span>
      </div>

      <p className="text-[28px] font-semibold leading-none tracking-tight text-ink tabular-nums">
        {valor}
      </p>

      <div>
        <Sparkline data={kpi.trend} tone={subiu ? "text-brand-600" : "text-down"} />
        <p className="mt-1.5 text-xs text-subtle">{comparison}</p>
      </div>
    </Card>
  );
}
