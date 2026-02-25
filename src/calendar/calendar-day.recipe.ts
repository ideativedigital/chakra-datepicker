import { defineRecipe, RecipeVariantProps } from '@chakra-ui/react'

export const calendarDayRecipe = defineRecipe({
  base: {
    borderWidth: '0',
    borderRadius: 'md',
    p: 0,
    bg: 'transparent',
    transition: 'all 0.2s ease',
    color: 'colorPalette.fg',
    fontWeight: 'medium',
    _active: {
      bg: `colorPalette.subtle`
    },
    _disabled: {
      color: 'fg.subtle',
      opacity: 0.45,
      cursor: 'not-allowed'
    },
    _hover: {
      bg: `colorPalette.subtle`,
      boxShadow: 'inset 0 0 0 1px var(--chakra-colors-color-palette-muted)'
    }
  },
  variants: {
    today: {
      true: {
        boxShadow: 'inset 0 0 0 1px var(--chakra-colors-color-palette-emphasized)'
      }
    },
    rangeStart: {
      true: {
        bg: `colorPalette.solid`,
        color: 'colorPalette.contrast',
        borderLeftRadius: 'full',
        borderRightRadius: 'none',
        fontWeight: 'semibold',
        boxShadow: 'none',
        _hover: {
          bg: `colorPalette.solid`
        }
      }
    },
    rangeEnd: {
      true: {
        borderLeftRadius: 'none',
        borderRightRadius: 'full',
        fontWeight: 'semibold',
        bg: `colorPalette.solid`,
        color: 'colorPalette.contrast',
        boxShadow: 'none',
        _hover: {
          bg: `colorPalette.solid`
        }
      }
    },
    inRange: {
      true: {
        bg: `colorPalette.emphasized`,
        color: 'colorPalette.fg',
        boxShadow: 'none',
        borderRadius: 'none',
        _hover: {
          bg: `colorPalette.emphasized`
        }
      }
    },
    selected: {
      true: {
        bg: `colorPalette.solid`,
        color: 'colorPalette.contrast',
        borderRadius: 'full',
        fontWeight: 'semibold',
        boxShadow: 'none',
        _hover: {
          bg: `colorPalette.solid`
        }
      }
    },
    differentMonth: {
      true: {
        color: 'fg.subtle',
        opacity: 0.5
      }
    }
  },
  compoundVariants: [
    {
      rangeStart: true,
      inRange: true,
      css: {
        bg: `colorPalette.solid`,
        color: 'colorPalette.contrast',
        boxShadow: 'none',
        borderTopLeftRadius: 'full',
        borderBottomLeftRadius: 'full',
        borderTopRightRadius: 'none',
        borderBottomRightRadius: 'none'
      }
    },
    {
      rangeEnd: true,
      inRange: true,
      css: {
        bg: `colorPalette.solid`,
        color: 'colorPalette.contrast',
        boxShadow: 'none',
        borderTopRightRadius: 'full',
        borderBottomRightRadius: 'full',
        borderTopLeftRadius: 'none',
        borderBottomLeftRadius: 'none'
      }
    },
    {
      rangeStart: true,
      rangeEnd: true,
      css: {
        borderRadius: 'full'
      }
    },
    {
      rangeStart: true,
      rangeEnd: true,
      inRange: true,
      css: {
        bg: `colorPalette.solid`,
        color: 'colorPalette.contrast',
        boxShadow: 'none',
        borderRadius: 'full'
      }
    }
  ]
})

export type CalendarDayVariantProps = RecipeVariantProps<typeof calendarDayRecipe>
