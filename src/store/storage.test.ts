import { describe, expect, it } from 'vitest'
import {
  dashboardReducer,
  defaultDashboard,
  widgetAdded,
  widgetVisibilityChanged,
} from './dashboardSlice'
import { loadDashboard, saveDashboard } from './storage'

const KEY = 'cnapp-dashboard:v4'

describe('storage', () => {
  it('restores removed widgets and custom widgets', () => {
    let dashboard = dashboardReducer(
      defaultDashboard,
      widgetVisibilityChanged({ widgetId: 'cloud-accounts', visible: false }),
    )
    dashboard = dashboardReducer(
      dashboard,
      widgetAdded({
        categoryId: 'cwpp',
        name: 'Pod Restarts',
        content: { type: 'text', text: '7 today' },
      }),
    )
    dashboard = dashboardReducer(
      dashboard,
      widgetAdded({
        categoryId: 'cspm',
        name: 'Regions',
        content: {
          type: 'donut',
          totalLabel: 'Total',
          segments: [{ label: 'India', value: 3, color: '#5578ff' }],
        },
      }),
    )
    saveDashboard(dashboard)
    expect(loadDashboard()).toEqual(dashboard)
  })

  it('shows widgets that are added to the JSON after the user saved changes', () => {
    saveDashboard(
      dashboardReducer(
        defaultDashboard,
        widgetVisibilityChanged({ widgetId: 'cloud-accounts', visible: false }),
      ),
    )
    const [first, ...rest] = defaultDashboard.categories
    const added = { id: 'new', name: 'New', visible: true, type: 'text' as const, text: 'New' }
    const edited = { categories: [{ ...first, widgets: [...first.widgets, added] }, ...rest] }

    const { widgets } = loadDashboard(edited).categories[0]
    expect(widgets).toContainEqual(added)
    expect(widgets[0]).toMatchObject({ id: 'cloud-accounts', visible: false })
  })

  it.each([
    '{broken',
    'null',
    '[]',
    '5',
    '{"visibility":null,"customWidgets":{}}',
    '{"visibility":{"cloud-accounts":"no"},"customWidgets":[null,5,{"categoryId":"cspm"}]}',
    '{"customWidgets":[{"categoryId":"cspm","widget":{"id":"x","name":"X","visible":true,"type":"donut","totalLabel":"T","segments":[null]}}]}',
  ])('ignores corrupt saved data: %s', (value) => {
    localStorage.setItem(KEY, value)
    expect(loadDashboard()).toEqual(defaultDashboard)
  })
})
