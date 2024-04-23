import { defineStyle, defineStyleConfig } from '@chakra-ui/react'

const baseStyle = defineStyle({
  borderRadius: 'lg',
  bg: 'gray.900',
  py: 2,
  px: 3,
  fontWeight: 'semibold',
  textColor: 'white',
  fontSize: 'sm',
  // borderColor: 'gray.100',
  // borderWidth: '1px',
  // shadow: 'lg',
})

export const tooltipTheme = defineStyleConfig({ baseStyle })