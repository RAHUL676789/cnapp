import type { Content, Widget } from '../types'

export interface SegmentRow {
  id: string
  label: string
  /** Text from the input. parseWidgetForm turns it into a number. */
  value: string
  color: string
}

export interface WidgetForm {
  name: string
  type: Content['type']
  text: string
  segments: SegmentRow[]
  totalLabel: string
  total?: number
}

const COLORS = ['#5578ff', '#1aa75c', '#fbd02f', '#b91414', '#ee9336', '#7c5cd6']

export function createSegmentRow(index: number): SegmentRow {
  return { id: String(index), label: '', value: '', color: COLORS[index % COLORS.length] }
}

export const emptyWidgetForm: WidgetForm = {
  name: '',
  type: 'text',
  text: '',
  segments: [createSegmentRow(0), createSegmentRow(1)],
  totalLabel: 'Total',
}

/** Fills the form with the values of an existing widget. */
export function toWidgetForm(widget: Widget): WidgetForm {
  const { name, type } = widget
  if (type === 'text') return { ...emptyWidgetForm, name, type, text: widget.text }

  const segments = widget.segments.map(({ label, value, color }, index) => ({
    id: String(index),
    label,
    value: String(value),
    color,
  }))
  return {
    ...emptyWidgetForm,
    name,
    type,
    segments: segments.length > 0 ? segments : emptyWidgetForm.segments,
    totalLabel: widget.totalLabel,
    total: widget.total,
  }
}

const isRowFilled = (row: SegmentRow) => Boolean(row.label.trim() || row.value.trim())

export function isWidgetFormEmpty({ name, type, text, segments }: WidgetForm) {
  return type === 'text' && !name.trim() && !text.trim() && !segments.some(isRowFilled)
}

interface ParseOptions {
  /** Names of the other widgets in the category. */
  takenNames: string[]
  allowNoSegments?: boolean
}

type ParseResult = { error: string } | { error?: undefined; name: string; content: Content }

/** Validates the form and returns the widget content or an error message. */
export function parseWidgetForm(
  form: WidgetForm,
  { takenNames, allowNoSegments = false }: ParseOptions,
): ParseResult {
  const name = form.name.trim()
  if (!name) return { error: 'Enter a widget name.' }
  if (takenNames.some((taken) => taken.toLowerCase() === name.toLowerCase())) {
    return { error: 'This category already has a widget with this name.' }
  }

  if (form.type === 'text') {
    const text = form.text.trim()
    return text ? { name, content: { type: 'text', text } } : { error: 'Enter the widget text.' }
  }

  const rows = form.segments.filter(isRowFilled)
  if (rows.length === 0 && !allowNoSegments) return { error: 'Add at least one segment.' }
  // /^\d{1,9}$/ allows whole numbers only, without a sign or an exponent.
  if (rows.some((row) => !row.label.trim() || !/^\d{1,9}$/.test(row.value.trim()))) {
    return { error: 'Give each segment a label and a whole number of up to 9 digits.' }
  }

  const segments = rows.map(({ label, value, color }) => ({
    label: label.trim(),
    value: Number(value),
    color,
  }))
  if (new Set(segments.map((s) => s.label.toLowerCase())).size < segments.length) {
    return { error: 'Give each segment a different label.' }
  }
  if (segments.length > 0 && segments.every((segment) => segment.value === 0)) {
    return { error: 'Give at least one segment a value above 0.' }
  }
  return {
    name,
    content: { type: form.type, totalLabel: form.totalLabel, total: form.total, segments },
  }
}
