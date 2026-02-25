import {
  addDays,
  addMonths,
  differenceInCalendarDays,
  endOfMonth,
  endOfWeek,
  isBefore,
  isValid,
  setMonth,
  setYear,
  startOfMonth,
  startOfWeek,
  subMonths
} from 'date-fns'
import type { Locale } from 'date-fns'
import { fr } from 'date-fns/locale'
import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { DateInput, PartialDateRange } from '../types'
import { arrayRange, normalizeDate } from '../utils'

export type CalendarValue = Date | PartialDateRange

const isPartialRange = (value?: CalendarValue): value is PartialDateRange => {
  return !!value && typeof value === 'object' && 'start' in value
}

const toDate = (value?: DateInput) => {
  if (!value) return undefined
  const parsed = value instanceof Date ? value : new Date(value)
  return isValid(parsed) ? normalizeDate(parsed) : undefined
}

const today = (value?: DateInput) => toDate(value) ?? normalizeDate(new Date())

export enum CurrentPicker {
  Day = 'day',
  Month = 'month',
  Year = 'year'
}
export type CurrentPickerValue = `${CurrentPicker}` | (string & {})

export type WeekStartsOn = 0 | 1 | 2 | 3 | 4 | 5 | 6

type CalendarContextType = {
  rangeStart?: Date
  rangeEnd?: Date
  hovered?: Date
  onSelect: (date: Date) => void
  onHover: (date: Date) => void
  currentMonth: number
  currentYear: number
  currentCalendar: Date[]
  selectMonth(month: number): void
  selectYear(year: number): void
  changeRefYear(year: number): void
  nextMonth(): void
  prevMonth(): void
  refDate: Date
  currentPicker: CurrentPicker
  setCurrentPicker: (picker: CurrentPickerValue) => void
  allowMonthPicker: boolean
  allowYearPicker: boolean
  isRange: boolean
  isDayDisabled: (day: Date) => boolean
  changeRefDate: (date: Date) => void
  locale: Locale
  weekStartsOn: WeekStartsOn
  todayLabel: string
  autoFocusDayCell: boolean
}

export const CalendarContext = createContext<CalendarContextType>({
  onSelect: () => {},
  onHover: () => {},
  currentMonth: new Date().getMonth(),
  currentYear: new Date().getFullYear(),
  currentCalendar: [],
  selectMonth: () => {},
  selectYear: () => {},
  changeRefYear: () => {},
  nextMonth: () => {},
  prevMonth: () => {},
  setCurrentPicker: () => {},
  allowMonthPicker: true,
  allowYearPicker: true,
  refDate: today(),
  currentPicker: CurrentPicker.Day,
  isRange: false,
  isDayDisabled: () => false,
  changeRefDate: () => {},
  locale: fr,
  weekStartsOn: 1,
  todayLabel: 'today',
  autoFocusDayCell: true
})

export const useCreateCalendarContext = (
  date?: CalendarValue,
  isRange = false,
  onChange?: (value: CalendarValue) => void,
  isDayDisabled?: (day: Date) => boolean,
  locale: Locale = fr,
  weekStartsOn: WeekStartsOn = 1,
  todayLabel = 'today',
  autoFocusDayCell = true,
  defaultPicker: CurrentPickerValue = CurrentPicker.Day,
  allowMonthPicker = true,
  allowYearPicker = true
): CalendarContextType => {
  const initDate = () => {
    const maybeStart = isPartialRange(date) ? date.start : date
    return toDate(maybeStart)
  }

  const endDate = () => {
    return isPartialRange(date) ? toDate(date.end) : undefined
  }

  const [refDate, setRefDate] = useState(() => initDate() ?? today())
  const [rangeStart, setRangeStart] = useState<Date | undefined>(initDate)
  const [rangeEnd, setRangeEnd] = useState<Date | undefined>(endDate)
  const [hovered, setHover] = useState<Date>()
  const normalizePicker = (picker: CurrentPickerValue): CurrentPicker => {
    if (picker === CurrentPicker.Year || picker === 'year') {
      if (allowYearPicker) return CurrentPicker.Year
      return allowMonthPicker ? CurrentPicker.Month : CurrentPicker.Day
    }
    if (picker === CurrentPicker.Month || picker === 'month') {
      return allowMonthPicker ? CurrentPicker.Month : CurrentPicker.Day
    }
    return CurrentPicker.Day
  }
  const [currentPicker, setCurrentPickerState] = useState<CurrentPicker>(() => normalizePicker(defaultPicker))

  const currentCalendar = useMemo(() => {
    const monthStart = startOfMonth(today(refDate))
    const calStart = startOfWeek(monthStart, { weekStartsOn })
    const monthEnd = endOfMonth(today(refDate))
    const calEnd = endOfWeek(monthEnd, { weekStartsOn })
    const days = differenceInCalendarDays(calEnd, calStart) + 1
    return arrayRange(days).map(index => addDays(calStart, index))
  }, [refDate, weekStartsOn])

  useEffect(() => {
    const dstart = initDate()
    const dend = endDate()
    setRangeStart(dstart)
    setRangeEnd(dend)
    if (dstart) {
      setRefDate(dstart)
    }
  }, [date, isRange])

  useEffect(() => {
    setCurrentPickerState(current => normalizePicker(current))
  }, [allowMonthPicker, allowYearPicker, defaultPicker])

  return {
    rangeStart,
    rangeEnd,
    hovered,
    onSelect: (selectedDate: Date) => {
      const normalized = normalizeDate(selectedDate)
      if (!isRange || !rangeStart) {
        setRangeStart(normalized)
        setRangeEnd(undefined)
        onChange?.(normalized)
        return
      }

      if (!rangeEnd) {
        if (isBefore(normalized, rangeStart)) {
          setRangeStart(normalized)
          setRangeEnd(rangeStart)
          onChange?.({ start: normalized, end: rangeStart })
        } else {
          setRangeEnd(normalized)
          onChange?.({ start: rangeStart, end: normalized })
        }
        return
      }

      setRangeStart(normalized)
      setRangeEnd(undefined)
      onChange?.({ start: normalized, end: undefined })
    },
    onHover: (dateToHover: Date) => {
      if (!isRange) return
      setHover(normalizeDate(dateToHover))
    },
    currentMonth: refDate.getMonth(),
    currentYear: refDate.getFullYear(),
    currentCalendar,
    selectMonth: month => {
      setRefDate(current => setMonth(current, month))
      setCurrentPickerState(CurrentPicker.Day)
    },
    selectYear: year => {
      setRefDate(current => setYear(current, year))
      setCurrentPickerState(normalizePicker(CurrentPicker.Month))
    },
    changeRefYear: year => {
      setRefDate(current => setYear(current, year))
    },
    nextMonth: () => {
      setRefDate(current => addMonths(current, 1))
    },
    prevMonth: () => {
      setRefDate(current => subMonths(current, 1))
    },
    refDate,
    currentPicker,
    setCurrentPicker: picker => setCurrentPickerState(normalizePicker(picker)),
    allowMonthPicker,
    allowYearPicker,
    isRange,
    isDayDisabled: day => (isDayDisabled ? isDayDisabled(day) : false),
    changeRefDate: dateToSet => {
      setRefDate(normalizeDate(dateToSet))
    },
    locale,
    weekStartsOn,
    todayLabel,
    autoFocusDayCell
  }
}

export const useCalendarContext = () => useContext(CalendarContext)
