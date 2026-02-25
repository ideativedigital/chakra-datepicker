import { Box, Flex, HStack, Text, VStack } from '@chakra-ui/react'
import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import { Calendar } from '../src/calendar'
import { CalendarValue } from '../src/calendar/use-calendar'

const meta: Meta<typeof Calendar.Simple> = {
  title: 'ChakraDatepicker/Calendar',
  component: Calendar.Simple,
  parameters: {
    docs: {
      description: {
        component:
          'Recipes: [Calendar recipe](https://github.com/ideativedigital/chakra-datepicker/blob/main/src/calendar/calendar.recipe.ts) · [Calendar day recipe](https://github.com/ideativedigital/chakra-datepicker/blob/main/src/calendar/calendar-day.recipe.ts)'
      }
    }
  }
}

export default meta

type Story = StoryObj<typeof Calendar.Simple>

const controlledWithStateSource = `<Calendar.Simple value={value} isRange onValueChange={setValue} />`

const sidePanel = (
  <Box p='4' minW='220px'>
    <Text fontSize='sm'>Quick options / metadata panel</Text>
  </Box>
)

export const SingleDate: Story = {
  args: {
    value: new Date('2026-02-10T12:00:00.000Z')
  }
}

export const RangeMode: Story = {
  args: {
    value: {
      start: new Date('2026-02-10T12:00:00.000Z'),
      end: new Date('2026-02-15T12:00:00.000Z')
    },
    isRange: true
  }
}

export const ControlledWithState: Story = {
  render: () => {
    const [value, setValue] = useState<CalendarValue>({
      start: new Date('2026-02-10T12:00:00.000Z')
    })
    return (
      <VStack align='start'>
        <Calendar.Simple value={value} isRange onValueChange={setValue} />
        <Text fontSize='sm'>
          start:{' '}
          {'start' in value && value.start ? value.start.toISOString().slice(0, 10) : 'n/a'} end:{' '}
          {'start' in value && value.end ? value.end.toISOString().slice(0, 10) : 'n/a'}
        </Text>
        <Box
          as='pre'
          p='3'
          w='full'
          borderWidth='1px'
          borderColor='border.subtle'
          borderRadius='md'
          bg='bg.muted'
          overflowX='auto'
          fontSize='xs'>
          <code>{controlledWithStateSource}</code>
        </Box>
      </VStack>
    )
  }
}

export const WithSidePanel: Story = {
  render: args => (
    <Calendar.Root {...args}>
      <Calendar.Panel>
        <Flex flex='1' w='full'>
          <Calendar.ActivePicker />
        </Flex>
        <Calendar.SidePanel>{sidePanel}</Calendar.SidePanel>
      </Calendar.Panel>
      <Calendar.TodayButton />
    </Calendar.Root>
  ),
  args: {
    value: new Date('2026-02-10T12:00:00.000Z')
  }
}

export const DisabledWeekends: Story = {
  args: {
    value: new Date('2026-02-10T12:00:00.000Z'),
    isDayDisabled: day => day.getDay() === 0 || day.getDay() === 6
  }
}

export const ColorPaletteTeal: Story = {
  args: {
    value: new Date('2026-02-10T12:00:00.000Z'),
    colorPalette: 'teal'
  }
}

export const MonthPickerOnly: Story = {
  render: args => (
    <Calendar.Root {...args}>
      <Calendar.MonthPicker />
    </Calendar.Root>
  ),
  args: {
    value: new Date('2026-02-10T12:00:00.000Z')
  }
}

export const YearPickerOnly: Story = {
  render: args => (
    <Calendar.Root {...args}>
      <Calendar.YearPicker />
    </Calendar.Root>
  ),
  args: {
    value: new Date('2026-02-10T12:00:00.000Z')
  }
}

export const DefaultMonthPicker: Story = {
  args: {
    value: new Date('2026-02-10T12:00:00.000Z'),
    defaultPicker: 'month'
  }
}

export const DayOnlyNavigation: Story = {
  args: {
    value: new Date('2026-02-10T12:00:00.000Z'),
    allowMonthPicker: false,
    allowYearPicker: false
  }
}

export const PickerSlotPropsOverride: Story = {
  args: {
    value: new Date('2026-02-10T12:00:00.000Z'),
    dayPickerProps: {
      slotProps: {
        weekdayHeader: { color: 'teal.600', fontWeight: 'bold' },
        monthButton: { borderColor: 'teal.500' },
        yearButton: { borderColor: 'teal.500' }
      }
    }
  }
}

export const PickerRenderOverride: Story = {
  args: {
    value: new Date('2026-02-10T12:00:00.000Z'),
    monthPickerProps: {
      render: {
        monthLabel: ({ month }) => `M${month + 1}`
      }
    },
    defaultPicker: 'month'
  }
}

export const CustomLayout: Story = {
  render: args => (
    <Calendar.Root {...args}>
      <Calendar.Panel>
        <HStack align='start' w='full'>
          <VStack align='start' flex='1' w='full'>
            <Text fontSize='sm'>Main view</Text>
            <Calendar.ActivePicker />
          </VStack>
          <Calendar.SidePanel>{sidePanel}</Calendar.SidePanel>
        </HStack>
      </Calendar.Panel>
      <Calendar.TodayButton />
    </Calendar.Root>
  ),
  args: {
    value: new Date('2026-02-10T12:00:00.000Z')
  }
}
