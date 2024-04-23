import { defineStyle, defineStyleConfig } from '@chakra-ui/react'

const inputOutlineStyle = defineStyle(({ colorScheme }) => ({
  borderColor: 'gray.300',
  background: 'white',
  rounded: 'lg',
  shadow: 'xs',
  textColor: 'gray.500',
  _hover: {
    textColor: 'gray.900',
  },
  _focus: {
    textColor: 'gray.900',
    borderColor: `${colorScheme}.500`,
    ringColor: `${colorScheme}.500`,
  },
  _disabled: {
    _hover: {
      textColor: 'gray.500',
    },
    borderColor: 'gray.300',
    background: 'gray.50',
    opacity: 1,
    textColor: 'gray.500',
  }
}))

export const textareaTheme = defineStyleConfig({ variants: { outline: inputOutlineStyle } })