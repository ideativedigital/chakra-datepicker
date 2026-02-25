import type { Meta, StoryObj } from '@storybook/react'
import React, { useState } from 'react'
import { Box, Button, HStack, Text, VStack } from '@chakra-ui/react'
import { DatePicker } from '../src/date-picker'

const meta: Meta<typeof DatePicker.Simple> = {
  title: 'ChakraDatepicker/DatePicker',
  component: DatePicker.Simple,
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

type Story = StoryObj<typeof DatePicker.Simple>

export const SingleDate: Story = {
  args: {
    defaultValue: '2026-02-10'
  }
}

export const UncontrolledDefault: Story = {
  args: {
    defaultValue: '2026-02-10'
  }
}

export const WithDisabledDays: Story = {
  args: {
    isDayDisabled: day => day.getDay() === 0 || day.getDay() === 6
  }
}

export const ControlledValue: Story = {
  render: () => {
    const [value, setValue] = useState('2026-02-10')
    return (
      <VStack align='start'>
        <DatePicker.Simple value={value} onValueChange={setValue} />
        <Text fontSize='sm'>Selected: {value}</Text>
      </VStack>
    )
  }
}

export const ControlledOpenState: Story = {
  render: () => {
    const [open, setOpen] = useState(false)
    return (
      <VStack align='start'>
        <HStack>
          <Button size='sm' onClick={() => setOpen(prev => !prev)}>
            Toggle Picker
          </Button>
          <Text fontSize='sm'>open: {String(open)}</Text>
        </HStack>
        <DatePicker.Simple open={open} onOpenChange={setOpen} defaultValue='2026-02-10' />
      </VStack>
    )
  }
}

export const CompoundUsage: Story = {
  render: args => (
    <DatePicker.Root {...args}>
      <DatePicker.Anchor w='full'>
        <DatePicker.Trigger />
      </DatePicker.Anchor>
      <DatePicker.Content />
    </DatePicker.Root>
  ),
  args: {
    defaultValue: '2026-02-10'
  }
}

export const WithSidePanel: Story = {
  args: {
    sidePanel: (
      <Box p='4' minW='220px'>
        <Text fontSize='sm'>Custom side panel content</Text>
      </Box>
    )
  }
}

export const WithColorPalette: Story = {
  args: {
    defaultValue: '2026-02-10',
    colorPalette: 'teal'
  }
}

export const FormFieldUsage: Story = {
  render: () => (
    <form
      onSubmit={event => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        alert(`submitted date=${data.get('travelDate')}`)
      }}>
      <VStack align='start'>
        <DatePicker.Simple name='travelDate' defaultValue='2026-02-10' />
        <Button type='submit' size='sm'>
          Submit
        </Button>
      </VStack>
    </form>
  )
}

export const ReadOnlyAndDisabled: Story = {
  render: args => (
    <HStack align='start'>
      <DatePicker.Simple {...args} readOnly defaultValue='2026-02-10' />
      <DatePicker.Simple {...args} disabled defaultValue='2026-02-10' />
    </HStack>
  ),
  args: {
    colorPalette: 'purple'
  }
}
