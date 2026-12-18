import { CalendarCheck, CheckCircle2, MessageSquare, Phone, Sparkles, Activity as ActivityIcon } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { ACTIVITY, type Activity } from "@/lib/mock/dashboard";
import { cn } from "@/lib/utils";

const tipos: Record<Activity["kind"], { icon: LucideIcon; tone: string }> = {
  reuniao: { icon: CalendarCheck, tone: "bg-brand-50 text-brand-700" },
  ligacao: { icon: Phone, tone: "bg-canvas text-ink-soft" },
  mensagem: { icon: MessageSquare, tone: "bg-canvas text-ink-soft" },
  qualificacao: { icon: CheckCircle2, tone: "bg-up-50 text-up" },
  ia: { icon: Sparkles, tone: "bg-ai-50 text-ai-600" },
};

export function ActivityFeed({ className }: { className?: string }) {
  return (
    <Card className={cn("flex flex-col", className)}>
      <CardHeader
        title="Atividade recente"
        description="O que a equipe e a IA fizeram nas últimas horas."
        icon={<ActivityIcon size={16} />}
      />
      <CardBody className="flex-1">
        <ol className="relative space-y-4 before:absolute before:bottom-2 before:left-[13px] before:top-2 before:w-px before:bg-line">
          {ACTIVITY.map((item, i) => {
            const tipo = tipos[item.kind];
            const Icon = tipo.icon;
            return (
              <li key={i} className="relative flex items-start gap-3">
                <span
                  className={cn(
                    "relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ring-4 ring-surface",
                    tipo.tone,
                  )}
                >
                  <Icon size={13} strokeWidth={2} />
                </span>
                <div className="min-w-0 pt-0.5">
                  <p className="text-[13px] leading-5 text-ink-soft">
                    <span className="font-semibold text-ink">{item.who}</span> {item.action}{" "}
                    <span className="font-medium text-ink">{item.target}</span>
                  </p>
                  <p className="text-xs text-subtle">{item.when}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </CardBody>
    </Card>
  );
}
