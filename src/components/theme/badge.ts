import { defineStyle, defineStyleConfig } from '@chakra-ui/react'

const baseStyle = defineStyle({
  rounded: 'full',
  px: '2'
})

export const badgeTheme = defineStyleConfig({ baseStyle })