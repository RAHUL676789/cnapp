import { createSlice, nanoid, type PayloadAction } from '@reduxjs/toolkit'
import dashboardJson from '../data/dashboard.json'
import type { Category, Content } from '../types'

export interface DashboardState {
  categories: Category[]
}

export const defaultDashboard = dashboardJson as DashboardState

interface NewWidget {
  id: string
  categoryId: string
  name: string
  content: Content
}

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState: defaultDashboard,
  reducers: {
    widgetAdded: {
      prepare: (widget: Omit<NewWidget, 'id'>) => ({
        payload: { ...widget, id: nanoid() },
      }),
      reducer: (state, { payload }: PayloadAction<NewWidget>) => {
        const category = state.categories.find((c) => c.id === payload.categoryId)
        category?.widgets.push({
          ...payload.content,
          id: payload.id,
          name: payload.name,
          visible: true,
          custom: true,
        })
      },
    },
    widgetUpdated: (
      state,
      { payload }: PayloadAction<{ widgetId: string; name: string; content: Content }>,
    ) => {
      for (const category of state.categories) {
        category.widgets = category.widgets.map((widget) =>
          widget.id === payload.widgetId
            ? {
                ...payload.content,
                id: widget.id,
                name: payload.name,
                visible: widget.visible,
                custom: widget.custom,
                edited: true,
              }
            : widget,
        )
      }
    },
    widgetVisibilityChanged: (
      state,
      { payload }: PayloadAction<{ widgetId: string; visible: boolean }>,
    ) => {
      for (const category of state.categories) {
        const widget = category.widgets.find((w) => w.id === payload.widgetId)
        if (widget) widget.visible = payload.visible
      }
    },
    widgetDeleted: (state, { payload: widgetId }: PayloadAction<string>) => {
      for (const category of state.categories) {
        category.widgets = category.widgets.filter((w) => w.id !== widgetId)
      }
    },
    /** Commits the changes made in the Add Widget drawer. */
    dashboardSaved: (_state, { payload }: PayloadAction<DashboardState>) => payload,
    dashboardReset: () => defaultDashboard,
  },
})

export const {
  widgetAdded,
  widgetUpdated,
  widgetVisibilityChanged,
  widgetDeleted,
  dashboardSaved,
  dashboardReset,
} = dashboardSlice.actions

export const dashboardReducer = dashboardSlice.reducer
