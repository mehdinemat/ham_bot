import { createMultiStyleConfigHelpers, defineStyle, defineStyleConfig } from '@chakra-ui/react'
import { inputAnatomy } from '@chakra-ui/anatomy'

const { defineMultiStyleConfig, definePartsStyle } = createMultiStyleConfigHelpers(inputAnatomy.keys)

const inputOutlineStyle = definePartsStyle(({ colorScheme }) => ({
  colorScheme: 'gray',
  element: {
    color: 'gray.500',
    h: 11,
  },
  addon: {
    borderColor: `gray.300`,
    background: 'white',
    rounded: 'lg',
    shadow: 'xs',
    textColor: 'gray.600',
    h: 11,
  },
  field: {
    borderColor: `gray.300`,
    background: 'white',
    rounded: 'lg',
    minH: 11,
    shadow: 'xs',
    textColor: 'gray.900',
    _hover: {
      textColor: 'gray.900',
      borderColor: `gray.300`,
    },
    _focus: {
      textColor: 'gray.900',
      borderColor: `${colorScheme}.500`,
      ringColor: `${colorScheme}.500`,
      boxShadow: '',
    },
    _placeholder: {
      color: 'gray.400'
    },
    _disabled: {
      _hover: {
        textColor: 'gray.500',
      },
      borderColor: 'gray.300',
      background: 'gray.50',
      opacity: 1,
      textColor: 'gray.500',
    },
    _readOnly: {
      background: 'gray.50',
    }
  },
}))

const baseStyle = defineStyleConfig(({ colorScheme }) => ({
  baseStyle: {
    color: `gray.900`,
    borderColor: `${colorScheme}.300`,
  }
}))

export const inputTheme = defineMultiStyleConfig({
  defaultProps: {
    colorScheme: 'gray',
  }, baseStyle: baseStyle, variants: { outline: inputOutlineStyle }
})