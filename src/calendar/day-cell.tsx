import { Button, Flex, useRecipe } from '@chakra-ui/react'
import { addDays, addMonths, endOfWeek, format, isAfter, isBefore, isSameDay, isWithinInterval, startOfWeek } from 'date-fns'
import { useMemo } from 'react'
import { dataAttr } from '../utils'
import { calendarDayRecipe } from './calendar-day.recipe'
import { CalendarTodayIndicator } from './calendar.elements'
import { useCalendarContext } from './use-calendar'

export type DayCellProps = {
  date: Date
  isSelected?: boolean
}

export const DayCell = ({ date, isSelected = false }: DayCellProps) => {
  const { currentMonth, onSelect, rangeEnd, rangeStart, hovered, onHover, isDayDisabled, changeRefDate, weekStartsOn, isRange } =
    useCalendarContext()
  const isDisabled = useMemo(() => isDayDisabled?.(date) ?? false, [date, isDayDisabled])
  const isThisMonth = date.getMonth() === currentMonth
  const recipe = useRecipe({ recipe: calendarDayRecipe })

  const isInRange = useMemo(() => {
    if (!isRange || !rangeStart) return false

    if (rangeEnd) {
      const start = isBefore(rangeStart, rangeEnd) ? rangeStart : rangeEnd
      const end = isAfter(rangeEnd, rangeStart) ? rangeEnd : rangeStart
      return isWithinInterval(date, { start, end })
    }

    if (!hovered) return false
    const start = isBefore(rangeStart, hovered) ? rangeStart : hovered
    const end = isAfter(hovered, rangeStart) ? hovered : rangeStart
    return isWithinInterval(date, { start, end }) && !isSameDay(date, rangeStart)
  }, [isRange, rangeStart, rangeEnd, hovered, date])

  const isStart = useMemo(() => {
    if (!isRange || !rangeStart) return false
    if (!rangeEnd && hovered) {
      return isBefore(hovered, rangeStart) ? isSameDay(hovered, date) : isSameDay(date, rangeStart)
    }
    return isSameDay(date, rangeStart)
  }, [isRange, hovered, rangeStart, date, rangeEnd])

  const isEnd = useMemo(() => {
    if (!isRange || !rangeStart) return false
    if (!rangeEnd && hovered) {
      return isAfter(hovered, rangeStart) ? isSameDay(hovered, date) : isSameDay(date, rangeStart)
    }
    return rangeEnd ? isSameDay(date, rangeEnd) : false
  }, [isRange, rangeEnd, hovered, rangeStart, date])

  const isToday = isSameDay(date, new Date())
  const selected =
    isSelected || (isRange && ((!!rangeEnd && isSameDay(rangeEnd, date)) || (!!rangeStart && isSameDay(rangeStart, date))))

  const finalStyle = recipe({
    today: isToday,
    rangeStart: isStart,
    rangeEnd: isEnd,
    inRange: isInRange,
    selected: !isRange && selected,
    differentMonth: !(isThisMonth || isEnd || isStart || isInRange)
  })

  const focusDate = (nextDate: Date) => {
    const normalized = new Date(nextDate.getFullYear(), nextDate.getMonth(), nextDate.getDate())
    changeRefDate(normalized)
    setTimeout(() => {
      const selector = `[data-calendar-date="${format(normalized, 'yyyy-MM-dd')}"]`
      document.querySelector<HTMLButtonElement>(selector)?.focus()
    }, 0)
  }

  return (
    <Button
      css={finalStyle}
      type='button'
      role='gridcell'
      aria-selected={selected}
      aria-disabled={isDisabled}
      aria-label={format(date, 'MMMM d, yyyy')}
      data-calendar-date={format(date, 'yyyy-MM-dd')}
      data-calendar-today={dataAttr(isToday)}
      data-calendar-variant-today={dataAttr(isToday)}
      data-calendar-variant-range-start={dataAttr(isStart)}
      data-calendar-variant-range-end={dataAttr(isEnd)}
      data-calendar-variant-in-range={dataAttr(isInRange)}
      data-calendar-variant-selected={dataAttr(!isRange && selected)}
      data-calendar-variant-different-month={dataAttr(!(isThisMonth || isEnd || isStart || isInRange))}
      w='full'
      minW='0'
      aspectRatio={1}
      justifyContent='center'
      fontSize='sm'
      position='relative'
      onMouseEnter={() => onHover(date)}
      onKeyDown={event => {
        if (event.key === 'ArrowRight') {
          event.preventDefault()
          focusDate(addDays(date, 1))
        } else if (event.key === 'ArrowLeft') {
          event.preventDefault()
          focusDate(addDays(date, -1))
        } else if (event.key === 'ArrowDown') {
          event.preventDefault()
          focusDate(addDays(date, 7))
        } else if (event.key === 'ArrowUp') {
          event.preventDefault()
          focusDate(addDays(date, -7))
        } else if (event.key === 'Home') {
          event.preventDefault()
          focusDate(startOfWeek(date, { weekStartsOn }))
        } else if (event.key === 'End') {
          event.preventDefault()
          focusDate(endOfWeek(date, { weekStartsOn }))
        } else if (event.key === 'PageDown') {
          event.preventDefault()
          focusDate(addMonths(date, 1))
        } else if (event.key === 'PageUp') {
          event.preventDefault()
          focusDate(addMonths(date, -1))
        } else if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onSelect(date)
        }
      }}
      disabled={isDisabled}
      onClick={() => onSelect(date)}>
      {date.getDate()}
      {isToday && (
        <Flex position='absolute' bottom='1.5' left='0' right='0' justify='center'>
          <CalendarTodayIndicator />
        </Flex>
      )}
    </Button>
  )
}
