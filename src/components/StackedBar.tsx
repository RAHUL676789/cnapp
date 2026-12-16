import { Legend, type ChartProps } from './Legend'

export function StackedBar({ segments, sum, total, totalLabel }: ChartProps) {
  return (
    <div>
      <p className="mb-3 text-xs text-slate-600">
        <span className="mr-1 text-base font-semibold text-slate-900">{total}</span>
        {totalLabel}
      </p>
      {/* The legend below the bar has the same data as text. */}
      <div aria-hidden className="mb-4 flex h-3 overflow-hidden rounded-full">
        {segments.map(({ label, value, color }) => (
          <div key={label} style={{ width: `${(value / sum) * 100}%`, background: color }} />
        ))}
      </div>
      <Legend segments={segments} className="grid grid-cols-2 gap-x-4 gap-y-2" />
    </div>
  )
}
