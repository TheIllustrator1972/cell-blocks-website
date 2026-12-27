import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: ["class"],
  mode: "jit",
  theme: {
    extend: {
      fontFamily: { sans: ["var(--font-nunito)", "sans-serif"] },
      colors: {
        "light-background": "#FCF7E8",
        "dark-background": "#292621",
        "light-app-name-text": "#FFFFFF",
        "dark-app-name-text": "#000000",
        "light-coming-soon-text": "#5C564C",
        "dark-coming-soon-text": "#E8E0D0",
        "light-copytight-text": "#5C564C",
        "dark-copytight-text": "#D9D0C0",
        "block-yellow": "#FFD62E",
        "block-green": "#6BCC66",
        "block-orange": "#FF9E33",
        "block-pink": "#FA8C94",
        "block-blue": "#61BDF5",
        "block-red": "#ED6161",
        "block-given": "#C7C7C7",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
