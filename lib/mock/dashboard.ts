/**
 * DADOS DE DEMONSTRAÇÃO.
 * Tudo neste arquivo é fictício: números, nomes de pessoas, empresas e insights.
 * Servem só para mostrar o layout do Dashboard. Nenhum dado real está conectado.
 */

export const DEMO_NOTICE =
  "Todos os números, nomes e insights desta tela são fictícios e servem só para mostrar o layout. Nenhum dado real está conectado.";

export type Period = "hoje" | "7d" | "30d";

export const PERIODS: { id: Period; label: string; comparison: string }[] = [
  { id: "hoje", label: "Hoje", comparison: "vs. ontem" },
  { id: "7d", label: "7 dias", comparison: "vs. 7 dias anteriores" },
  { id: "30d", label: "30 dias", comparison: "vs. 30 dias anteriores" },
];

export type Kpi = {
  id: "leads" | "conversas" | "reunioes" | "conversao";
  label: string;
  hint: string;
  value: number;
  format: "number" | "percent";
  /** Variação em % contra o período anterior. */
  delta: number;
  trend: number[];
};

export const KPIS: Record<Period, Kpi[]> = {
  hoje: [
    { id: "leads", label: "Leads novos", hint: "Entraram no período", value: 23, format: "number", delta: 9.5, trend: [12, 15, 14, 18, 16, 21, 23] },
    { id: "conversas", label: "Conversas qualificadas", hint: "Passaram na qualificação", value: 9, format: "number", delta: 12.5, trend: [5, 7, 6, 8, 7, 8, 9] },
    { id: "reunioes", label: "Reuniões agendadas", hint: "Marcadas no período", value: 4, format: "number", delta: -20, trend: [3, 5, 4, 6, 5, 5, 4] },
    { id: "conversao", label: "Taxa de conversão", hint: "Leads que viraram reunião", value: 17.4, format: "percent", delta: -4.1, trend: [18, 19, 17, 20, 18, 18, 17.4] },
  ],
  "7d": [
    { id: "leads", label: "Leads novos", hint: "Entraram no período", value: 148, format: "number", delta: 14.7, trend: [98, 104, 112, 109, 121, 133, 148] },
    { id: "conversas", label: "Conversas qualificadas", hint: "Passaram na qualificação", value: 57, format: "number", delta: 8.2, trend: [41, 44, 47, 46, 50, 53, 57] },
    { id: "reunioes", label: "Reuniões agendadas", hint: "Marcadas no período", value: 26, format: "number", delta: 18.2, trend: [16, 18, 17, 21, 22, 24, 26] },
    { id: "conversao", label: "Taxa de conversão", hint: "Leads que viraram reunião", value: 17.6, format: "percent", delta: 3.1, trend: [16.1, 16.4, 16.0, 16.9, 17.2, 17.3, 17.6] },
  ],
  "30d": [
    { id: "leads", label: "Leads novos", hint: "Entraram no período", value: 612, format: "number", delta: 6.3, trend: [488, 512, 530, 549, 571, 590, 612] },
    { id: "conversas", label: "Conversas qualificadas", hint: "Passaram na qualificação", value: 231, format: "number", delta: 11.4, trend: [178, 186, 195, 204, 213, 222, 231] },
    { id: "reunioes", label: "Reuniões agendadas", hint: "Marcadas no período", value: 104, format: "number", delta: 9.5, trend: [81, 84, 88, 92, 95, 99, 104] },
    { id: "conversao", label: "Taxa de conversão", hint: "Leads que viraram reunião", value: 17.0, format: "percent", delta: 2.4, trend: [15.8, 16.0, 16.3, 16.4, 16.6, 16.8, 17.0] },
  ],
};

export type InsightKind = "padrao" | "objecao" | "oportunidade" | "alerta";

export type Insight = {
  kind: InsightKind;
  title: string;
  detail: string;
};

