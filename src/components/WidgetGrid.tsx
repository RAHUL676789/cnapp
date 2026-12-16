import { useId, type ReactNode, type Ref } from 'react'

interface WidgetGridProps {
  title: string
  headingRef?: Ref<HTMLHeadingElement>
  children: ReactNode
}

export function WidgetGrid({ title, headingRef, children }: WidgetGridProps) {
  const headingId = useId()

  return (
    <section aria-labelledby={headingId} className="mb-6">
      <h2
        ref={headingRef}
        id={headingId}
        tabIndex={-1}
        className="mb-2 w-fit text-sm font-semibold"
      >
        {title}
      </h2>
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">{children}</ul>
    </section>
  )
}
