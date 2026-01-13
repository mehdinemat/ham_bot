import { extendTheme } from "@chakra-ui/react";

const theme = extendTheme({
  fonts: {
    heading: "'Kalameh', sans-serif",
    body: "'Kalameh', sans-serif",
  },
  styles: {
    global: {
      "@font-face": [
        {
          fontFamily: "Kalameh",
          src: "url('/fonts/Kalameh-Thin.ttf') format('truetype')",
          fontWeight: 100,
          fontStyle: "normal",
        },
        {
          fontFamily: "Kalameh",
          src: "url('/fonts/Kalameh-Regular.ttf') format('truetype')",
          fontWeight: 400,
          fontStyle: "normal",
        },
        {
          fontFamily: "Kalameh",
          src: "url('/fonts/Kalameh-Bold.ttf') format('truetype')",
          fontWeight: 700,
          fontStyle: "normal",
        },
        {
          fontFamily: "Kalameh",
          src: "url('/fonts/Kalameh-Black.ttf') format('truetype')",
          fontWeight: 900,
          fontStyle: "normal",
        },
      ],
    },
  },
});

export default theme;
