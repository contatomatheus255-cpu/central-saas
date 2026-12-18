import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const variants = {
  neutral: "bg-canvas text-ink-soft ring-line",
  brand: "bg-brand-50 text-brand-700 ring-brand-100",
  ai: "bg-ai-50 text-ai-700 ring-ai-100",
  up: "bg-up-50 text-up ring-up/15",
  down: "bg-down-50 text-down ring-down/15",
  warn: "bg-warn-50 text-warn ring-warn/20",
  soon: "bg-canvas text-subtle ring-line",
  demo: "bg-warn-50 text-warn ring-warn/20",
} as const;

export type BadgeVariant = keyof typeof variants;

type BadgeProps = ComponentProps<"span"> & { variant?: BadgeVariant };

export function Badge({ variant = "neutral", className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-medium leading-4 ring-1 ring-inset",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}

/** Selo padrão para identificar qualquer dado fictício. */
export function DemoBadge({ className }: { className?: string }) {
  return (
    <Badge variant="demo" className={className} title="Dados fictícios de demonstração">
      Demo
    </Badge>
  );
}

/** Selo padrão para módulos que ainda não existem. */
export function SoonBadge({ className }: { className?: string }) {
  return (
    <Badge variant="soon" className={className}>
      Em breve
    </Badge>
  );
}
