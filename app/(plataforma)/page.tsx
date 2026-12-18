import type { Metadata } from "next";
import { ActivityFeed } from "@/components/dashboard/activity-feed";
import { AiInsights } from "@/components/dashboard/ai-insights";
import { DemoBanner } from "@/components/dashboard/demo-banner";
import { KpiSection } from "@/components/dashboard/kpi-section";
import { NextActions } from "@/components/dashboard/next-actions";
import { PipelineFunnel } from "@/components/dashboard/pipeline-funnel";
import { TeamPerformance } from "@/components/dashboard/team-performance";

export const metadata: Metadata = {
  title: "Visão geral",
};

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <DemoBanner />
      <KpiSection />

      {/* os cards de cada linha ficam com a mesma altura (os itens do grid esticam) */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <AiInsights className="xl:col-span-2" />
        <NextActions />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <PipelineFunnel className="xl:col-span-2" />
        <ActivityFeed />
      </div>

      <TeamPerformance />
    </div>
  );
}
