import type { LucideIcon } from "lucide-react";
import {
  BookOpen,
  CalendarCheck,
  ChartColumn,
  GraduationCap,
  LayoutDashboard,
  ListChecks,
  Settings,
  Sparkles,
  Users,
  UsersRound,
} from "lucide-react";

export type NavItem = {
  label: string;
  icon: LucideIcon;
  /** Só itens com href estão prontos. Sem href = "Em breve". */
  href?: string;
  /** Destaque violeta para módulos de inteligência artificial. */
  ai?: boolean;
  description: string;
};

export type NavSection = {
  title?: string;
  items: NavItem[];
};

/** Lista única do menu lateral. Para liberar um módulo, basta preencher o href. */
export const NAV_SECTIONS: NavSection[] = [
  {
    items: [
      {
        label: "Visão geral",
        icon: LayoutDashboard,
        href: "/",
        description: "Indicadores e inteligência da operação",
      },
    ],
  },
  {
    title: "Inteligência",
    items: [
      { label: "Copiloto", icon: Sparkles, ai: true, description: "Respostas e próximos passos para cada lead" },
      { label: "Treinamento", icon: GraduationCap, ai: true, description: "Simulação de ligações com feedback" },
      { label: "Playbooks", icon: BookOpen, description: "Especialistas, mensagens e roteiros" },
    ],
  },
  {
    title: "CRM",
    items: [
      { label: "Leads", icon: Users, description: "Base de leads e histórico" },
      { label: "Reuniões", icon: CalendarCheck, description: "Agenda e resultado das reuniões" },
      { label: "Atividades", icon: ListChecks, description: "Ligações, mensagens e fila do dia" },
    ],
  },
  {
    title: "Gestão",
    items: [
      { label: "Relatórios", icon: ChartColumn, description: "Desempenho por período e pessoa" },
      { label: "Equipe", icon: UsersRound, description: "SDRs, closers e gestores" },
      { label: "Configurações", icon: Settings, description: "Empresa, metas e integrações" },
    ],
  },
];
