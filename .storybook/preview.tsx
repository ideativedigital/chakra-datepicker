import { ChakraProvider, defaultSystem } from '@chakra-ui/react'
import type { Preview } from '@storybook/react'
import React from 'react'

const preview: Preview = {
  tags: ['autodocs'],
  parameters: {
    docs: {
      source: {
        type: 'dynamic'
      },
      canvas: {
        sourceState: 'shown'
      }
    }
  },
  decorators: [
    Story => (
      <ChakraProvider value={defaultSystem}>
        <Story />
      </ChakraProvider>
    )
  ]
}

export default preview
