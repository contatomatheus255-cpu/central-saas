import { cn } from "@/lib/utils";

type SparklineProps = {
  data: number[];
  className?: string;
  /** Classe de cor do traço, ex.: "text-brand-600". */
  tone?: string;
};

/** Mini gráfico de tendência em SVG puro, sem biblioteca. */
export function Sparkline({ data, className, tone = "text-brand-600" }: SparklineProps) {
  if (data.length < 2) return null;

  const largura = 100;
  const altura = 32;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const faixa = max - min || 1;
  const passo = largura / (data.length - 1);

  const pontos = data.map((valor, i) => {
    const x = i * passo;
    const y = altura - 2 - ((valor - min) / faixa) * (altura - 4);
    return [x, y] as const;
  });

  const linha = pontos.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const area = `${linha} L${largura} ${altura} L0 ${altura} Z`;

  return (
    <svg
      viewBox={`0 0 ${largura} ${altura}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      className={cn("h-8 w-full overflow-visible", tone, className)}
    >
      <path d={area} fill="currentColor" opacity={0.08} />
      <path
        d={linha}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
