import { EllipsisVertical, RotateCcw } from 'lucide-react'
import { useRef, useState } from 'react'
import { dashboardReset } from '../store/dashboardSlice'
import { useAppDispatch } from '../store/store'
import { toolbarButton } from './toolbarButton'

export function OptionsMenu() {
  const dispatch = useAppDispatch()
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)

  function close() {
    setOpen(false)
    toggleRef.current?.focus()
  }

  function handleReset() {
    if (window.confirm('Reset the dashboard? Widgets that you created will be deleted.')) {
      dispatch(dashboardReset())
    }
    close()
  }

  return (
    // The handlers only catch events that bubble up from the buttons.
    // oxlint-disable-next-line jsx-a11y/no-static-element-interactions
    <div
      className="relative"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) close()
      }}
    >
      <button
        ref={toggleRef}
        type="button"
        aria-label="More options"
        data-tooltip="More options"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className={toolbarButton}
      >
        <EllipsisVertical size={14} aria-hidden />
      </button>
      {open && (
        <button
          type="button"
          onClick={handleReset}
          className="absolute top-full left-0 z-10 mt-1 flex items-center gap-2 rounded-md border border-slate-200 bg-white px-4 py-2.5 text-xs whitespace-nowrap shadow-lg hover:bg-slate-50 sm:right-0 sm:left-auto"
        >
          <RotateCcw size={14} aria-hidden /> Reset dashboard
        </button>
      )}
    </div>
  )
}
