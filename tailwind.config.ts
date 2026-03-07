import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        inter: ['var(--font-inter)'],
        bebas: ['var(--font-bebas)'],
        playfair: ['var(--font-playfair)'],
        'roboto-mono': ['var(--font-roboto-mono)'],
        oswald: ['var(--font-oswald)'],
      },
    },
  },
  plugins: [],
};
export default config;