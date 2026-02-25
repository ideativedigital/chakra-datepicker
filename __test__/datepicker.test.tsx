import { ChakraProvider, defaultSystem } from '@chakra-ui/react'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { format } from 'date-fns'
import React from 'react'
import { Calendar } from '../src/calendar'
import { DatePicker } from '../src/date-picker'
import { DateRangePicker } from '../src/date-range-picker'

const renderWithChakra = (node: React.ReactElement) => {
  return render(<ChakraProvider value={defaultSystem}>{node}</ChakraProvider>)
}

describe('DatePicker', () => {
  it('formats ISO value in trigger button', () => {
    renderWithChakra(<DatePicker.Root value='2026-02-10' />)
    expect(screen.getByRole('button')).toHaveTextContent('10/02/2026')
  })

  it('serializes value to hidden date input when name is provided', () => {
    renderWithChakra(<DatePicker.Root value='2026-02-10' name='travelDate' />)
    const dateInput = screen.getByDisplayValue('2026-02-10')
    expect(dateInput).toHaveAttribute('name', 'travelDate')
    expect(dateInput).toHaveAttribute('type', 'date')
  })

  it('updates displayed value after selecting a day', () => {
    renderWithChakra(<DatePicker.Root defaultOpen name='travelDate' />)
    fireEvent.click(screen.getByRole('gridcell', { name: 'February 15, 2026' }))
    expect(screen.getByRole('button', { name: /15\/02\/2026/ })).toBeInTheDocument()
    expect(screen.getByDisplayValue('2026-02-15')).toHaveAttribute('type', 'date')
  })
})

describe('Calendar', () => {
  it('calls onValueChange when selecting a day from calendar', () => {
    const onValueChange = jest.fn()
    renderWithChakra(
      <Calendar.Root value={new Date(2026, 1, 1)} onValueChange={onValueChange}>
        <Calendar.Panel />
      </Calendar.Root>
    )
    fireEvent.click(screen.getByRole('gridcell', { name: 'February 15, 2026' }))
    expect(onValueChange).toHaveBeenCalled()
    expect(onValueChange.mock.calls[0][0]).toBeInstanceOf(Date)
  })

  it('supports keyboard navigation on day cells', async () => {
    renderWithChakra(
      <Calendar.Root value={new Date('2026-02-15T12:00:00.000Z')}>
        <Calendar.Panel />
      </Calendar.Root>
    )
    const dayCell = screen.getByRole('gridcell', { name: 'February 15, 2026' })
    dayCell.focus()
    fireEvent.keyDown(dayCell, { key: 'ArrowRight' })
    await waitFor(() => {
      const nextDayCell = screen.getByRole('gridcell', { name: 'February 16, 2026' })
      expect(nextDayCell).toHaveFocus()
    })
  })

  it('applies today variant to current day', () => {
    const today = new Date()
    renderWithChakra(
      <Calendar.Root value={today}>
        <Calendar.Panel />
      </Calendar.Root>
    )
    const todayCell = screen.getByRole('gridcell', { name: format(today, 'MMMM d, yyyy') })
    expect(todayCell).toHaveAttribute('data-calendar-variant-today', 'true')
  })

  it('applies range variants while hovering in range mode', () => {
    renderWithChakra(
      <Calendar.Root value={{ start: new Date('2026-02-10T12:00:00.000Z') }} isRange>
        <Calendar.Panel />
      </Calendar.Root>
    )

    const startCell = screen.getByRole('gridcell', { name: 'February 10, 2026' })
    const hoveredEndCell = screen.getByRole('gridcell', { name: 'February 13, 2026' })
    const inBetweenCell = screen.getByRole('gridcell', { name: 'February 12, 2026' })

    fireEvent.mouseEnter(hoveredEndCell)

    expect(startCell).toHaveAttribute('data-calendar-variant-range-start', 'true')
    expect(hoveredEndCell).toHaveAttribute('data-calendar-variant-range-end', 'true')
    expect(inBetweenCell).toHaveAttribute('data-calendar-variant-in-range', 'true')
  })

  it('applies differentMonth variant to overflow days', () => {
    renderWithChakra(
      <Calendar.Root value={new Date('2026-02-10T12:00:00.000Z')}>
        <Calendar.Panel />
      </Calendar.Root>
    )

    const overflowDay = screen.getByRole('gridcell', { name: 'January 31, 2026' })
    expect(overflowDay).toHaveAttribute('data-calendar-variant-different-month', 'true')
  })
})

describe('DateRangePicker', () => {
  it('renders start and end inputs from controlled value', () => {
    renderWithChakra(
      <DateRangePicker.Root
        value={{
          start: new Date('2026-03-01T12:00:00.000Z'),
          end: new Date('2026-03-08T12:00:00.000Z')
        }}
      />
    )
    expect(screen.getByDisplayValue('2026-03-01')).toBeInTheDocument()
    expect(screen.getByDisplayValue('2026-03-08')).toBeInTheDocument()
  })
})
