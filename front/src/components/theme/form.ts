const { defineMultiStyleConfig, definePartsStyle } = createMultiStyleConfigHelpers(formAnatomy.keys)
import { createMultiStyleConfigHelpers } from '@chakra-ui/react'
import { formAnatomy } from '@chakra-ui/anatomy'

const baseStyle = definePartsStyle(({ colorScheme }) => ({
  container: {},
  helperText: {
    marginTop: 0,
    fontSize: 'xs',
  },
  requiredIndicator: {},
}))

export const formTheme = defineMultiStyleConfig({ baseStyle })