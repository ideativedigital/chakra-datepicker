import { Input, InputProps } from '@chakra-ui/react'
import type { Locale } from 'date-fns'
import { format, isValid, parseISO } from 'date-fns'
import { createContext, forwardRef, ReactNode, Ref, RefObject, useContext, useMemo, useRef } from 'react'
import { Calendar } from './calendar'
import { CurrentPickerValue, WeekStartsOn } from './calendar/use-calendar'
import {
  PopoverAnchor,
  PopoverArrow,
  PopoverBody,
  PopoverContent,
  PopoverRoot
} from './popover'
import { usePortalledContentRef } from './portal'
import { useControllableState } from './use-controllable'
import { normalizeDate } from './utils'

export type DatePickerRootProps = Omit<InputProps, 'onChange' | 'value' | 'defaultValue'> & {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  sidePanel?: ReactNode
  isDayDisabled?: (day: Date) => boolean
  colorPalette?: InputProps['colorPalette']
  locale?: Locale
  weekStartsOn?: WeekStartsOn
  todayLabel?: string
  defaultPicker?: CurrentPickerValue
  allowMonthPicker?: boolean
  allowYearPicker?: boolean
  showTodayButton?: boolean
  portalRef?: React.RefObject<HTMLElement>
  name?: string
  children?: ReactNode
}

type DatePickerContextType = {
  dateValue?: Date
  name?: string
  open: boolean
  setOpen: (open: boolean) => void
  onDateSelect: (date: Date) => void
  onRawValueChange: (value: string) => void
  sidePanel?: ReactNode
  isDayDisabled?: (day: Date) => boolean
  disabled?: boolean
  readOnly?: boolean
  required?: boolean
  colorPalette?: InputProps['colorPalette']
  locale?: Locale
  weekStartsOn?: WeekStartsOn
  todayLabel?: string
  defaultPicker?: CurrentPickerValue
  allowMonthPicker?: boolean
  allowYearPicker?: boolean
  showTodayButton?: boolean
  portalRef?: React.RefObject<HTMLElement>
  triggerRef: RefObject<HTMLInputElement | null>
  inputProps: Omit<InputProps, 'onChange' | 'value' | 'defaultValue'>
}

const DatePickerContext = createContext<DatePickerContextType | null>(null)

const useDatePickerContext = () => {
  const context = useContext(DatePickerContext)
  if (!context) {
    throw new Error('DatePicker compound components must be used within DatePicker.Root')
  }
  return context
}

const parseValue = (rawValue?: string) => {
  if (!rawValue) return undefined
  const parsed = parseISO(rawValue)
  return isValid(parsed) ? normalizeDate(parsed) : undefined
}

const setRefValue = <T,>(ref: Ref<T> | undefined, value: T) => {
  if (!ref) return
  if (typeof ref === 'function') {
    ref(value)
    return
  }
  ;(ref as React.MutableRefObject<T>).current = value
}

export const DatePickerRoot = ({
  value,
  defaultValue,
  onValueChange,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  sidePanel,
  isDayDisabled,
  colorPalette,
  locale,
  weekStartsOn,
  todayLabel,
  defaultPicker,
  allowMonthPicker,
  allowYearPicker,
  showTodayButton,
  portalRef,
  name,
  children,
  disabled,
  readOnly,
  required,
  ...inputProps
}: DatePickerRootProps) => {
  const [rawValue, setRawValue] = useControllableState<string>({
    value,
    defaultValue,
    onChange: onValueChange
  })
  const [open, setOpenState] = useControllableState<boolean>({
    value: openProp,
    defaultValue: defaultOpen,
    onChange: onOpenChange
  })
  const triggerRef = useRef<HTMLInputElement>(null)

  const dateValue = useMemo(() => parseValue(rawValue), [rawValue])
  const setOpen = (nextOpen: boolean) => {
    setOpenState(nextOpen)
  }

  const onDateSelect = (selectedDate: Date) => {
    setRawValue(format(selectedDate, 'yyyy-MM-dd'))
    triggerRef.current?.blur()
    setOpen(false)
  }

  return (
    <DatePickerContext.Provider
      value={{
        dateValue,
        name,
        open: !!open,
        setOpen,
        onDateSelect,
        onRawValueChange: setRawValue,
        sidePanel,
        isDayDisabled,
        disabled,
        readOnly,
        required,
        colorPalette,
        locale,
        weekStartsOn,
        todayLabel,
        defaultPicker,
        allowMonthPicker,
        allowYearPicker,
        showTodayButton,
        portalRef,
        triggerRef,
        inputProps: inputProps as Omit<InputProps, 'onChange' | 'value' | 'defaultValue'>
      }}>
      <PopoverRoot
        autoFocus={false}
        lazyMount
        closeOnEscape
        open={!!open}
        onOpenChange={event => setOpen(event.open)}>
        {children ?? (
          <>
            <DatePickerTrigger />
            <DatePickerContent />
          </>
        )}
      </PopoverRoot>
    </DatePickerContext.Provider>
  )
}

