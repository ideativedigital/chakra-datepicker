import {
  createSlotRecipeContext,
  HTMLChakraProps,
  RecipeVariantProps,
  ButtonProps,
  IconButtonProps,
  TextProps,
  StackProps,
  BoxProps,
  GridProps,
  FlexProps
} from '@chakra-ui/react'
import { calendarRecipe } from './calendar.recipe'

const { withProvider, withContext, useStyles } = createSlotRecipeContext({
  key: 'calendar',
  recipe: calendarRecipe
})

interface CalendarRootProps
  extends HTMLChakraProps<'div', RecipeVariantProps<typeof calendarRecipe>> {}

export const CalendarRoot = withProvider<HTMLDivElement, CalendarRootProps>('div', 'wrapper')
export const CalendarHeader = withContext<HTMLSpanElement, TextProps>('span', 'header')
export const CalendarMonthButton = withContext<HTMLButtonElement, ButtonProps>('button', 'month')
export const CalendarYearButton = withContext<HTMLButtonElement, ButtonProps>('button', 'year')
export const CalendarNavButton = withContext<HTMLButtonElement, IconButtonProps>('button', 'navButton')
export const CalendarControls = withContext<HTMLDivElement, StackProps>('div', 'controls')
export const CalendarTodayIndicator = withContext<HTMLDivElement, BoxProps>('div', 'todayIndicator')
export const CalendarMonthGrid = withContext<HTMLDivElement, GridProps>('div', 'monthGrid')
export const CalendarYearGrid = withContext<HTMLDivElement, GridProps>('div', 'yearGrid')
export const CalendarPickerHeaderRow = withContext<HTMLDivElement, FlexProps>('div', 'pickerHeaderRow')
export const CalendarPanelElement = withContext<HTMLDivElement, FlexProps>('div', 'panel')
export const CalendarSidePanelElement = withContext<HTMLDivElement, BoxProps>('div', 'sidePanel')
export const CalendarFooterElement = withContext<HTMLDivElement, FlexProps>('div', 'footer')
export const CalendarTodayButtonElement = withContext<HTMLButtonElement, ButtonProps>('button', 'todayButton')
export const useCalendarStyles = useStyles
