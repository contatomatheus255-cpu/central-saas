import { Mail, MessageCircle, Phone, Target } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { NEXT_ACTIONS, type NextAction } from "@/lib/mock/dashboard";

const canais: Record<NextAction["channel"], { label: string; icon: LucideIcon }> = {
  ligacao: { label: "Ligação", icon: Phone },
  whatsapp: { label: "WhatsApp", icon: MessageCircle },
  email: { label: "E-mail", icon: Mail },
};

export function NextActions() {
  return (
    <Card className="flex flex-col">
      <CardHeader
        title="Próximas ações recomendadas"
        description="Quem contatar agora e por quê."
        icon={<Target size={16} className="text-ai-500" />}
      />
      <CardBody className="flex-1 px-2 pb-3 pt-3">
        <ul className="divide-y divide-line">
          {NEXT_ACTIONS.map((acao) => {
            const canal = canais[acao.channel];
            const Icon = canal.icon;
            return (
              <li key={acao.lead} className="flex items-start gap-3 px-3 py-3">
                <span
                  className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-canvas text-ink-soft ring-1 ring-inset ring-line"
                  title={canal.label}
                >
                  <Icon size={15} strokeWidth={1.75} />
                  <span className="sr-only">{canal.label}</span>
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="truncate text-[13px] font-semibold text-ink">{acao.lead}</p>
                    {acao.priority === "alta" ? <Badge variant="brand">Prioridade</Badge> : null}
                  </div>
                  <p className="truncate text-[12px] text-subtle">{acao.company}</p>
                  <p className="mt-1 text-[13px] leading-5 text-muted">{acao.reason}</p>
                </div>
                <span className="shrink-0 pt-0.5 text-[12px] font-medium tabular-nums text-ink-soft">
                  {acao.when}
                </span>
              </li>
            );
          })}
        </ul>
      </CardBody>
    </Card>
  );
}
