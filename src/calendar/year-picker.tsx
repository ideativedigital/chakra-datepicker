import { Flex, SimpleGrid } from '@chakra-ui/react'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa'
import { ReactNode } from 'react'
import { arrayRange, dataAttr } from '../utils'
import { CalendarControls, CalendarNavButton, CalendarYearButton, useCalendarStyles } from './calendar.elements'
import { useCalendarContext } from './use-calendar'

export type YearPickerSlotProps = {
  root?: Record<string, unknown>
  headerRow?: Record<string, unknown>
  previousNavButton?: Record<string, unknown>
  nextNavButton?: Record<string, unknown>
  controls?: Record<string, unknown>
  currentYearButton?: Record<string, unknown>
  grid?: Record<string, unknown>
  yearButton?: Record<string, unknown>
}

export type YearPickerRenderOverrides = {
  currentYearLabel?: (context: { now: number }) => ReactNode
  yearLabel?: (context: { year: number }) => ReactNode
}

export type YearPickerProps = {
  slotProps?: YearPickerSlotProps
  render?: YearPickerRenderOverrides
}

export const YearPicker = ({ slotProps, render }: YearPickerProps = {}) => {
  const { currentYear, selectYear, changeRefYear } = useCalendarContext()
  const years = arrayRange(currentYear - 10, currentYear + 10)
  const now = new Date().getFullYear()
  const styles = useCalendarStyles()

  return (
    <Flex direction='column' gap='2' w='full' {...slotProps?.root}>
      <SimpleGrid columns={3} alignItems='center' w='full' {...slotProps?.headerRow}>
        <Flex justify='start'>
          <CalendarNavButton
            type='button'
            aria-label='previous year'
            size='sm'
            variant='ghost'
            onClick={() => changeRefYear(currentYear - 20)}
            {...slotProps?.previousNavButton}>
            <FaChevronLeft />
          </CalendarNavButton>
        </Flex>
        <CalendarControls as={Flex} justify='center' alignItems='center' {...slotProps?.controls}>
          <CalendarYearButton
            type='button'
            onClick={() => changeRefYear(now)}
            aria-label='jump to current year'
            data-active={dataAttr(currentYear === now)}
            {...slotProps?.currentYearButton}
            aria-pressed={currentYear === now}>
            {render?.currentYearLabel?.({ now }) ?? now}
          </CalendarYearButton>
        </CalendarControls>
        <Flex justify='end'>
          <CalendarNavButton
            type='button'
            aria-label='next year'
            size='sm'
            variant='ghost'
            onClick={() => changeRefYear(currentYear + 20)}
            {...slotProps?.nextNavButton}>
            <FaChevronRight />
          </CalendarNavButton>
        </Flex>
      </SimpleGrid>

      <SimpleGrid css={styles.yearGrid} columns={5} role='grid' aria-label='select year' flex='1' {...slotProps?.grid}>
        {years.map(year => (
          <CalendarYearButton
            type='button'
            key={year}
            onClick={() => selectYear(year)}
            data-active={dataAttr(year === currentYear)}
            aria-selected={year === currentYear}
            {...slotProps?.yearButton}
            role='gridcell'>
            {render?.yearLabel?.({ year }) ?? year}
          </CalendarYearButton>
        ))}
      </SimpleGrid>
    </Flex>
  )
}
