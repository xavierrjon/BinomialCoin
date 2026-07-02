import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
  ResponsiveContainer,
} from 'recharts';
import { THEME_COLORS } from '@/constants/theme';

export interface DistributionDataPoint {
  k: number;
  observado?: number;
  teorico?: number;
}

export interface DistributionChartProps {
  data: DistributionDataPoint[];
  showObserved?: boolean;
  showTheoretical?: boolean;
  meanValue?: number;
  height?: number;
}

function ChartTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-navy/10 bg-white px-3 py-2 text-xs shadow-card-hover dark:border-white/10 dark:bg-navy-light">
      <p className="mb-1 font-medium text-navy dark:text-white">k = {label} sucessos</p>
      {payload.map((item: any) => (
        <p key={item.name} style={{ color: item.color }}>
          {item.name}: {(item.value * 100).toFixed(2)}%
        </p>
      ))}
    </div>
  );
}

export function DistributionChart({
  data,
  showObserved = true,
  showTheoretical = false,
  meanValue,
  height = 260,
}: DistributionChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <ComposedChart data={data} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" className="stroke-navy/5 dark:stroke-white/10" />
        <XAxis
          dataKey="k"
          tick={{ fontSize: 11, fill: THEME_COLORS.navy }}
          tickLine={false}
          axisLine={{ stroke: 'rgba(11,30,61,0.1)' }}
        />
        <YAxis
          tick={{ fontSize: 11, fill: THEME_COLORS.navy }}
          tickLine={false}
          axisLine={false}
          tickFormatter={(v) => `${Math.round(v * 100)}%`}
        />
        <Tooltip content={<ChartTooltip />} />
        <Legend wrapperStyle={{ fontSize: 12 }} />
        {showObserved && (
          <Bar
            dataKey="observado"
            name="Simulação (prática)"
            fill={THEME_COLORS.blueMedium}
            radius={[4, 4, 0, 0]}
            animationDuration={600}
          />
        )}
        {showTheoretical && (
          <Line
            type="monotone"
            dataKey="teorico"
            name="Teoria (fórmula)"
            stroke={THEME_COLORS.navy}
            strokeWidth={2.5}
            dot={{ r: 2 }}
            animationDuration={800}
          />
        )}
        {typeof meanValue === 'number' && (
          <ReferenceLine
            x={Math.round(meanValue)}
            stroke={THEME_COLORS.gold}
            strokeDasharray="4 3"
            strokeWidth={2}
            label={{
              value: `média ≈ ${meanValue.toFixed(1)}`,
              position: 'top',
              fontSize: 11,
              fill: THEME_COLORS.blueDark,
            }}
          />
        )}
      </ComposedChart>
    </ResponsiveContainer>
  );
}
