import { Legend, type ChartProps } from './Legend'

export function DonutChart({ segments, sum, total, totalLabel }: ChartProps) {
  return (
    <div className="my-auto flex flex-wrap items-center gap-x-8 gap-y-4">
      <div className="relative size-32">
        {/* The legend next to the chart has the same data as text. */}
        <svg viewBox="0 0 100 100" aria-hidden className="-rotate-90">
          {segments.map(({ label, value, color }, index) => {
            const share = (value / sum) * 100
            const before = segments.slice(0, index).reduce((acc, s) => acc + s.value, 0)
            return (
              <circle
                key={label}
                cx="50"
                cy="50"
                r="41"
                fill="none"
                stroke={color}
                strokeWidth="17"
                pathLength="100"
                strokeDasharray={`${share} ${100 - share}`}
                strokeDashoffset={(-before / sum) * 100}
              />
            )
          })}
        </svg>
        <p className="absolute inset-0 flex flex-col items-center justify-center text-xs leading-tight">
          <span className="text-base font-semibold">{total}</span>
          {totalLabel}
        </p>
      </div>
      <Legend segments={segments} className="space-y-1.5" />
    </div>
  )
}
