import { Flex, SimpleGrid } from '@chakra-ui/react'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa'
import type { Locale } from 'date-fns'
import { format } from 'date-fns'
import { ReactNode } from 'react'
import { arrayRange, capitalize, dataAttr } from '../utils'
import {
  CalendarControls,
  CalendarMonthButton,
  CalendarNavButton,
  CalendarYearButton,
  useCalendarStyles
} from './calendar.elements'
import { CurrentPicker, useCalendarContext } from './use-calendar'

export type MonthPickerSlotProps = {
  root?: Record<string, unknown>
  headerRow?: Record<string, unknown>
  previousNavButton?: Record<string, unknown>
  nextNavButton?: Record<string, unknown>
  controls?: Record<string, unknown>
  yearButton?: Record<string, unknown>
  grid?: Record<string, unknown>
  monthButton?: Record<string, unknown>
}

export type MonthPickerRenderOverrides = {
  yearLabel?: (context: { refDate: Date }) => ReactNode
  monthLabel?: (context: { month: number; locale?: Locale }) => ReactNode
}

export type MonthPickerProps = {
  slotProps?: MonthPickerSlotProps
  render?: MonthPickerRenderOverrides
}

export const MonthPicker = ({ slotProps, render }: MonthPickerProps = {}) => {
  const { currentMonth, currentYear, refDate, selectMonth, setCurrentPicker, changeRefYear, locale, allowYearPicker } = useCalendarContext()
  const styles = useCalendarStyles()

  return (
    <Flex direction='column' gap='2' w='full' {...slotProps?.root}>
      <SimpleGrid columns={3} alignItems='center' w='full' {...slotProps?.headerRow}>
        <Flex justify='start'>
          <CalendarNavButton
            type='button'
            size='sm'
            variant='ghost'
            onClick={() => changeRefYear(currentYear - 1)}
            aria-label='previous year'
            {...slotProps?.previousNavButton}>
            <FaChevronLeft />
          </CalendarNavButton>
        </Flex>
        <CalendarControls as={Flex} justify='center' alignItems='center' {...slotProps?.controls}>
          {allowYearPicker ? (
            <CalendarYearButton
              type='button'
              onClick={() => setCurrentPicker(CurrentPicker.Year)}
              aria-label='select year'
              data-active
              aria-pressed
              {...slotProps?.yearButton}>
              {render?.yearLabel?.({ refDate }) ?? format(refDate, 'yyyy')}
            </CalendarYearButton>
          ) : null}
        </CalendarControls>
        <Flex justify='end'>
          <CalendarNavButton
            type='button'
            size='sm'
            variant='ghost'
            onClick={() => changeRefYear(currentYear + 1)}
            aria-label='next year'
            {...slotProps?.nextNavButton}>
            <FaChevronRight />
          </CalendarNavButton>
        </Flex>
      </SimpleGrid>

      <SimpleGrid css={styles.monthGrid} columns={4} role='grid' aria-label='select month' flex='1' {...slotProps?.grid}>
        {arrayRange(12).map(month => (
          <CalendarMonthButton
            key={month}
            type='button'
            onClick={() => selectMonth(month)}
            data-active={dataAttr(month === currentMonth)}
            aria-selected={month === currentMonth}
            {...slotProps?.monthButton}
            role='gridcell'>
            {render?.monthLabel?.({ month, locale }) ?? capitalize(format(new Date(2020, month, 1), 'MMM', { locale }))}
          </CalendarMonthButton>
        ))}
      </SimpleGrid>
    </Flex>
  )
}
