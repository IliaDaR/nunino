/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: "var(--font-sans)",
        serif: "var(--font-serif)",
        mono: "var(--font-mono)",
      },
      lineHeight: {
        tight: "var(--leading-tight)",
        normal: "var(--leading-normal)",
        relaxed: "var(--leading-relaxed)",
      },
      fontWeight: {
        normal: "var(--font-weight-normal)",
        medium: "var(--font-weight-medium)",
        semibold: "var(--font-weight-semibold)",
        bold: "var(--font-weight-bold)",
      },
      letterSpacing: {
        tight: "var(--tracking-tight)",
        normal: "var(--tracking-normal)",
        widest: "var(--tracking-widest)",
      },
      spacing: {
        px: "1px",
        0: "0px",
        0.5: "calc(var(--spacing-unit) * 0.5)",
        1: "calc(var(--spacing-unit) * 1)",
        1.5: "calc(var(--spacing-unit) * 1.5)",
        2: "calc(var(--spacing-unit) * 2)",
        2.5: "calc(var(--spacing-unit) * 2.5)",
        3: "calc(var(--spacing-unit) * 3)",
        3.5: "calc(var(--spacing-unit) * 3.5)",
        4: "calc(var(--spacing-unit) * 4)",
        5: "calc(var(--spacing-unit) * 5)",
        6: "calc(var(--spacing-unit) * 6)",
        7: "calc(var(--spacing-unit) * 7)",
        8: "calc(var(--spacing-unit) * 8)",
        9: "calc(var(--spacing-unit) * 9)",
        10: "calc(var(--spacing-unit) * 10)",
        11: "calc(var(--spacing-unit) * 11)",
        12: "calc(var(--spacing-unit) * 12)",
        13: "calc(var(--spacing-unit) * 13)",
        14: "calc(var(--spacing-unit) * 14)",
        15: "calc(var(--spacing-unit) * 15)",
        16: "calc(var(--spacing-unit) * 16)",
        17: "calc(var(--spacing-unit) * 17)",
        18: "calc(var(--spacing-unit) * 18)",
        19: "calc(var(--spacing-unit) * 19)",
        20: "calc(var(--spacing-unit) * 20)",
      },
      borderWidth: {
        DEFAULT: "var(--border-width)",
        0: "0px",
        2: "2px",
        4: "4px",
        8: "8px",
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        success: {
          DEFAULT: "hsl(var(--success))",
          foreground: "hsl(var(--success-foreground))",
        },
        warning: {
          DEFAULT: "hsl(var(--warning))",
          foreground: "hsl(var(--warning-foreground))",
        },
        danger: {
          DEFAULT: "hsl(var(--danger))",
          foreground: "hsl(var(--danger-foreground))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontSize: {
        xxs: "var(--font-xxs)",
        xs: "var(--font-xs)",
        sm: "var(--font-sm)",
        base: "var(--font-base)",
        lg: "var(--font-lg)",
        xl: "var(--font-xl)",
        xxl: "var(--font-xxl)",
        display: "var(--font-display)",
        sharePageHeader: [],
      },
      width: {
        128: "32rem",
        152: "38rem",
      },
      boxShadow: {
        "sm-light": "0 2px 3px -1px rgba(0, 0, 0, 0.05), 0 1px 2px -1px rgba(0, 0, 0, 0.03)",
        "md-light": "0 3px 6px -1px rgba(0, 0, 0, 0.06), 0 2px 4px -1px rgba(0, 0, 0, 0.04)",
        "md-lightest": "0 3px 6px -1px rgba(0, 0, 0, 0.015), 0 2px 4px -1px rgba(0, 0, 0, 0.02)",
        "lg-light": "0 5px 15px -2px rgba(0, 0, 0, 0.06), 0 3px 5px -1px rgba(0, 0, 0, 0.04)",
        "lg-lighter": "0 5px 15px -2px rgba(0, 0, 0, 0.04), 0 3px 5px -1px rgba(0, 0, 0, 0.02)",
        "lg-light-none": "0 5px 15px -2px rgba(0, 0, 0, 0.0), 0 3px 5px -1px rgba(0, 0, 0, 0)",
      },
      animation: {
        "fade-in": "fade-in 0.4s",
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "slow-bounce": "slow-bounce 1.35s infinite",
        "shimmer": "shimmer 2s infinite",
      },
      screens: {
        portrait: {
          raw: "(orientation: portrait)",
        },
        landscape: {
          raw: "(orientation: landscape)",
        },
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: 0 },
          "100%": { opacity: 1 },
        },
        "accordion-down": {
          from: { height: 0 },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: 0 },
        },
        "slow-bounce": {
          "0%,100%": {
            transform: "translateY(-2%)",
            "animation-timing-function": "cubic-bezier(0.8, 0, 1, 1)",
          },
          "50%": {
            transform: "translateY(2%)",
            "animation-timing-function": "cubic-bezier(0.4, 0, 0.4, 1)",
          },
        },
        "shimmer": {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
      },
    },
  },
  variants: {
    extend: {},
  },
  plugins: [
    require("tailwindcss-animate"),
    require("tailwindcss-react-aria-components"),
    require("@tailwindcss/container-queries"),
  ],
};