export type DatePickerTriggerProps = InputProps

export type DatePickerAnchorProps = React.ComponentProps<typeof PopoverAnchor>
export const DatePickerAnchor = forwardRef<HTMLDivElement, DatePickerAnchorProps>(function DatePickerAnchor(props, ref) {
  return <PopoverAnchor ref={ref} {...props} />
})

export type DatePickerBodyProps = React.ComponentProps<typeof PopoverBody>
export const DatePickerBody = forwardRef<HTMLDivElement, DatePickerBodyProps>(function DatePickerBody(props, ref) {
  return <PopoverBody ref={ref} {...props} />
})

export type DatePickerArrowProps = React.ComponentProps<typeof PopoverArrow>
export const DatePickerArrow = forwardRef<HTMLDivElement, DatePickerArrowProps>(function DatePickerArrow(props, ref) {
  return <PopoverArrow ref={ref} {...props} />
})

export const DatePickerTrigger = ({ ...triggerProps }: DatePickerTriggerProps & { fieldRef?: Ref<HTMLInputElement> }) => {
  const { dateValue, name, open, setOpen, onDateSelect, onRawValueChange, disabled, readOnly, required, triggerRef, inputProps } =
    useDatePickerContext()

  const fieldValue = dateValue ? format(dateValue, 'yyyy-MM-dd') : ''

  return (
    <>
      <input
        ref={node => setRefValue(triggerProps.fieldRef, node)}
        type='hidden'
        name={name}
        value={fieldValue}
        readOnly
      />
      <Input
        ref={triggerRef}
        type='date'
        w='full'
        aria-haspopup='dialog'
        aria-expanded={open}
        disabled={disabled || readOnly}
        required={required}
        css={{
          '&::-webkit-calendar-picker-indicator': {
            pointerEvents: 'none'
          }
        }}
        {...inputProps}
        {...triggerProps}
        onFocus={event => {
          event.stopPropagation()
          setOpen(true)
          triggerProps.onFocus?.(event)
          inputProps.onFocus?.(event)
        }}
        onBlur={event => {
          event.stopPropagation()
          triggerProps.onBlur?.(event)
          inputProps.onBlur?.(event)
        }}
        onChange={event => {
          triggerProps.onChange?.(event)
          const nextDate = event.target.valueAsDate
          if (!nextDate) {
            onRawValueChange(event.target.value)
            return
          }
          onDateSelect(nextDate)
        }}
        value={fieldValue}
      />
    </>
  )
}

export const DatePickerContent = () => {
  const { dateValue, onDateSelect, sidePanel, isDayDisabled, colorPalette, locale, weekStartsOn, todayLabel, defaultPicker, allowMonthPicker, allowYearPicker, showTodayButton, portalRef } = useDatePickerContext()
  const resolvedPortalRef = usePortalledContentRef(portalRef)
  return (
    <PopoverContent portalRef={resolvedPortalRef} width={{ base: '100%', lg: 'max-content' }} role='dialog' aria-label='date picker'>
      <DatePickerArrow />
      <DatePickerBody p={1}>
        <Calendar.Root
          value={dateValue}
          sidePanel={sidePanel}
          colorPalette={colorPalette}
          locale={locale}
          weekStartsOn={weekStartsOn}
          todayLabel={todayLabel}
          defaultPicker={defaultPicker}
          allowMonthPicker={allowMonthPicker}
          allowYearPicker={allowYearPicker}
          showTodayButton={showTodayButton}
          autoFocusDayCell={false}
          onValueChange={value => {
            if (!value) return
            if (value instanceof Date) {
              onDateSelect(value)
              return
            }
            if ('start' in value && value.start) {
              onDateSelect(value.start)
            }
          }}
          isDayDisabled={isDayDisabled}
        />
      </DatePickerBody>
    </PopoverContent>
  )
}

export type DatePickerSimpleProps = DatePickerRootProps

export const DatePickerSimple = forwardRef<HTMLInputElement, DatePickerSimpleProps>(function DatePickerSimple(props, ref) {
  return (
    <DatePickerRoot {...props}>
      <DatePickerAnchor w='full'>
        <DatePickerTrigger fieldRef={ref} />
      </DatePickerAnchor>
      <DatePickerContent />
    </DatePickerRoot>
  )
})

export const DatePicker = {
  Root: DatePickerRoot,
  Simple: DatePickerSimple,
  Trigger: DatePickerTrigger,
  Anchor: DatePickerAnchor,
  Content: DatePickerContent,
  Body: DatePickerBody,
  Arrow: DatePickerArrow
}
