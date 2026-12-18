import { AlertTriangle, Lightbulb, MessageSquareWarning, Sparkles, TrendingUp } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { INSIGHTS, type InsightKind } from "@/lib/mock/dashboard";
import { cn } from "@/lib/utils";

const tipos: Record<InsightKind, { label: string; icon: LucideIcon }> = {
  padrao: { label: "Padrão", icon: TrendingUp },
  objecao: { label: "Objeção", icon: MessageSquareWarning },
  oportunidade: { label: "Oportunidade", icon: Lightbulb },
  alerta: { label: "Atenção", icon: AlertTriangle },
};

export function AiInsights({ className }: { className?: string }) {
  return (
    <Card className={cn("relative flex flex-col overflow-hidden", className)}>
      {/* faixa violeta: identifica a área de IA */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 bg-linear-to-r from-ai-500 via-ai-500/60 to-brand-500/40" />
      <CardHeader
        title="Insights da IA"
        description="Padrões que a inteligência encontrou nas conversas e atividades."
        icon={<Sparkles size={16} className="text-ai-500" />}
      />
      <CardBody className="flex flex-1 flex-col">
        <ul className="grid flex-1 auto-rows-fr gap-3 sm:grid-cols-2">
          {INSIGHTS.map((insight) => {
            const tipo = tipos[insight.kind];
            const Icon = tipo.icon;
            return (
              <li
                key={insight.title}
                className="rounded-lg border border-ai-100 bg-ai-50/50 p-3.5"
              >
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-md bg-surface text-ai-600 ring-1 ring-inset ring-ai-100">
                    <Icon size={13} strokeWidth={2} />
                  </span>
                  <Badge variant="ai">{tipo.label}</Badge>
                </div>
                <p className="mt-2.5 text-[13px] font-semibold leading-5 text-ink">{insight.title}</p>
                <p className="mt-1 text-[13px] leading-5 text-muted">{insight.detail}</p>
              </li>
            );
          })}
        </ul>
        <p className="mt-3 text-xs text-subtle">
          Exemplos ilustrativos. A análise real com IA chega com o módulo Copiloto.
        </p>
      </CardBody>
    </Card>
  );
}
