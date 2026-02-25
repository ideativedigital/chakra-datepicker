import type { Meta, StoryObj } from '@storybook/react'
import React, { useState } from 'react'
import { Box, Button, HStack, Text, VStack } from '@chakra-ui/react'
import { DateRangePicker } from '../src/date-range-picker'
import { PartialDateRange } from '../src/types'

const meta: Meta<typeof DateRangePicker.Simple> = {
  title: 'ChakraDatepicker/DateRangePicker',
  component: DateRangePicker.Simple,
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

type Story = StoryObj<typeof DateRangePicker.Simple>

export const ControlledRange: Story = {
  args: {
    value: {
      start: new Date('2026-03-01T12:00:00.000Z'),
      end: new Date('2026-03-08T12:00:00.000Z')
    }
  }
}

export const UncontrolledRange: Story = {
  args: {
    defaultValue: {
      start: new Date('2026-03-05T12:00:00.000Z'),
      end: new Date('2026-03-12T12:00:00.000Z')
    }
  }
}

export const InteractiveControlled: Story = {
  render: () => {
    const [range, setRange] = useState<PartialDateRange>({
      start: new Date('2026-03-02T12:00:00.000Z'),
      end: new Date('2026-03-10T12:00:00.000Z')
    })

    return (
      <VStack align='start'>
        <DateRangePicker.Simple value={range} onValueChange={setRange} />
        <Text fontSize='sm'>
          Start: {range.start?.toISOString().slice(0, 10) ?? 'n/a'} | End: {range.end?.toISOString().slice(0, 10) ?? 'n/a'}
        </Text>
      </VStack>
    )
  }
}

export const CloseOnSelect: Story = {
  args: {
    closePickerOnSelect: true,
    defaultValue: {
      start: new Date('2026-03-03T12:00:00.000Z')
    }
  }
}

export const WithColorPalette: Story = {
  args: {
    colorPalette: 'teal',
    defaultValue: {
      start: new Date('2026-03-01T12:00:00.000Z'),
      end: new Date('2026-03-04T12:00:00.000Z')
    }
  }
}

export const WithSidePanel: Story = {
  args: {
    sidePanel: (
      <Box p='4' minW='220px'>
        <Text fontSize='sm'>Week overview and filters go here.</Text>
      </Box>
    ),
    defaultValue: {
      start: new Date('2026-03-01T12:00:00.000Z'),
      end: new Date('2026-03-10T12:00:00.000Z')
    }
  }
}

export const CompoundUsage: Story = {
  render: args => (
    <DateRangePicker.Root {...args}>
      <DateRangePicker.Anchor w='full' minW='300px' position='relative'>
        <DateRangePicker.Trigger />
      </DateRangePicker.Anchor>
      <DateRangePicker.Content />
    </DateRangePicker.Root>
  ),
  args: {
    defaultValue: {
      start: new Date('2026-03-02T12:00:00.000Z'),
      end: new Date('2026-03-10T12:00:00.000Z')
    }
  }
}

export const FormSerialization: Story = {
  render: () => (
    <form
      onSubmit={event => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        alert(
          `submitted start=${data.get('dateStart')?.toString() ?? ''} end=${data.get('dateEnd')?.toString() ?? ''}`
        )
      }}>
      <VStack align='start'>
        <DateRangePicker.Simple startName='dateStart' endName='dateEnd' />
        <Button type='submit' size='sm'>
          Submit
        </Button>
      </VStack>
    </form>
  )
}

export const ControlledOpenState: Story = {
  render: () => {
    const [open, setOpen] = useState(false)
    return (
      <VStack align='start'>
        <HStack>
          <Button size='sm' onClick={() => setOpen(prev => !prev)}>
            Toggle Range Picker
          </Button>
          <Text fontSize='sm'>open: {String(open)}</Text>
        </HStack>
        <DateRangePicker.Simple open={open} onOpenChange={setOpen} />
      </VStack>
    )
  }
}