export const INSIGHTS: Insight[] = [
  {
    kind: "padrao",
    title: "Melhor janela de ligação: 10h às 11h30",
    detail: "Concentra 38% dos atendimentos da semana, com metade das tentativas.",
  },
  {
    kind: "objecao",
    title: "\"Preciso pensar\" cresceu 22%",
    detail: "Aparece mais depois que o preço é citado antes da qualificação.",
  },
  {
    kind: "oportunidade",
    title: "Leads de webinário respondem 2x mais",
    detail: "Quando o primeiro contato acontece em até 1 hora após o evento.",
  },
  {
    kind: "alerta",
    title: "12 leads quentes parados há 5+ dias",
    detail: "Todos já conversaram, mas nenhum tem reunião nem retorno marcado.",
  },
];

export type NextAction = {
  lead: string;
  company: string;
  reason: string;
  channel: "ligacao" | "whatsapp" | "email";
  when: string;
  priority: "alta" | "media";
};

export const NEXT_ACTIONS: NextAction[] = [
  { lead: "Lead Demo 1", company: "Clínica Aurora (fictícia)", reason: "Retorno combinado para hoje", channel: "ligacao", when: "14:00", priority: "alta" },
  { lead: "Lead Demo 2", company: "Agência Horizonte (fictícia)", reason: "Abriu a proposta 3 vezes ontem", channel: "whatsapp", when: "Agora", priority: "alta" },
  { lead: "Lead Demo 3", company: "Grupo Vértice (fictício)", reason: "Reunião amanhã ainda não confirmada", channel: "whatsapp", when: "Hoje", priority: "media" },
  { lead: "Lead Demo 4", company: "Studio Lumen (fictício)", reason: "2ª tentativa de contato pendente", channel: "ligacao", when: "Hoje", priority: "media" },
  { lead: "Lead Demo 5", company: "Nexo Serviços (fictício)", reason: "Sem resposta há 6 dias no e-mail", channel: "email", when: "Hoje", priority: "media" },
];

export const FUNNEL: { stage: string; value: number }[] = [
  { stage: "Leads", value: 612 },
  { stage: "Contatados", value: 448 },
  { stage: "Conversaram", value: 297 },
  { stage: "Qualificados", value: 231 },
  { stage: "Reuniões", value: 104 },
  { stage: "Reuniões realizadas", value: 78 },
];

export type Activity = {
  who: string;
  action: string;
  target: string;
  when: string;
  kind: "reuniao" | "ligacao" | "mensagem" | "ia" | "qualificacao";
};

export const ACTIVITY: Activity[] = [
  { who: "Camila Rocha", action: "marcou reunião com", target: "Lead Demo 6", when: "há 12 min", kind: "reuniao" },
  { who: "Copiloto IA", action: "sugeriu resposta para", target: "Lead Demo 2", when: "há 25 min", kind: "ia" },
  { who: "Diego Lima", action: "qualificou", target: "Lead Demo 7", when: "há 40 min", kind: "qualificacao" },
  { who: "Renata Alves", action: "ligou para", target: "Lead Demo 8", when: "há 1 h", kind: "ligacao" },
  { who: "Diego Lima", action: "enviou mensagem para", target: "Lead Demo 9", when: "há 2 h", kind: "mensagem" },
];

export type TeamMember = {
  name: string;
  role: "SDR" | "Closer";
  calls: number;
  conversations: number;
  meetings: number;
  conversion: number;
  /** Progresso da meta de reuniões, de 0 a 100. */
  goal: number;
};

export const TEAM: TeamMember[] = [
  { name: "Camila Rocha", role: "SDR", calls: 214, conversations: 71, meetings: 32, conversion: 19.4, goal: 91 },
  { name: "Diego Lima", role: "SDR", calls: 198, conversations: 64, meetings: 27, conversion: 16.8, goal: 77 },
  { name: "Renata Alves", role: "SDR", calls: 176, conversations: 55, meetings: 24, conversion: 17.1, goal: 69 },
  { name: "Thiago Souza", role: "Closer", calls: 62, conversations: 41, meetings: 21, conversion: 38.2, goal: 84 },
];
