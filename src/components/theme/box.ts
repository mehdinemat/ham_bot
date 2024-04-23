import { defineStyle, defineStyleConfig } from '@chakra-ui/react'

const variants = {
  gray: defineStyle({
    bg: 'gray.50',
    rounded: 'xl',
  }),
}

export const boxTheme = defineStyleConfig({ variants })