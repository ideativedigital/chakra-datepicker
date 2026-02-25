import { HStack, Input, InputProps, PopoverRootProps, Text } from '@chakra-ui/react'
import type { Locale } from 'date-fns'
import { createContext, forwardRef, ReactNode, Ref, useContext, useMemo, useRef } from 'react'
import { Calendar } from './calendar'
import { CurrentPickerValue, WeekStartsOn } from './calendar/use-calendar'
import { PopoverAnchor, PopoverArrow, PopoverBody, PopoverContent, PopoverRoot } from './popover'
import { usePortalledContentRef } from './portal'
import { PartialDateRange } from './types'
import { useControllableState } from './use-controllable'
import { normalizeDate } from './utils'

export type DateRangePickerRootProps = Omit<InputProps, 'onChange' | 'value' | 'defaultValue'> & {
  onValueChange?: (value: PartialDateRange) => void
  value?: PartialDateRange
  defaultValue?: PartialDateRange
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  sidePanel?: ReactNode
  popoverSize?: PopoverRootProps['size']
  closePickerOnSelect?: boolean
  locale?: Locale
  weekStartsOn?: WeekStartsOn
  todayLabel?: string
  defaultPicker?: CurrentPickerValue
  allowMonthPicker?: boolean
  allowYearPicker?: boolean
  showTodayButton?: boolean
  portalRef?: React.RefObject<HTMLElement>
  startName?: string
  endName?: string
  children?: ReactNode
}

type DateRangePickerContextType = {
  open: boolean
  setOpen: (open: boolean) => void
  start?: Date
  end?: Date
  setRange: (value: PartialDateRange) => void
  sidePanel?: ReactNode
  popoverSize?: PopoverRootProps['size']
  closePickerOnSelect?: boolean
  locale?: Locale
  weekStartsOn?: WeekStartsOn
  todayLabel?: string
  defaultPicker?: CurrentPickerValue
  allowMonthPicker?: boolean
  allowYearPicker?: boolean
  showTodayButton?: boolean
  portalRef?: React.RefObject<HTMLElement>
  startName?: string
  endName?: string
  inputProps: Omit<InputProps, 'onChange' | 'value' | 'defaultValue'>
  startRef: React.RefObject<HTMLInputElement | null>
}

const DateRangePickerContext = createContext<DateRangePickerContextType | null>(null)

const useDateRangePickerContext = () => {
  const context = useContext(DateRangePickerContext)
  if (!context) {
    throw new Error('DateRangePicker compound components must be used within DateRangePicker.Root')
  }
  return context
}

const toInputDate = (date?: Date) => (date ? date.toISOString().slice(0, 10) : '')
const toNormalizedDate = (value: string, valueAsDate: Date | null) => {
  if (!value) return undefined
  return valueAsDate ? normalizeDate(valueAsDate) : normalizeDate(new Date(value))
}

const setRefValue = <T,>(ref: Ref<T> | undefined, value: T) => {
  if (!ref) return
  if (typeof ref === 'function') {
    ref(value)
    return
  }
  ;(ref as { current: T }).current = value
}

export const DateRangePickerRoot = ({
  onValueChange,
  value,
  defaultValue,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  sidePanel,
  popoverSize,
  closePickerOnSelect,
  locale,
  weekStartsOn,
  todayLabel,
  defaultPicker,
  allowMonthPicker,
  allowYearPicker,
  showTodayButton,
  portalRef,
  startName,
  endName,
  children,
  ...inputProps
}: DateRangePickerRootProps) => {
  const [open, setOpenState] = useControllableState<boolean>({
    value: openProp,
    defaultValue: defaultOpen,
    onChange: onOpenChange
  })
  const [rangeValue, setRangeValue] = useControllableState<PartialDateRange>({
    value,
    defaultValue,
    onChange: onValueChange
  })
  const startRef = useRef<HTMLInputElement>(null)

  const setOpen = (nextOpen: boolean) => {
    setOpenState(nextOpen)
  }

  const setRange = (nextValue: PartialDateRange) => {
    setRangeValue(nextValue)
    if (closePickerOnSelect && nextValue.start && nextValue.end) {
      setOpen(false)
    }
  }

  return (
    <DateRangePickerContext.Provider
      value={{
        open: !!open,
        setOpen,
        start: rangeValue?.start,
        end: rangeValue?.end,
        setRange,
        sidePanel,
        popoverSize,
        closePickerOnSelect,
        locale,
        weekStartsOn,
        todayLabel,
        defaultPicker,
        allowMonthPicker,
        allowYearPicker,
        showTodayButton,
        portalRef,
        startName,
        endName,
        inputProps: inputProps as Omit<InputProps, 'onChange' | 'value' | 'defaultValue'>,
        startRef
      }}>
      <PopoverRoot
        autoFocus={false}
        open={!!open}
        closeOnEscape
        onOpenChange={event => setOpen(event.open)}
        size={popoverSize}>
        {children ?? (
          <>
            <DateRangePickerAnchor w='full' minW='300px' position='relative'>
              <DateRangePickerTrigger />
            </DateRangePickerAnchor>
            <DateRangePickerContent />
          </>
        )}
      </PopoverRoot>
    </DateRangePickerContext.Provider>
  )
}

export type DateRangePickerAnchorProps = React.ComponentProps<typeof PopoverAnchor>
export const DateRangePickerAnchor = forwardRef<HTMLDivElement, DateRangePickerAnchorProps>(function DateRangePickerAnchor(props, ref) {
  return <PopoverAnchor ref={ref} {...props} />
})

