import { Clock, Plus, RefreshCw } from 'lucide-react'
import { OptionsMenu } from './OptionsMenu'
import { toolbarButton } from './toolbarButton'

export function Toolbar({ onAddWidget }: { onAddWidget: () => void }) {
  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <h1 className="text-lg font-semibold">CNAPP Dashboard</h1>
      <div className="flex flex-wrap gap-1.5 sm:gap-2">
        <button type="button" onClick={onAddWidget} className={toolbarButton}>
          Add Widget <Plus size={14} aria-hidden />
        </button>
        {/* Refresh and the time range need live data, so they are disabled. */}
        <button
          type="button"
          disabled
          aria-label="Refresh"
          data-tooltip="Refresh (not available)"
          className={toolbarButton}
        >
          <RefreshCw size={14} aria-hidden />
        </button>
        <OptionsMenu />
        <button
          type="button"
          disabled
          data-tooltip="Not available with sample data"
          className={toolbarButton}
        >
          <Clock size={14} aria-hidden className="max-sm:hidden" /> Last 2 days
        </button>
      </div>
    </div>
  )
}
