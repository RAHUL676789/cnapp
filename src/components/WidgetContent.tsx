import { ChartNoAxesCombined } from 'lucide-react'
import type { Widget } from '../types'
import { DonutChart } from './DonutChart'
import { StackedBar } from './StackedBar'

export function WidgetContent({ widget }: { widget: Widget }) {
  if (widget.type === 'text') {
    return (
      <p className="text-sm leading-relaxed break-words whitespace-pre-line text-slate-600">
        {widget.text}
      </p>
    )
  }

  const sum = widget.segments.reduce((total, segment) => total + segment.value, 0)

  if (sum === 0) {
    return (
      <div className="m-auto text-center text-xs text-slate-600">
        <ChartNoAxesCombined
          size={36}
          strokeWidth={1}
          aria-hidden
          className="mx-auto mb-2 text-slate-400"
        />
        No graph data available!
      </div>
    )
  }

  const Chart = widget.type === 'donut' ? DonutChart : StackedBar
  return (
    <Chart
      segments={widget.segments}
      sum={sum}
      total={widget.total ?? sum}
      totalLabel={widget.totalLabel}
    />
  )
}
