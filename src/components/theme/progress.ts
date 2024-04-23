import { createMultiStyleConfigHelpers } from '@chakra-ui/react'
import { progressAnatomy } from '@chakra-ui/anatomy'

const { defineMultiStyleConfig, definePartsStyle } = createMultiStyleConfigHelpers(progressAnatomy.keys)

const baseStyle = definePartsStyle(({ colorScheme }) => ({
  label: {
    dir: 'ltr',
  },
  filledTrack: {
    rounded: 'full',
  },
  track: {
    rounded: 'full',
  },
}))

export const progressTheme = defineMultiStyleConfig({ baseStyle })