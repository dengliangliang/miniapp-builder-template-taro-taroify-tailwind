export const tokens = {
  global: {
    color: {
      palette: {
        brand: {
          "50": "#eef9ff",
          "100": "#d7eeff",
          "500": "#2f6fed",
          "600": "#2459bf",
          "700": "#1d478f",
        },
        neutral: {
          "0": "#ffffff",
          "50": "#f8fafc",
          "100": "#e2e8f0",
          "500": "#64748b",
          "900": "#0f172a",
        },
      },
    },
    space: {
      page: "24px",
      cardPadding: "24px",
      cardGap: "12px",
    },
    radius: {
      card: "32px",
      pill: "999px",
    },
    shadow: {
      card: "0 16px 40px rgba(15, 23, 42, 0.08)",
    },
    typography: {
      family: {
        sans: '"Inter", "Segoe UI", sans-serif',
      },
      size: {
        eyebrow: "12px",
        title: "28px",
        heading: "16px",
        body: "14px",
        bodySm: "12px",
      },
      lineHeight: {
        tight: "1.2",
        body: "1.6",
      },
      weight: {
        medium: "500",
        semibold: "600",
        bold: "700",
      },
      letterSpacing: {
        tight: "-0.01em",
        wide: "0.04em",
      },
    },
    motion: {
      easeStandard: "cubic-bezier(0.2, 0, 0, 1)",
    },
    icon: {
      size: {
        sm: "16px",
        md: "20px",
        lg: "28px",
      },
    },
  },
  theme: {
    brandDefault: {
      brand: {
        accent: {
          base: "#2f6fed",
          emphasis: "#2459bf",
          soft: "#d7eeff",
        },
      },
      icon: {
        default: "#0f172a",
        brand: "#2f6fed",
      },
      component: {
        taroify: {
          primary: "#2f6fed",
          primaryText: "#ffffff",
          radius: "32px",
        },
      },
    },
    dark: {
      color: {
        surface: {
          page: "#08111f",
          card: "#102033",
        },
        text: {
          primary: "#f8fafc",
          secondary: "#cbd5e1",
        },
        border: {
          subtle: "#1e293b",
        },
      },
    },
    light: {
      color: {
        surface: {
          page: "#f8fafc",
          card: "#ffffff",
        },
        text: {
          primary: "#0f172a",
          secondary: "#64748b",
        },
        border: {
          subtle: "#e2e8f0",
        },
      },
    },
  },
} as const;
export type Tokens = typeof tokens;
