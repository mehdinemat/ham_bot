import { createMultiStyleConfigHelpers } from '@chakra-ui/react'
import { tableAnatomy } from '@chakra-ui/anatomy'

const { defineMultiStyleConfig, definePartsStyle } = createMultiStyleConfigHelpers(tableAnatomy.keys)

const baseStyle = definePartsStyle(({ colorScheme }) => ({
  caption: {},
  table: {
    // bg: 'transparent',
  },
  tbody: {},
  td: {},
  tfoot: {},
  th: {},
  thead: {},
  tr: {},
}))

const variants = {
  simple: definePartsStyle((props) => {
    const { colorScheme } = props
    return {
      caption: {},
      table: {
        borderCollapse: 'collapse',
      },
      tbody: {},
      td: {
        borderColor: 'gray.200',
        borderBottomWidth: 0,
      },
      tfoot: {},
      th: {
        borderBottomWidth: 0,
        borderColor: 'gray.200'
      },
      thead: {
        rounded: 'xl',
        bg: 'gray.100',
        borderColor: 'gray.200',
        borderTopWidth: 0,
        borderBottomWidth: 1,
      },
      tr: {
        textColor: 'gray.600',
        fontWeight: 'normal',
        borderBottomWidth: 1,
        borderColor: 'gray.200',
        _last: {
          borderBottomWidth: 0,
        },
      },
    }
  }),
  ghost: definePartsStyle((props) => {
    const { colorScheme } = props
    return {
      caption: {},
      table: {},
      tbody: {},
      td: {
        borderColor: 'gray.200',
        borderBottomWidth: 0,
      },
      tfoot: {},
      th: {
        borderBottomWidth: 0,
        borderColor: 'gray.200',
      },
      thead: {
        bg: 'transparent',
        borderColor: 'gray.400',
        borderTopWidth: 0,
        borderBottomWidth: 1,
      },
      tr: {
        textColor: 'gray.600',
        fontWeight: 'normal',
        borderBottomWidth: 1,
        borderColor: 'gray.200',
        _last: {
          borderBottomWidth: 0,
        },
      },
    }
  })
}

export const tableTheme = defineMultiStyleConfig({ baseStyle, variants })