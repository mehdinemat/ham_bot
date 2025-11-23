import { createMultiStyleConfigHelpers } from '@chakra-ui/react'
import { modalAnatomy } from '@chakra-ui/anatomy'

const { defineMultiStyleConfig, definePartsStyle } = createMultiStyleConfigHelpers(modalAnatomy.keys)

const baseStyle = definePartsStyle(({ colorScheme }) => ({
  overlay: {
    bg: 'rgba(0, 0, 0, 0.4)',
    // backdropFilter: 'blur(8px)'
  },
  dialogContainer: {
    // top: 24,
  },
  dialog: {
    bg: 'white',
    shadow: 'xl',
    rounded: 'xl',
    padding: '6'
  },
  header: {
    margin: 0,
    padding: '0 0 16px 0',
    display: 'flex',
    alignItems: 'center',
    experimental_spaceX: 2,
  },
  closeButton: {},
  body: {
    padding: 0,
    margin: 0,
    experimental_spaceY: 1,
  },
  footer: {
    padding: '32px 0 0 0',
    margin: 0,
    experimental_spaceX: 3,
  },
}))

export const modalTheme = defineMultiStyleConfig({ baseStyle })