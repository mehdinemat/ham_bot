import { createMultiStyleConfigHelpers } from '@chakra-ui/react'
import { sliderAnatomy } from '@chakra-ui/anatomy'

const { defineMultiStyleConfig, definePartsStyle } = createMultiStyleConfigHelpers(sliderAnatomy.keys)

const baseStyle = definePartsStyle(({ colorScheme }) => ({
  container: {},
  filledTrack: {},
  mark: {
    bg: 'blue.500',
    textColor: 'blue.500',
    fontSize: 'xs',
  },
  thumb: {
    borderColor: `${colorScheme}.600`,
    borderWidth: `1.5`,
    shadow: 'none',
  },
  track: {},
}))

export const sliderTheme = defineMultiStyleConfig({ baseStyle })