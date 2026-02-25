'use client'

import { BoxProps, ButtonProps, ColorPalette, ConditionalValue, Flex } from '@chakra-ui/react'
import type { Locale } from 'date-fns'
import { fr } from 'date-fns/locale'
import { ReactNode, useState } from 'react'
import {
  CalendarFooterElement,
  CalendarPanelElement,
  CalendarRoot as CalendarRootElement,
  CalendarSidePanelElement,
  CalendarTodayButtonElement
} from './calendar.elements'
import { DayCell } from './day-cell'
import { DayPicker, DayPickerProps } from './day-picker'
import { MonthPicker, MonthPickerProps } from './month-picker'
import {
  CalendarContext,
  CalendarValue,
  CurrentPicker,
  CurrentPickerValue,
  useCalendarContext,
  useCreateCalendarContext,
  WeekStartsOn
} from './use-calendar'
import { normalizeDate } from '../utils'
import { YearPicker, YearPickerProps } from './year-picker'

export type CalendarRootProps = Omit<BoxProps, 'onChange'> & {
  value?: CalendarValue
  defaultValue?: CalendarValue
  isRange?: boolean
  onValueChange?: (value: CalendarValue) => void
  colorPalette?: ConditionalValue<ColorPalette>
  isDayDisabled?: (day: Date) => boolean
  locale?: Locale
  weekStartsOn?: WeekStartsOn
  todayLabel?: string
  sidePanel?: ReactNode
  defaultPicker?: CurrentPickerValue
  allowMonthPicker?: boolean
  allowYearPicker?: boolean
  showTodayButton?: boolean
  dayPickerProps?: DayPickerProps
  monthPickerProps?: MonthPickerProps
  yearPickerProps?: YearPickerProps
  pickerFadeDurationMs?: number
  autoFocusDayCell?: boolean
  children?: ReactNode
}

export type CalendarPanelProps = {
  children?: ReactNode
}
export type CalendarSidePanelProps = {
  children?: ReactNode
}
export type CalendarTodayButtonProps = Omit<ButtonProps, 'onClick'>
export type CalendarActivePickerProps = {
  dayPickerProps?: DayPickerProps
  monthPickerProps?: MonthPickerProps
  yearPickerProps?: YearPickerProps
  fadeDurationMs?: number
}

export type CalendarSimpleProps = Omit<CalendarRootProps, 'children'>

const PickerLayer = ({ active, durationMs, children }: { active: boolean; durationMs: number; children: ReactNode }) => {
  return (
    <Flex
      opacity={active ? 1 : 0}
      pointerEvents={active ? 'auto' : 'none'}
      position={active ? 'relative' : 'absolute'}
      inset={0}
      w='full'
      transition={`opacity ${durationMs}ms ease`}>
      {children}
    </Flex>
  )
}

export const CalendarActivePicker = ({ dayPickerProps, monthPickerProps, yearPickerProps, fadeDurationMs = 160 }: CalendarActivePickerProps) => {
  const { currentPicker, allowMonthPicker, allowYearPicker } = useCalendarContext()
  const showDay = true
  const showMonth = allowMonthPicker
  const showYear = allowYearPicker

  return (
    <Flex position='relative' w='full'>
      {showDay ? (
        <PickerLayer active={currentPicker === CurrentPicker.Day} durationMs={fadeDurationMs}>
          <DayPicker {...dayPickerProps} />
        </PickerLayer>
      ) : null}
      {showMonth ? (
        <PickerLayer active={currentPicker === CurrentPicker.Month} durationMs={fadeDurationMs}>
          <MonthPicker {...monthPickerProps} />
        </PickerLayer>
      ) : null}
      {showYear ? (
        <PickerLayer active={currentPicker === CurrentPicker.Year} durationMs={fadeDurationMs}>
          <YearPicker {...yearPickerProps} />
        </PickerLayer>
      ) : null}
    </Flex>
  )
}

