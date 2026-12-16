import type { Segment } from '../types'

export interface ChartProps {
  segments: Segment[]
  /** Sum of the segment values. Gives each segment its share of the chart. */
  sum: number
  /** Headline number. It can differ from the sum. */
  total: number
  totalLabel: string
}

export function Legend({ segments, className }: { segments: Segment[]; className: string }) {
  return (
    <ul className={`max-w-full min-w-0 text-xs text-slate-700 ${className}`}>
      {segments.map(({ label, value, color }) => (
        <li key={label} className="flex items-center gap-2">
          <span className="size-2.5 shrink-0 rounded-sm" style={{ background: color }} />
          <span className="min-w-0 break-words">
            {label} ({value})
          </span>
        </li>
      ))}
    </ul>
  )
}
