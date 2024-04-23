import { createMultiStyleConfigHelpers } from '@chakra-ui/react'
import { breadcrumbAnatomy } from '@chakra-ui/anatomy'

const { defineMultiStyleConfig, definePartsStyle } = createMultiStyleConfigHelpers(breadcrumbAnatomy.keys)

const baseStyle = definePartsStyle(({ colorScheme }) => ({
  container: {},
  item: {},
  link: {
    textDecoration: 'none',
    _hover: {
      textDecoration: 'none',
    },
  },
  separator: {

  },
}))


export const breadcrumbTheme = defineMultiStyleConfig({ baseStyle })