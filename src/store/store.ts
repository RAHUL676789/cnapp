import { configureStore } from '@reduxjs/toolkit'
import { useDispatch, useSelector } from 'react-redux'
import { dashboardReducer } from './dashboardSlice'
import { loadDashboard, saveDashboard } from './storage'

export function createStore() {
  const store = configureStore({
    reducer: { dashboard: dashboardReducer },
    preloadedState: { dashboard: loadDashboard() },
  })
  store.subscribe(() => saveDashboard(store.getState().dashboard))
  return store
}

type Store = ReturnType<typeof createStore>

export const useAppDispatch = useDispatch.withTypes<Store['dispatch']>()
export const useAppSelector = useSelector.withTypes<ReturnType<Store['getState']>>()
