import { createMultiStyleConfigHelpers } from '@chakra-ui/react'
import { checkboxAnatomy } from '@chakra-ui/anatomy'

const { defineMultiStyleConfig, definePartsStyle } = createMultiStyleConfigHelpers(checkboxAnatomy.keys)

const baseStyle = definePartsStyle(({ colorScheme }) => ({
  icon: {
    textColor: `${colorScheme}.600`,
  },
  control: {
    rounded: 'md',
    borderColor: 'gray.300',
    borderWidth: 1,
    w: '5',
    h: '5',
    _hover: {
      borderColor: `${colorScheme}.600`,
      bgColor: `${colorScheme}.100`,
    },
    _checked: {
      borderColor: `${colorScheme}.600`,
      bgColor: `${colorScheme}.100`,
      _hover: {
        borderColor: `${colorScheme}.600`,
        bgColor: `${colorScheme}.100`,
      },
    },
    _disabled: {
      borderColor: `gray.300`,
      bgColor: `gray.100`,
      _hover: {
        borderColor: `gray.300`,
        bgColor: `gray.100`,
      },
    },
  }
}))

const variants = {
  circle: definePartsStyle(({ colorScheme }) => ({
    icon: {
      textColor: `white`,
    },
    control: {
      rounded: 'full',
      borderColor: 'gray.300',
      borderWidth: 1,
      w: '5',
      h: '5',
      _hover: {
        borderColor: `${colorScheme}.600`,
        bgColor: `${colorScheme}.100`,
      },
      _checked: {
        borderColor: `${colorScheme}.600`,
        bgColor: `${colorScheme}.600`,
        _hover: {
          borderColor: `${colorScheme}.600`,
          bgColor: `${colorScheme}.600`,
        },
      },
      _disabled: {
        borderColor: `gray.300`,
        bgColor: `gray.300`,
        _hover: {
          borderColor: `gray.300`,
          bgColor: `gray.300`,
        },
      },
    }
  })),
}

export const checkboxTheme = defineMultiStyleConfig({ baseStyle, variants })