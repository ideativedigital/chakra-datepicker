import { defineSlotRecipe } from '@chakra-ui/react'

export const calendarRecipe = defineSlotRecipe({
  className: 'chakra-datepicker-calendar',
  slots: ['header', 'month', 'year', 'navButton', 'controls', 'wrapper', 'todayIndicator', 'monthGrid', 'yearGrid', 'pickerHeaderRow', 'panel', 'sidePanel', 'footer', 'todayButton'],
  base: {
    wrapper: {
      display: 'flex',
      flexDirection: 'column',
      gap: 3,
      p: 3,
      borderRadius: 'xl',
      borderWidth: '1px',
      borderColor: 'border.subtle',
      bg: 'bg.panel',
      width: '100%'
    },
    year: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      bg: 'transparent',
      color: 'colorPalette.fg',
      borderWidth: '1px',
      borderColor: 'transparent',
      borderRadius: 'md',
      h: 10,
      minW: 10,
      px: 3,
      py: 2,
      fontSize: 'sm',
      fontWeight: 'medium',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      '&[role=gridcell]': {
        w: 'full',
        minW: 0,
        minH: 10
      },
      _hover: {
        bg: 'colorPalette.subtle',
        borderColor: 'colorPalette.muted',
        boxShadow: 'inset 0 0 0 1px var(--chakra-colors-color-palette-muted)'
      },
      _active: {
        bg: 'colorPalette.subtle'
      },
      _focusVisible: {
        boxShadow: 'inset 0 0 0 1px var(--chakra-colors-color-palette-emphasized)'
      },
      '&[data-active=true], &[aria-selected=true], &[aria-pressed=true]': {
        bg: 'colorPalette.emphasized',
        color: 'colorPalette.fg',
        fontWeight: 'semibold',
        borderColor: 'colorPalette.emphasized',
        boxShadow: 'none'
      }
    },
    month: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      bg: 'transparent',
      color: 'colorPalette.fg',
      borderWidth: '1px',
      borderColor: 'transparent',
      borderRadius: 'md',
      h: 10,
      minW: 10,
      px: 3,
      py: 2,
      fontSize: 'sm',
      fontWeight: 'medium',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      '&[role=gridcell]': {
        w: 'full',
        minW: 0,
        minH: 10
      },
      _hover: {
        bg: 'colorPalette.subtle',
        borderColor: 'colorPalette.muted',
        boxShadow: 'inset 0 0 0 1px var(--chakra-colors-color-palette-muted)'
      },
      _active: {
        bg: 'colorPalette.subtle'
      },
      _focusVisible: {
        boxShadow: 'inset 0 0 0 1px var(--chakra-colors-color-palette-emphasized)'
      },
      '&[data-active=true], &[aria-selected=true], &[aria-pressed=true]': {
        bg: 'colorPalette.emphasized',
        color: 'colorPalette.fg',
        fontWeight: 'semibold',
        borderColor: 'colorPalette.emphasized',
        boxShadow: 'none'
      }
    },
    controls: {
      flex: 1,
      display: 'flex',
      gap: 2,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center'
    },
    navButton: {
      border: 0,
      cursor: 'pointer',
      borderRadius: 'full',
      minW: 8,
      h: 8
    },
    header: {
      textAlign: 'center',
      fontSize: 'xs',
      color: 'fg.muted',
      fontWeight: 'semibold',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minH: 8
    },
    todayIndicator: {
      bg: `colorPalette.fg`,
      w: '2px',
      h: '2px',
      borderRadius: 'full'
    },
    monthGrid: {
      gap: 1,
      m: 'auto',
      w: 'full'
    },
    yearGrid: {
      gap: 1,
      m: 'auto',
      w: 'full'
    },
    pickerHeaderRow: {
      alignItems: 'center',
      justifyContent: 'center'
    },
    panel: {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 4,
      width: 'full'
    },
    sidePanel: {
      minW: '220px'
    },
    footer: {
      display: 'flex',
      justifyContent: 'flex-end',
      mt: 1,
      pt: 2,
      borderTopWidth: '1px',
      borderTopColor: 'border.subtle'
    },
    todayButton: {
      borderRadius: 'md'
    }
  }
})
