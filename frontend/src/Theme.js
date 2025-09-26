// src/theme.js
import { extendTheme } from "@chakra-ui/react";

const theme = extendTheme({
  fonts: {
    heading: `'Outfit', sans-serif`,
    body: `'Inter', sans-serif`,
  },
  colors: {
    brand: {
      50: "#E8F1FA",  // biru sangat muda (background)
      100: "#C9E0F5",
      200: "#A9CFF0",
      300: "#88BDEB",
      400: "#4F8DC9", // biru medium
      500: "#1C6EA4", // biru utama (sesuai logo)
      600: "#165A86", 
      700: "#104468",
      800: "#0A2F4A",
      900: "#051A2C", // biru tua hampir hitam
    },
    accent: {
      100: "#749BC2", // biru secondary (dipakai di logo)
      200: "#5E85B0",
    },
    neutral: {
      50: "#F9FAFB",
      100: "#F3F4F6",
      200: "#E5E7EB",
      300: "#D1D5DB",
      400: "#9CA3AF",
      500: "#6B7280",
      600: "#4B5563",
      700: "#374151",
      800: "#1F2937",
      900: "#111827",
    },
  },
  styles: {
    global: {
      body: {
        bgGradient: "linear(to-br, brand.50, brand.100)",
        color: "neutral.800",
        fontFamily: "Inter, sans-serif",
      },
      a: {
        _hover: {
          textDecoration: "none",
          color: "brand.500",
        },
      },
    },
  },
  components: {
    Button: {
      baseStyle: {
        rounded: "full",
        fontWeight: "600",
        transition: "all 0.2s ease-in-out",
      },
      variants: {
        solid: {
          bgGradient: "linear(to-r, brand.400, brand.600)",
          color: "white",
          _hover: {
            bgGradient: "linear(to-r, brand.500, brand.700)",
            transform: "scale(1.05)",
            boxShadow: "xl",
          },
        },
        outline: {
          borderColor: "brand.500",
          color: "brand.600",
          _hover: {
            bg: "brand.50",
          },
        },
        ghost: {
          color: "brand.600",
          _hover: {
            bg: "brand.50",
          },
        },
      },
    },
    Heading: {
      baseStyle: {
        bgGradient: "linear(to-r, brand.400, brand.600)",
        bgClip: "text",
        fontWeight: "700",
      },
    },
    Card: {
      baseStyle: {
        rounded: "2xl",
        shadow: "lg",
        backdropFilter: "blur(12px)",
        bg: "whiteAlpha.800",
        transition: "all 0.25s ease-in-out",
        _hover: {
          shadow: "2xl",
          transform: "translateY(-6px) scale(1.02)",
        },
      },
    },
    Tabs: {
      variants: {
        rounded: {
          tab: {
            rounded: "full",
            px: 4,
            py: 2,
            fontWeight: "600",
            _selected: {
              color: "white",
              bgGradient: "linear(to-r, brand.400, brand.600)",
              shadow: "md",
            },
          },
        },
      },
    },
  },
});

export default theme;
