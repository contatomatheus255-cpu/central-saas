import { Menu } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

type HeaderProps = {
  onOpenMenu: () => void;
};

/** Cabeçalho enxuto: só o que funciona hoje (menu no celular e identificação do usuário). */
export function Header({ onOpenMenu }: HeaderProps) {
  return (
    <header className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b border-line bg-surface/85 px-4 backdrop-blur supports-[backdrop-filter]:bg-surface/75 sm:px-6">
      <Button
        variant="ghost"
        size="icon"
        className="-ml-1.5 lg:hidden"
        onClick={onOpenMenu}
        aria-label="Abrir menu"
      >
        <Menu size={18} />
      </Button>

      <p className="text-[13px] font-medium text-ink-soft lg:hidden">Central</p>

      <div className="ml-auto flex items-center gap-2.5">
        <Avatar name="Usuário Demo" />
        <div className="hidden leading-tight sm:block">
          <p className="text-[13px] font-medium text-ink">Usuário demo</p>
          <p className="text-xs text-subtle">Gestor comercial</p>
        </div>
      </div>
    </header>
  );
}
