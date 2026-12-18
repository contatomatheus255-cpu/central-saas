"use client";

import { useEffect, useState, type ReactNode } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Header } from "./header";
import { Sidebar } from "./sidebar";

/** Moldura da plataforma: menu lateral fixo no computador, gaveta no tablet e no celular. */
export function AppShell({ children }: { children: ReactNode }) {
  const [menuAberto, setMenuAberto] = useState(false);

  // fecha a gaveta com Esc e trava a rolagem da página enquanto ela está aberta
  useEffect(() => {
    if (!menuAberto) return;
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuAberto(false);
    };
    document.addEventListener("keydown", aoTeclar);
    const overflowAntes = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", aoTeclar);
      document.body.style.overflow = overflowAntes;
    };
  }, [menuAberto]);

  return (
    <div className="min-h-screen">
      {/* computador */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 border-r border-line bg-surface-muted lg:block">
        <Sidebar />
      </aside>

      {/* tablet e celular */}
      <div
        className={cn(
          "fixed inset-0 z-40 lg:hidden",
          menuAberto ? "pointer-events-auto" : "pointer-events-none",
        )}
        aria-hidden={!menuAberto}
      >
        <div
          className={cn(
            "absolute inset-0 bg-ink/20 transition-opacity",
            menuAberto ? "opacity-100" : "opacity-0",
          )}
          onClick={() => setMenuAberto(false)}
        />
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          inert={!menuAberto}
          className={cn(
            "absolute inset-y-0 left-0 w-72 max-w-[85vw] border-r border-line bg-surface-muted shadow-pop transition-transform duration-200",
            menuAberto ? "translate-x-0" : "-translate-x-full",
          )}
        >
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-2 top-2.5"
            onClick={() => setMenuAberto(false)}
            aria-label="Fechar menu"
          >
            <X size={18} />
          </Button>
          <Sidebar onNavigate={() => setMenuAberto(false)} />
        </aside>
      </div>

      <div className="lg:pl-60">
        <Header onOpenMenu={() => setMenuAberto(true)} />
        <main className="mx-auto w-full max-w-[1400px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
