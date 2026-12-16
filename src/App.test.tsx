import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Provider } from 'react-redux'
import { describe, expect, it, vi } from 'vitest'
import { App } from './App'
import { createStore } from './store/store'

function renderApp() {
  const view = render(
    <Provider store={createStore()}>
      <App />
    </Provider>,
  )
  return { user: userEvent.setup(), ...view }
}

const section = (name: string) => within(screen.getByRole('region', { name }))
const drawer = () => within(screen.getByRole('dialog'))
const button = (name: string) => screen.getByRole('button', { name })

describe('dashboard', () => {
  it('builds the categories and widgets from the JSON', () => {
    renderApp()
    expect(section('CSPM Executive Dashboard').getByText('Cloud Accounts')).toBeVisible()
    expect(section('CWPP Dashboard').getByText('Workload Alerts')).toBeVisible()
    expect(screen.queryByText('SLA Breaches')).not.toBeInTheDocument()
  })

  it('adds a new widget to the category that was clicked', async () => {
    const { user } = renderApp()
    await user.click(button('Add widget to CWPP Dashboard'))
    await user.type(drawer().getByLabelText('Widget name'), 'Pod Restarts')
    await user.type(drawer().getByLabelText('Widget text'), '7 restarts today')
    await user.click(button('Confirm'))

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(section('CWPP Dashboard').getByText('Pod Restarts')).toBeVisible()
    expect(section('CWPP Dashboard').getByText('7 restarts today')).toBeVisible()
  })

  it('adds a chart widget with segments', async () => {
    const { user } = renderApp()
    await user.click(button('Add widget to CWPP Dashboard'))
    await user.type(drawer().getByLabelText('Widget name'), 'Pods')
    await user.selectOptions(drawer().getByLabelText('Widget type'), 'Donut chart')
    await user.type(drawer().getByLabelText('Segment 1 label'), 'Running')
    await user.type(drawer().getByLabelText('Segment 1 value'), '6')
    await user.type(drawer().getByLabelText('Segment 2 label'), 'Failed')
    await user.click(button('Confirm'))
    expect(drawer().getByRole('alert')).toHaveTextContent('whole number')

    await user.type(drawer().getByLabelText('Segment 2 value'), '2')
    await user.click(button('Confirm'))
    const cwpp = section('CWPP Dashboard')
    expect(cwpp.getByText('Running (6)')).toBeVisible()
    expect(cwpp.getByText('Failed (2)')).toBeVisible()
    expect(cwpp.getByText('8')).toBeVisible()
  })

  it('edits a widget from the JSON and keeps the change after a reload', async () => {
    const { user, unmount } = renderApp()
    await user.click(button('Edit Cloud Accounts'))
    const name = drawer().getByLabelText('Widget name')
    expect(name).toHaveValue('Cloud Accounts')
    expect(drawer().getByLabelText('Segment 1 value')).toHaveValue('2')

    await user.clear(name)
    await user.type(name, 'AWS Accounts')
    await user.click(button('Save'))
    // The fixed total of 2 stays, because the values did not change.
    expect(section('CSPM Executive Dashboard').getByText('2')).toBeVisible()

    await user.click(button('Edit AWS Accounts'))
    await user.type(drawer().getByLabelText('Segment 1 value'), '0')
    await user.click(button('Save'))
    expect(screen.getByText('Connected (20)')).toBeVisible()
    expect(screen.getByText('22')).toBeVisible()

    unmount()
    renderApp()
    expect(screen.getByText('AWS Accounts')).toBeVisible()
    expect(screen.getByText('Connected (20)')).toBeVisible()
  })

  it('validates an edited widget and renames a chart without data', async () => {
    const { user } = renderApp()
    await user.click(button('Edit Workload Alerts'))
    const name = drawer().getByLabelText('Widget name')
    await user.clear(name)
    await user.type(name, 'runtime policies')
    await user.click(button('Save'))
    expect(drawer().getByRole('alert')).toHaveTextContent('already has a widget')

    await user.type(name, ' 2')
    await user.click(button('Save'))
    expect(section('CWPP Dashboard').getByText('runtime policies 2')).toBeVisible()
  })

  it('rejects a duplicate name and an incomplete widget', async () => {
    const { user } = renderApp()
    await user.click(button('Add widget to CSPM Executive Dashboard'))
    const name = drawer().getByLabelText('Widget name')
    await user.type(name, 'cloud accounts')
    await user.click(button('Confirm'))
    expect(drawer().getByRole('alert')).toHaveTextContent('already has a widget')

    await user.type(name, ' 2')
    await user.click(button('Confirm'))
    expect(drawer().getByRole('alert')).toHaveTextContent('Enter the widget text')
  })

  it('removes a widget with the cross icon and adds it back with the checkbox', async () => {
    const { user } = renderApp()
    await user.click(button('Remove Cloud Accounts'))
    expect(screen.queryByText('Cloud Accounts')).not.toBeInTheDocument()

    await user.click(button('Add widget to CSPM Executive Dashboard'))
    const checkbox = drawer().getByRole('checkbox', { name: 'Cloud Accounts' })
    expect(checkbox).not.toBeChecked()
    await user.click(checkbox)
    await user.click(button('Confirm'))
    expect(screen.getByText('Cloud Accounts')).toBeVisible()
  })

  it('shows an error when only the widget type is chosen', async () => {
    const { user } = renderApp()
    await user.click(button('Add widget to CWPP Dashboard'))
    await user.selectOptions(drawer().getByLabelText('Widget type'), 'Donut chart')
    await user.click(button('Confirm'))
    expect(drawer().getByRole('alert')).toHaveTextContent('Enter a widget name')
  })

  it('deletes a custom widget permanently after Confirm, but not after Cancel', async () => {
    const { user } = renderApp()
    const openDrawer = () => user.click(button('Add widget to CWPP Dashboard'))
    await openDrawer()
    // Only widgets that the user created can be deleted.
    expect(drawer().queryByRole('button', { name: /^Delete/ })).not.toBeInTheDocument()
    await user.type(drawer().getByLabelText('Widget name'), 'Pod Restarts')
    await user.type(drawer().getByLabelText('Widget text'), '7 restarts today')
    await user.click(button('Confirm'))

    await openDrawer()
    await user.click(button('Delete Pod Restarts'))
    await user.click(button('Cancel'))
    expect(screen.getByText('Pod Restarts')).toBeVisible()

    await openDrawer()
    await user.click(button('Delete Pod Restarts'))
    await user.click(button('Confirm'))
    expect(screen.queryByText('Pod Restarts')).not.toBeInTheDocument()

    await openDrawer()
    expect(drawer().queryByRole('checkbox', { name: 'Pod Restarts' })).not.toBeInTheDocument()
  })

  it.each([
    { action: 'Cancel', shown: 1 },
    { action: 'Confirm', shown: 0 },
  ])('shows an unchecked widget $shown times after $action', async ({ action, shown }) => {
    const { user } = renderApp()
    await user.click(button('Add widget to CWPP Dashboard'))
    await user.click(drawer().getByRole('checkbox', { name: 'Workload Alerts' }))
    await user.click(button(action))
    expect(screen.queryAllByText('Workload Alerts')).toHaveLength(shown)
  })

  it('searches all widgets, including the ones that are not on the dashboard', async () => {
    const { user } = renderApp()
    const search = screen.getByRole('searchbox', { name: 'Search widgets' })
    await user.type(search, 'sla')
    expect(screen.getByRole('status')).toHaveTextContent('1 widget matches "sla"')
    await user.click(button('Add SLA Breaches to dashboard'))

    await user.clear(search)
    expect(section('Ticket Overview').getByText('SLA Breaches')).toBeVisible()

    await user.type(search, 'zzz')
    expect(screen.getByRole('status')).toHaveTextContent('No widgets match "zzz"')

    await user.click(button('Clear search'))
    expect(search).toHaveValue('')
    expect(search).toHaveFocus()
    expect(screen.getByText('Cloud Accounts')).toBeVisible()
  })

  it('keeps the changes after a reload', async () => {
    const { user, unmount } = renderApp()
    await user.click(button('Remove Open Tickets'))
    unmount()
    renderApp()
    expect(screen.queryByText('Open Tickets')).not.toBeInTheDocument()
  })

  it('finds widgets by chart label and by category name', async () => {
    const { user } = renderApp()
    const search = screen.getByRole('searchbox', { name: 'Search widgets' })
    await user.type(search, 'critical')
    expect(screen.getByRole('status')).toHaveTextContent('2 widgets match')
    await user.clear(search)
    await user.type(search, 'ticket overview')
    expect(screen.getByRole('status')).toHaveTextContent('2 widgets match')
  })

  it('moves the focus to the category heading when a widget is removed', async () => {
    const { user } = renderApp()
    await user.click(button('Remove Cloud Accounts'))
    expect(screen.getByRole('heading', { name: 'CSPM Executive Dashboard' })).toHaveFocus()
  })

  it('resets the dashboard from the options menu', async () => {
    const { user } = renderApp()
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    await user.click(button('Remove Cloud Accounts'))
    await user.click(button('More options'))
    await user.click(button('Reset dashboard'))
    expect(screen.getByText('Cloud Accounts')).toBeVisible()
    expect(screen.queryByRole('button', { name: 'Reset dashboard' })).not.toBeInTheDocument()
  })
})
