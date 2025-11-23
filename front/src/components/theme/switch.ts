import { createMultiStyleConfigHelpers } from '@chakra-ui/react'
import { switchAnatomy } from '@chakra-ui/anatomy'

const { defineMultiStyleConfig, definePartsStyle } = createMultiStyleConfigHelpers(switchAnatomy.keys)

const baseStyle = definePartsStyle(({ colorScheme }) => ({
  container: {
  },
  thumb: {
    shadow: 'sm',
    bg: 'white',
    rounded: 'full',
  },
  track: {
    bg: `gray.100`,
    _hover: {
      bg: `gray.200`,
    },
    _checked: {
      bg: `${colorScheme}.500`,
      _hover: {
        bg: `${colorScheme}.600`,
      },
    },
  },
}))

export const switchTheme = defineMultiStyleConfig({ baseStyle })