import { FlaskConical } from "lucide-react";
import { DEMO_NOTICE } from "@/lib/mock/dashboard";

export function DemoBanner() {
  return (
    <div
      role="note"
      className="flex items-start gap-3 rounded-card border border-warn/20 bg-warn-50 px-4 py-3 text-[13px] leading-5 text-warn"
    >
      <FlaskConical size={16} className="mt-0.5 shrink-0" />
      <p>
        <span className="font-semibold">Modo demonstração.</span> {DEMO_NOTICE}
      </p>
    </div>
  );
}
