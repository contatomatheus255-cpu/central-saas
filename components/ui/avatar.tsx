import { cn } from "@/lib/utils";

const tons = [
  "bg-brand-50 text-brand-700",
  "bg-ai-50 text-ai-700",
  "bg-up-50 text-up",
  "bg-warn-50 text-warn",
  "bg-canvas text-ink-soft",
];

function iniciais(nome: string): string {
  const partes = nome.trim().split(/\s+/);
  const primeira = partes[0]?.[0] ?? "";
  const ultima = partes.length > 1 ? partes[partes.length - 1][0] : "";
  return (primeira + ultima).toUpperCase();
}

function tomDe(nome: string): string {
  let soma = 0;
  for (const letra of nome) soma += letra.charCodeAt(0);
  return tons[soma % tons.length];
}

type AvatarProps = {
  name: string;
  size?: "sm" | "md";
  className?: string;
};

export function Avatar({ name, size = "md", className }: AvatarProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 select-none items-center justify-center rounded-full font-semibold ring-1 ring-inset ring-black/5",
        size === "sm" ? "h-7 w-7 text-xs" : "h-8 w-8 text-xs",
        tomDe(name),
        className,
      )}
    >
      {iniciais(name)}
    </span>
  );
}
