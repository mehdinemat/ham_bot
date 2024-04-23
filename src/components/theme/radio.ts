import { createMultiStyleConfigHelpers } from '@chakra-ui/react'
import { radioAnatomy } from '@chakra-ui/anatomy'

const { defineMultiStyleConfig, definePartsStyle } = createMultiStyleConfigHelpers(radioAnatomy.keys)

const baseStyle = definePartsStyle(({ colorScheme }) => ({
  container: {
    bg: 'white',
  },
  control: {
    borderColor: 'gray.300',
    borderWidth: '1px',
    bg: 'white',
    _hover: {
      borderColor: `${colorScheme}.600`,
      bg: `${colorScheme}.100`,
    },
    _disabled: {
      bg: 'gray.100',
      borderColor: `gray.300`,
      _hover: {
        bg: 'gray.100',
        borderColor: `gray.300`,
      },
    },
    _checked: {
      bg: 'white',
      color: `${colorScheme}.500`,
      _hover: {
        bg: `${colorScheme}.100`,
        color: `${colorScheme}.500`,
      },
      _disabled: {
        bg: 'gray.100',
        borderColor: `gray.300`,
        color: `gray.300`,
      },
    },
  },
  label: {

  },
}))

export const radioTheme = defineMultiStyleConfig({ baseStyle })