import { UsersRound } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { TEAM } from "@/lib/mock/dashboard";
import { formatNumber, formatPercent } from "@/lib/utils";

export function TeamPerformance() {
  return (
    <Card>
      <CardHeader
        title="Desempenho da equipe"
        description="Últimos 30 dias, por pessoa (nomes fictícios)."
        icon={<UsersRound size={16} />}
      />
      <CardBody className="px-0 pb-2">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-[13px]">
            <thead>
              <tr className="border-y border-line bg-surface-muted text-xs font-medium text-subtle">
                <th scope="col" className="px-5 py-2 font-medium">Pessoa</th>
                <th scope="col" className="px-3 py-2 text-right font-medium">Ligações</th>
                <th scope="col" className="px-3 py-2 text-right font-medium">Conversas</th>
                <th scope="col" className="px-3 py-2 text-right font-medium">Reuniões</th>
                <th scope="col" className="px-3 py-2 text-right font-medium">Conversão</th>
                <th scope="col" className="w-48 px-5 py-2 font-medium">Meta do mês</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {TEAM.map((pessoa) => (
                <tr key={pessoa.name} className="transition-colors hover:bg-surface-muted">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2.5">
                      <Avatar name={pessoa.name} size="sm" />
                      <span className="font-medium text-ink">{pessoa.name}</span>
                      <Badge variant={pessoa.role === "Closer" ? "ai" : "neutral"}>{pessoa.role}</Badge>
                    </div>
                  </td>
                  <td className="px-3 py-3 text-right tabular-nums text-ink-soft">{formatNumber(pessoa.calls)}</td>
                  <td className="px-3 py-3 text-right tabular-nums text-ink-soft">{formatNumber(pessoa.conversations)}</td>
                  <td className="px-3 py-3 text-right tabular-nums font-medium text-ink">{formatNumber(pessoa.meetings)}</td>
                  <td className="px-3 py-3 text-right tabular-nums text-ink-soft">{formatPercent(pessoa.conversion)}</td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2.5">
                      <div
                        className="h-1.5 flex-1 overflow-hidden rounded-full bg-canvas ring-1 ring-inset ring-line"
                        role="progressbar"
                        aria-valuenow={pessoa.goal}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={`Meta de ${pessoa.name}`}
                      >
                        <div className="h-full rounded-full bg-brand-600" style={{ width: `${pessoa.goal}%` }} />
                      </div>
                      <span className="w-9 text-right text-[12px] tabular-nums text-muted">{pessoa.goal}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardBody>
    </Card>
  );
}
