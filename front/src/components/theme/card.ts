import { cardAnatomy } from '@chakra-ui/anatomy';
import { createMultiStyleConfigHelpers } from '@chakra-ui/react';

const { defineMultiStyleConfig, definePartsStyle } = createMultiStyleConfigHelpers(cardAnatomy.keys);

const baseStyle = definePartsStyle(({ colorScheme }) => ({
  container: {
    bg: 'white',
    borderWidth: '1px',
    borderColor: 'gray.200',
  },
  body: {
    p: 5,
  },
  footer: {},
  header: {},
}));

const sizes = {
  sm: definePartsStyle({
    container: {
      borderRadius: 'md',
    },
  }),
  md: definePartsStyle({
    container: {
      borderRadius: 'lg',
    },
  }),
  lg: definePartsStyle({
    container: {
      borderRadius: 'lg',
    },
  }),
};

export const cardTheme = defineMultiStyleConfig({ baseStyle, sizes });