export const CalendarPanel = ({ children }: CalendarPanelProps) => {
  return <CalendarPanelElement>{children ?? <CalendarActivePicker />}</CalendarPanelElement>
}

export const CalendarSidePanel = ({ children }: CalendarSidePanelProps) => {
  if (!children) return null
  return <CalendarSidePanelElement>{children}</CalendarSidePanelElement>
}

export const CalendarTodayButton = ({ ...props }: CalendarTodayButtonProps) => {
  const { changeRefDate, onSelect, todayLabel } = useCalendarContext()
  return (
    <CalendarTodayButtonElement
      type='button'
      size='xs'
      variant='plain'
      onClick={() => {
        const now = normalizeDate(new Date())
        changeRefDate(now)
        onSelect(now)
      }}
      {...props}>
      {todayLabel}
    </CalendarTodayButtonElement>
  )
}

const getDefaultTodayLabel = (locale: Locale) => {
  const code = locale.code?.toLowerCase() ?? ''
  if (code.startsWith('fr')) return "aujourd'hui"
  if (code.startsWith('es')) return 'hoy'
  if (code.startsWith('de')) return 'heute'
  if (code.startsWith('it')) return 'oggi'
  if (code.startsWith('pt')) return 'hoje'
  if (code.startsWith('nl')) return 'vandaag'
  return 'today'
}

export const CalendarRoot = ({
  value,
  defaultValue,
  onValueChange,
  isRange,
  colorPalette,
  isDayDisabled,
  locale = fr,
  weekStartsOn = 1,
  todayLabel,
  sidePanel,
  defaultPicker = CurrentPicker.Day,
  allowMonthPicker = true,
  allowYearPicker = true,
  showTodayButton = true,
  dayPickerProps,
  monthPickerProps,
  yearPickerProps,
  pickerFadeDurationMs = 160,
  autoFocusDayCell = true,
  children,
  ...rootProps
}: CalendarRootProps) => {
  const [uncontrolledValue, setUncontrolledValue] = useState<CalendarValue | undefined>(defaultValue)
  const currentValue = value ?? uncontrolledValue

  const context = useCreateCalendarContext(
    currentValue,
    isRange,
    next => {
      if (value === undefined) {
        setUncontrolledValue(next)
      }
      onValueChange?.(next)
    },
    isDayDisabled,
    locale,
    weekStartsOn,
    todayLabel ?? getDefaultTodayLabel(locale),
    autoFocusDayCell,
    defaultPicker,
    allowMonthPicker,
    allowYearPicker
  )

  return (
    <CalendarContext.Provider value={context}>
      <CalendarRootElement colorPalette={colorPalette} {...rootProps}>
        {children ?? (
          <>
            <CalendarPanel>
              <Flex flex='1' w='full'>
                <CalendarActivePicker
                  dayPickerProps={dayPickerProps}
                  monthPickerProps={monthPickerProps}
                  yearPickerProps={yearPickerProps}
                  fadeDurationMs={pickerFadeDurationMs}
                />
              </Flex>
              <CalendarSidePanel>{sidePanel}</CalendarSidePanel>
            </CalendarPanel>
            {showTodayButton ? (
              <CalendarFooterElement>
                <CalendarTodayButton />
              </CalendarFooterElement>
            ) : null}
          </>
        )}
      </CalendarRootElement>
    </CalendarContext.Provider>
  )
}

export const CalendarSimple = (rootProps: CalendarSimpleProps) => <CalendarRoot {...rootProps} />

export const Calendar = {
  Root: CalendarRoot,
  Simple: CalendarSimple,
  View: CalendarActivePicker,
  Panel: CalendarPanel,
  SidePanel: CalendarSidePanel,
  TodayButton: CalendarTodayButton,
  ActivePicker: CalendarActivePicker,
  DayPicker,
  MonthPicker,
  YearPicker,
  DayCell
}
