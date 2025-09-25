/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "hsl(210 40% 96.1%)",
        foreground: "hsl(210 40% 14.9%)",
        muted: {
          DEFAULT: "hsl(210 40% 64.9%)",
          foreground: "hsl(210 40% 14.9%)"
        },
        accent: "hsl(214 78.9% 52%)",
        border: "hsl(210 40% 90%)",
        primary: {
          DEFAULT: "hsl(220 89.8% 40%)",
          foreground: "hsl(0 0% 100%)"
        },
        surface: "hsl(0 0% 100%)",
        destructive: {
          DEFAULT: "hsl(358 60% 55%)",
          foreground: "hsl(0 0% 100%)"
        },
        secondary: {
          DEFAULT: "hsl(210 40% 96.1%)",
          foreground: "hsl(210 40% 14.9%)"
        }
      },
      borderRadius: {
        lg: "16px",
        md: "10px",
        sm: "6px",
        xl: "24px"
      },
      spacing: {
        lg: "20px",
        md: "12px",
        sm: "8px",
        xl: "32px"
      },
      boxShadow: {
        card: "0 4px 8px hsla(0, 0%, 0%, 0.08)",
        dialog: "0 10px 20px hsla(0, 0%, 0%, 0.1)"
      },
      animation: {
        "fade-in": "fadeIn 250ms cubic-bezier(0.22,1,0.36,1)",
        "slide-in": "slideIn 400ms cubic-bezier(0.22,1,0.36,1)"
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" }
        },
        slideIn: {
          "0%": { transform: "translateY(10px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" }
        }
      }
    },
  },
  plugins: [],
}