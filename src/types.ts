export interface Segment {
  label: string
  value: number
  color: string
}

export interface TextContent {
  type: 'text'
  text: string
}

export interface ChartContent {
  type: 'donut' | 'bar'
  totalLabel: string
  /** Defaults to the sum of the segments. */
  total?: number
  segments: Segment[]
}

/** The type decides which fields a widget has. */
export type Content = TextContent | ChartContent

export type Widget = Content & {
  id: string
  name: string
  /** Removed widgets stay in their category, so they can be added back. */
  visible: boolean
  /** Created by the user, so it can also be deleted permanently. */
  custom?: boolean
  /** Changed by the user, so the saved version replaces the one in the JSON. */
  edited?: boolean
}

export interface Category {
  id: string
  name: string
  /** Short label for the tabs in the Add Widget drawer. */
  tabLabel: string
  widgets: Widget[]
}
