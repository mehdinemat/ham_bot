import { createMultiStyleConfigHelpers } from '@chakra-ui/react'
import { tabsAnatomy } from '@chakra-ui/anatomy'

const { defineMultiStyleConfig, definePartsStyle } = createMultiStyleConfigHelpers(tabsAnatomy.keys)

const baseStyle = definePartsStyle(({ colorScheme }) => ({
  indicator: {
  },
  root: {
  },
  tab: {
  },
  tablist: {
  },
  tabpanel: {
  },
  tabpanels: {
  },
}))

const variants = {
  line: definePartsStyle(({ colorScheme }) => ({
    indicator: {
    },
    root: {
    },
    tab: {
      p: 3,
      fontWeight: 'medium',
    },
    tablist: {
      borderBottomWidth: 1,
      borderBottomColor: 'gray.200',
    },
    tabpanel: {
    },
    tabpanels: {
    },
  }))
}

export const tabTheme = defineMultiStyleConfig({ baseStyle, variants })