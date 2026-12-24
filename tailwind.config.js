/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./app/**/*.{js,jsx}",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.25rem",
        sm: "1.5rem",
        lg: "2rem",
      },
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1200px",
      },
    },
    extend: {
      colors: {
        canvas: "var(--canvas)",
        surface: "var(--surface)",
        "surface-elevated": "var(--surface-elevated)",
        ink: "var(--ink)",
        "ink-muted": "var(--ink-muted)",
        "ink-subtle": "var(--ink-subtle)",
        line: "var(--line)",
        "line-strong": "var(--line-strong)",
        seal: "var(--seal)",
        "seal-hover": "var(--seal-hover)",
        "seal-soft": "var(--seal-soft)",
        jade: "var(--jade)",
        "jade-soft": "var(--jade-soft)",
        gold: "var(--gold)",
        prim: "var(--ink)",
        second: {
          DEFAULT: "var(--canvas)",
          outline: "var(--line-strong)",
        },
        accent: {
          DEFAULT: "var(--seal)",
          hover: "var(--seal-hover)",
          outline: "var(--seal)",
          foreground: "var(--ink)",
        },
      },
      fontFamily: {
        display: [
          "var(--font-playfair)",
          "var(--font-mincho)",
          "Georgia",
          "serif",
        ],
        mincho: [
          "var(--font-mincho)",
          "var(--font-playfair)",
          "Georgia",
          "serif",
        ],
        calligraphy: [
          "var(--font-calligraphy)",
          "var(--font-playfair)",
          "cursive",
        ],
        sans: ["var(--font-be-vietnam)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "monospace"],
        pixel: ["var(--font-vt323)", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};
