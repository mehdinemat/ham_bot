import { createMultiStyleConfigHelpers } from '@chakra-ui/react'
import { tagAnatomy } from '@chakra-ui/anatomy'

const { defineMultiStyleConfig, definePartsStyle } = createMultiStyleConfigHelpers(tagAnatomy.keys)

const baseStyle = definePartsStyle(({ colorScheme }) => ({
  container: {
    rounded: 'full',
    px: '2',
    lineHeight: '18px',
  },
  closeButton: {},
  label: {},
}))

const variants = {
  outline: definePartsStyle(({ colorScheme }) => ({
    container: {
      boxShadow: 'inset 0 0 0px 1.5px var(--badge-color)'
    },
    closeButton: {},
    label: {},
  }))
}

export const tagTheme = defineMultiStyleConfig({ baseStyle, variants })