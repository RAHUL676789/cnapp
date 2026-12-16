import { X } from 'lucide-react'
import { useId, useLayoutEffect, useRef, type ReactNode } from 'react'

interface DrawerProps {
  title: string
  submitLabel: string
  onSubmit: () => void
  onClose: () => void
  children: ReactNode
}

/** A form in a panel on the right side. The native dialog traps the focus and closes on Escape. */
export function Drawer({ title, submitLabel, onSubmit, onClose, children }: DrawerProps) {
  const titleId = useId()
  const dialogRef = useRef<HTMLDialogElement>(null)

  useLayoutEffect(() => {
    const dialog = dialogRef.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      className="drawer fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-xl bg-white text-slate-900"
    >
      <form
        onSubmit={(event) => {
          event.preventDefault()
          onSubmit()
        }}
        noValidate
        className="flex h-full flex-col"
      >
        <div className="flex items-center justify-between bg-navy px-5 py-3 text-white">
          <h2 id={titleId} className="text-sm font-medium">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            data-tooltip="Close"
            className="rounded p-1 outline-white [--tooltip-gap:16px] hover:bg-white/15"
          >
            <X size={18} aria-hidden />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">{children}</div>

        <div className="flex justify-end gap-2 border-t border-slate-200 px-5 py-3 text-sm font-medium">
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-slate-400 px-5 py-2 hover:bg-slate-50"
          >
            Cancel
          </button>
          <button type="submit" className="rounded-md bg-ink px-5 py-2 text-white hover:bg-navy">
            {submitLabel}
          </button>
        </div>
      </form>
    </dialog>
  )
}
