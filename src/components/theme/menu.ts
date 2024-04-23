

import { createMultiStyleConfigHelpers, defineStyle } from '@chakra-ui/react'
import { menuAnatomy } from '@chakra-ui/anatomy'

const { definePartsStyle, defineMultiStyleConfig } = createMultiStyleConfigHelpers(menuAnatomy.keys)

const baseStyle = definePartsStyle(({ colorScheme }) => ({
  list: {
    shadow: 'lg',
    rounded: 'lg',
  },
  item: {
    py: 2.5,
    px: 2,
    color: 'gray.900',
    _hover: {
      bg: 'gray.50',
    },
    _focus: {
      bg: 'gray.50',
    },
  },
  divider: {
    borderColor: 'gray.200',
  },
}))

export const menuTheme = defineMultiStyleConfig({ baseStyle })