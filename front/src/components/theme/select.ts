import { createMultiStyleConfigHelpers } from '@chakra-ui/react'
import { selectAnatomy } from '@chakra-ui/anatomy'

const { defineMultiStyleConfig, definePartsStyle } = createMultiStyleConfigHelpers(selectAnatomy.keys)

const baseStyle = definePartsStyle(({ colorScheme }) => ({
  field: {
    height: 10,
    shadow: 'xs',
    bg: 'red',
    borderColor: `red.300`,
    _hover: {
      borderColor: `red.300`,
    },
    _focus: {
      borderColor: `red.300`,
    },
    _active: {
      borderColor: `red.300`,
    },
    _selected: {
      borderColor: `red.300`,
    },
  },
  icon: {},
}))

export const selectTheme = defineMultiStyleConfig({ baseStyle })