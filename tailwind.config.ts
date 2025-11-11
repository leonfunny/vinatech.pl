import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0f1220",
        panel: "#151935",
        ink: "#e9ecff",
        muted: "#a9b1d6",
        accent: {
          DEFAULT: "#6ea8fe",
          2: "#8e7dff",
        },
        good: "#47d4a3",
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        heading: ['var(--font-raleway)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
