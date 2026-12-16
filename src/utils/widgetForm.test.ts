import { describe, expect, it } from 'vitest'
import { createSegmentRow, emptyWidgetForm, parseWidgetForm, type WidgetForm } from './widgetForm'

function chartForm(...rows: [label: string, value: string][]): WidgetForm {
  const segments = rows.map(([label, value], i) => ({ ...createSegmentRow(i), label, value }))
  return { ...emptyWidgetForm, name: 'Pods', type: 'bar', segments }
}

describe('parseWidgetForm', () => {
  it('ignores empty segment rows', () => {
    expect(
      parseWidgetForm(chartForm(['Running', '6'], ['', '']), { takenNames: [] }),
    ).toMatchObject({
      name: 'Pods',
      content: { type: 'bar', segments: [{ label: 'Running', value: 6 }] },
    })
  })

  it.each([
    ['no segments', chartForm(['', '']), 'at least one segment'],
    ['a missing label', chartForm(['', '5']), 'label and a whole number'],
    ['a negative value', chartForm(['A', '-5']), 'label and a whole number'],
    ['a decimal value', chartForm(['A', '1.5']), 'label and a whole number'],
    ['text as a value', chartForm(['A', 'abc']), 'label and a whole number'],
    ['duplicate labels', chartForm(['A', '1'], ['a', '2']), 'different label'],
    ['only zero values', chartForm(['A', '0']), 'above 0'],
  ])('rejects %s', (_case, form, message) => {
    expect(parseWidgetForm(form, { takenNames: [] }).error).toContain(message)
  })
})
