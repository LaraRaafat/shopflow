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
        "amoon-red": "#E8000E",
        "amoon-black": "#080808",
        "amoon-dark": "#111111",
      },
    },
  },
  plugins: [],
};

export default config;
