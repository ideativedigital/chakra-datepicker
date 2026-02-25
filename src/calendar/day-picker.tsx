import { Flex, SimpleGrid } from '@chakra-ui/react'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa'
import type { Locale } from 'date-fns'
import { addDays, format, isSameDay, startOfWeek } from 'date-fns'
import { ReactNode, useEffect, useMemo, useRef } from 'react'
import { capitalize, normalizeDate } from '../utils'
import {
  CalendarControls,
  CalendarHeader,
  CalendarMonthButton,
  CalendarNavButton,
  CalendarYearButton
} from './calendar.elements'
import { DayCell } from './day-cell'
import { CurrentPicker, useCalendarContext } from './use-calendar'

export type DayPickerSlotProps = {
  root?: Record<string, unknown>
  headerRow?: Record<string, unknown>
  previousNavButton?: Record<string, unknown>
  nextNavButton?: Record<string, unknown>
  controls?: Record<string, unknown>
  monthButton?: Record<string, unknown>
  yearButton?: Record<string, unknown>
  weekdayGrid?: Record<string, unknown>
  weekdayHeader?: Record<string, unknown>
  dayGrid?: Record<string, unknown>
}

export type DayPickerRenderOverrides = {
  monthLabel?: (context: { refDate: Date; locale?: Locale }) => ReactNode
  yearLabel?: (context: { refDate: Date }) => ReactNode
  weekdayLabel?: (context: { day: string; index: number }) => ReactNode
}

export type DayPickerProps = {
  slotProps?: DayPickerSlotProps
  render?: DayPickerRenderOverrides
}

export const DayPicker = ({ slotProps, render }: DayPickerProps = {}) => {
  const { currentCalendar, prevMonth, nextMonth, refDate, setCurrentPicker, rangeStart, locale, weekStartsOn, autoFocusDayCell, allowMonthPicker, allowYearPicker } =
    useCalendarContext()
  const gridRef = useRef<HTMLDivElement>(null)

  const weekdays = useMemo(() => {
    const firstDay = startOfWeek(new Date(2020, 5, 1), { weekStartsOn })
    return Array.from({ length: 7 }, (_, index) => capitalize(format(addDays(firstDay, index), 'EEEEE', { locale })))
  }, [locale, weekStartsOn])

  useEffect(() => {
    if (!autoFocusDayCell) return
    const targetDate = rangeStart ?? normalizeDate(new Date())
    const targetElement =
      gridRef.current?.querySelector<HTMLButtonElement>(
        `[data-calendar-date="${format(targetDate, 'yyyy-MM-dd')}"]`
      ) ?? gridRef.current?.querySelector<HTMLButtonElement>('[data-calendar-today="true"]')

    targetElement?.focus()
  }, [autoFocusDayCell, rangeStart, refDate])

  return (
    <Flex direction='column' gap='2' w='full' {...slotProps?.root}>
      <Flex align='center' justify='space-between' gap='2' w='full' {...slotProps?.headerRow}>
        <CalendarNavButton type='button' size='sm' variant='ghost' onClick={prevMonth} aria-label='previous month' {...slotProps?.previousNavButton}>
          <FaChevronLeft />
        </CalendarNavButton>
        <CalendarControls {...slotProps?.controls}>
          {allowMonthPicker ? (
            <CalendarMonthButton
              type='button'
              variant='subtle'
              onClick={() => setCurrentPicker(CurrentPicker.Month)}
              aria-label='select month'
              {...slotProps?.monthButton}>
              {render?.monthLabel?.({ refDate, locale }) ??
                capitalize(format(refDate, 'MMMM', { locale }))}
            </CalendarMonthButton>
          ) : null}
          {allowYearPicker ? (
            <CalendarYearButton
              type='button'
              variant='subtle'
              onClick={() => setCurrentPicker(CurrentPicker.Year)}
              aria-label='select year'
              {...slotProps?.yearButton}>
              {render?.yearLabel?.({ refDate }) ?? format(refDate, 'yyyy')}
            </CalendarYearButton>
          ) : null}
        </CalendarControls>
        <CalendarNavButton type='button' aria-label='next month' size='sm' variant='ghost' onClick={nextMonth} {...slotProps?.nextNavButton}>
          <FaChevronRight />
        </CalendarNavButton>
      </Flex>

      <SimpleGrid columns={7} gap='1' w='full' {...slotProps?.weekdayGrid}>
        {weekdays.map((day, index) => (
          <CalendarHeader key={`${day}-${index}`} role='columnheader' {...slotProps?.weekdayHeader}>
            {render?.weekdayLabel?.({ day, index }) ?? day}
          </CalendarHeader>
        ))}
      </SimpleGrid>

      <SimpleGrid
        ref={gridRef}
        columns={7}
        w='full'
        role='grid'
        aria-label={format(refDate, 'MMMM yyyy', { locale })}
        {...slotProps?.dayGrid}>

        {currentCalendar.map(day => (
          <DayCell key={day.toISOString()} date={day} isSelected={!!rangeStart && isSameDay(day, rangeStart)} />
        ))}
      </SimpleGrid>
    </Flex>
  )
}