export type DateRangePickerBodyProps = React.ComponentProps<typeof PopoverBody>
export const DateRangePickerBody = forwardRef<HTMLDivElement, DateRangePickerBodyProps>(function DateRangePickerBody(props, ref) {
  return <PopoverBody ref={ref} {...props} />
})

export type DateRangePickerArrowProps = React.ComponentProps<typeof PopoverArrow>
export const DateRangePickerArrow = forwardRef<HTMLDivElement, DateRangePickerArrowProps>(function DateRangePickerArrow(props, ref) {
  return <PopoverArrow ref={ref} {...props} />
})

export type DateRangePickerTriggerProps = {
  startFieldRef?: Ref<HTMLInputElement>
  endFieldRef?: Ref<HTMLInputElement>
}

export const DateRangePickerTrigger = ({ startFieldRef, endFieldRef }: DateRangePickerTriggerProps = {}) => {
  const { start, end, setRange, setOpen, inputProps, startRef, startName, endName } = useDateRangePickerContext()

  return (
    <>
      {startName ? (
        <input
          ref={node => setRefValue(startFieldRef, node)}
          type='hidden'
          name={startName}
          value={toInputDate(start)}
          readOnly
        />
      ) : null}
      {endName ? (
        <input
          ref={node => setRefValue(endFieldRef, node)}
          type='hidden'
          name={endName}
          value={toInputDate(end)}
          readOnly
        />
      ) : null}
      <Input pointerEvents='none' w='full' minW='300px' {...inputProps} />
      <HStack position='absolute' top={0} w='full'>
        <Input
          type='date'
          flex='1'
          minW={0}
          _hover={{ border: 'transparent' }}
          _focus={{ border: 'transparent' }}
          ref={startRef}
          onChange={event => {
            const nextStart = toNormalizedDate(event.target.value, event.target.valueAsDate)
            setRange({ start: nextStart, end })
            setOpen(true)
          }}
          onFocus={event => {
            event.stopPropagation()
            setOpen(true)
            inputProps.onFocus?.(event)
          }}
          onBlur={event => {
            event.stopPropagation()
            inputProps.onBlur?.(event)
          }}
          css={{
            '&::-webkit-calendar-picker-indicator': { display: 'none' },
            border: 'none',
            outline: 'transparent',
            backgroundColor: 'transparent',
            _focus: { outline: 'transparent', border: 'none' }
          }}
          value={toInputDate(start)}
        />
        <Text>-</Text>
        <Input
          type='date'
          flex='1'
          minW={0}
          _hover={{ border: 'none' }}
          _focus={{ border: 'none' }}
          css={{
            '&::-webkit-calendar-picker-indicator': { display: 'none' },
            border: 'none',
            outline: 'transparent',
            backgroundColor: 'transparent',
            _focus: { outline: 'transparent', border: 'none' }
          }}
          onFocus={event => {
            event.stopPropagation()
            setOpen(true)
            inputProps.onFocus?.(event)
          }}
          onBlur={event => {
            event.stopPropagation()
            inputProps.onBlur?.(event)
          }}
          onChange={event => {
            const nextEnd = toNormalizedDate(event.target.value, event.target.valueAsDate)
            setRange({ start, end: nextEnd })
            setOpen(true)
          }}
          value={toInputDate(end)}
        />
      </HStack>
    </>
  )
}

export const DateRangePickerContent = () => {
  const { setRange, start, end, sidePanel, inputProps, locale, weekStartsOn, todayLabel, defaultPicker, allowMonthPicker, allowYearPicker, showTodayButton, portalRef } = useDateRangePickerContext()
  const resolvedPortalRef = usePortalledContentRef(portalRef)
  const calendarValue = useMemo(() => {
    if (start && end) return { start, end }
    return start ? { start } : undefined
  }, [start, end])

  return (
    <PopoverContent portalRef={resolvedPortalRef} width={{ base: '100%', lg: 'max-content' }} role='dialog' aria-label='date range picker'>
      <DateRangePickerArrow />
      <DateRangePickerBody p={1}>
        <Calendar.Root
          value={calendarValue}
          sidePanel={sidePanel}
          colorPalette={inputProps.colorPalette}
          locale={locale}
          weekStartsOn={weekStartsOn}
          todayLabel={todayLabel}
          defaultPicker={defaultPicker}
          allowMonthPicker={allowMonthPicker}
          allowYearPicker={allowYearPicker}
          showTodayButton={showTodayButton}
          autoFocusDayCell={false}
          isRange
          onValueChange={value => {
            if (!value) return
            if (value instanceof Date) {
              setRange({ start: value, end: undefined })
              return
            }
            setRange({ start: value.start, end: value.end })
          }}
        />
      </DateRangePickerBody>
    </PopoverContent>
  )
}

export type DateRangePickerSimpleProps = DateRangePickerRootProps

export const DateRangePickerSimple = forwardRef<HTMLInputElement, DateRangePickerSimpleProps>(function DateRangePickerSimple(props, ref) {
  return (
    <DateRangePickerRoot {...props}>
      <DateRangePickerAnchor w='full' minW='300px' position='relative'>
        <DateRangePickerTrigger startFieldRef={ref} />
      </DateRangePickerAnchor>
      <DateRangePickerContent />
    </DateRangePickerRoot>
  )
})

export const DateRangePicker = {
  Root: DateRangePickerRoot,
  Simple: DateRangePickerSimple,
  Trigger: DateRangePickerTrigger,
  Anchor: DateRangePickerAnchor,
  Content: DateRangePickerContent,
  Body: DateRangePickerBody,
  Arrow: DateRangePickerArrow
}
