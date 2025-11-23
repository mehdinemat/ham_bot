import { defineStyleConfig } from "@chakra-ui/react"

export const buttonTheme = defineStyleConfig({
  baseStyle: {
    fontWeight: 'medium',
    rounded: 'lg',
  },
  variants: {
    setting: ({ colorScheme }) => ({
      px: 3,
      py: 2,
      lineHeight: 0,
      _hover: {
        bg: `${colorScheme}.100`,
      },
    }),
    tab: ({ colorScheme }) => ({
      px: 3,
      py: 0,
      height: 8,
      lineHeight: 0,
      _hover: {
        bg: `${colorScheme}.100`,
      },
    }),
    ghost: {
      // height: 10,
      // paddingInline: '16px',
    },
    outline: ({ colorScheme }) => ({
      // height: 10,
      // paddingInline: '16px',
      shadow: 'xs',
      bg: 'white',
      borderColor: `${colorScheme}.300`,
      _hover: {
        bg: `${colorScheme}.50`,
      },
      _active: {
        bg: `${colorScheme}.100`,
      },
    }),
    solid: {
      // height: 10,
      paddingInline: '16px',
    },
    link: ({ colorScheme }) => ({
      textColor: `${colorScheme}.600`,
      textDecoration: 'none',
      _hover: {
        textColor: `${colorScheme}.700`,
        textDecoration: 'none',
      },
      _focus: {
        textColor: `${colorScheme}.600`,
      }
    }),
  },
  defaultProps: {
    colorScheme: "blue",
  }
})