import { createMultiStyleConfigHelpers } from '@chakra-ui/react'
import { alertAnatomy } from '@chakra-ui/anatomy'

const { defineMultiStyleConfig, definePartsStyle } = createMultiStyleConfigHelpers(alertAnatomy.keys)

const baseStyle = definePartsStyle(({ colorScheme }) => ({
  container: {
    bg: `${colorScheme}.25`,
    borderWidth: '1px',
    borderColor: `${colorScheme}.300`,
    rounded: 'xl',
    padding: 4,
    alignItems: 'start',
  },
  title: {
    fontWeight: 'bold',
    textColor: `${colorScheme}.700`,
  },
  description: {
    textColor: `${colorScheme}.700`,
  },
  icon: {
    color: `${colorScheme}.600`,
  },
}))

export const alertTheme = defineMultiStyleConfig({ baseStyle })