import { Filter } from "lucide-react";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { FUNNEL } from "@/lib/mock/dashboard";
import { cn, formatNumber, formatPercent } from "@/lib/utils";

/** Abaixo desta largura (em % da trilha), o número vai para fora da barra para continuar legível. */
const LARGURA_MINIMA_PARA_NUMERO_DENTRO = 35;

export function PipelineFunnel({ className }: { className?: string }) {
  const topo = FUNNEL[0]?.value || 1;

  return (
    <Card className={cn("flex flex-col", className)}>
      <CardHeader
        title="Funil comercial"
        description="Últimos 30 dias, do lead à reunião realizada."
        icon={<Filter size={16} />}
      />
      <CardBody className="flex flex-1 flex-col">
        <ol className="flex flex-1 flex-col justify-between gap-3">
          {FUNNEL.map((etapa, i) => {
            const doTopo = (etapa.value / topo) * 100;
            const anterior = i > 0 ? FUNNEL[i - 1].value : null;
            const passagem = anterior ? (etapa.value / anterior) * 100 : null;
            const numeroDentro = doTopo >= LARGURA_MINIMA_PARA_NUMERO_DENTRO;
            const numero = formatNumber(etapa.value);
            return (
              <li
                key={etapa.stage}
                className="grid grid-cols-[minmax(88px,140px)_1fr_auto] items-center gap-3"
              >
                <span className="truncate text-[13px] text-ink-soft">{etapa.stage}</span>
                <div className="flex h-7 items-center rounded-md bg-canvas">
                  <div
                    className="flex h-full shrink-0 items-center rounded-md bg-brand-600 px-2"
                    style={{ width: `${Math.max(doTopo, 2)}%` }}
                  >
                    {numeroDentro ? (
                      <span className="text-xs font-semibold tabular-nums text-white">{numero}</span>
                    ) : null}
                  </div>
                  {numeroDentro ? null : (
                    <span className="ml-2 text-xs font-semibold tabular-nums text-ink">{numero}</span>
                  )}
                </div>
                <span
                  className="w-12 text-right text-xs tabular-nums text-muted"
                  title="Passagem da etapa anterior"
                >
                  {passagem === null ? "—" : formatPercent(passagem, 0)}
                </span>
              </li>
            );
          })}
        </ol>
        <p className="mt-4 text-xs text-subtle">
          A porcentagem à direita mostra quantos passaram da etapa anterior.
        </p>
      </CardBody>
    </Card>
  );
}
