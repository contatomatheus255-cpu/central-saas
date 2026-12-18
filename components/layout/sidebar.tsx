"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Building2, ChevronRight } from "lucide-react";
import { LogoMark } from "@/components/ui/logo-mark";
import { cn } from "@/lib/utils";
import { NAV_SECTIONS, type NavItem } from "./nav-items";

type SidebarProps = {
  /** Chamado ao clicar num link (fecha a gaveta no celular). */
  onNavigate?: () => void;
};

// módulos prontos (com endereço) ficam no menu; os outros entram só na lista "Próximos módulos"
const PRONTOS = NAV_SECTIONS.flatMap((s) => s.items).filter((item) => item.href);
const PROXIMOS = NAV_SECTIONS.map((s) => ({
  title: s.title,
  items: s.items.filter((item) => !item.href),
})).filter((s) => s.items.length > 0);
const TOTAL_PROXIMOS = PROXIMOS.reduce((n, s) => n + s.items.length, 0);

export function Sidebar({ onNavigate }: SidebarProps) {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col">
      {/* marca */}
      <div className="flex h-14 items-center gap-2.5 px-4">
        <LogoMark />
        <span className="text-[15px] font-semibold tracking-tight text-ink">Central</span>
      </div>

      {/* empresa atual (só informativo nesta etapa) */}
      <div className="px-3">
        <div className="flex items-center gap-2.5 rounded-lg border border-line bg-surface px-2.5 py-2 shadow-card">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-canvas text-muted">
            <Building2 size={15} strokeWidth={1.75} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[13px] font-medium text-ink">Empresa demo</span>
            <span className="block truncate text-xs text-subtle">Ambiente de demonstração</span>
          </span>
        </div>
      </div>

      <nav aria-label="Menu principal" className="mt-4 flex-1 overflow-y-auto px-3 pb-4">
        <ul className="space-y-0.5">
          {PRONTOS.map((item) => (
            <li key={item.label}>
              <NavLink item={item} active={item.href === pathname} onNavigate={onNavigate} />
            </li>
          ))}
        </ul>

        {/* módulos que ainda não existem: só os nomes, sem clique */}
        {TOTAL_PROXIMOS > 0 ? (
          <details className="group mt-6">
            <summary className="flex h-8 cursor-pointer list-none items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium text-subtle hover:bg-canvas hover:text-ink-soft [&::-webkit-details-marker]:hidden">
              <ChevronRight size={14} className="transition-transform group-open:rotate-90" />
              Próximos módulos
              <span className="ml-auto tabular-nums">{TOTAL_PROXIMOS}</span>
            </summary>
            <div className="mt-1 space-y-3 px-2.5 pb-1 pt-1">
              {PROXIMOS.map((secao) => (
                <div key={secao.title}>
                  <p className="text-xs font-medium text-subtle">{secao.title}</p>
                  <p className="mt-0.5 text-[13px] leading-5 text-muted">
                    {secao.items.map((item) => item.label).join(" · ")}
                  </p>
                </div>
              ))}
              <p className="text-xs text-subtle">Ainda não disponíveis.</p>
            </div>
          </details>
        ) : null}
      </nav>
    </div>
  );
}

function NavLink({
  item,
  active,
  onNavigate,
}: {
  item: NavItem;
  active: boolean;
  onNavigate?: () => void;
}) {
  const Icon = item.icon;
  return (
    <Link
      href={item.href ?? "/"}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex h-8 items-center gap-2.5 rounded-lg px-2.5 text-[13px] font-medium transition-colors",
        active ? "bg-brand-50 text-brand-700" : "text-ink-soft hover:bg-canvas hover:text-ink",
      )}
    >
      <Icon size={16} strokeWidth={1.75} className="shrink-0" />
      <span className="flex-1 truncate">{item.label}</span>
    </Link>
  );
}
