import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@tremor/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        accent: "#7DD2FC",
        background: "#EEE9E3",
        offWhite: "#FFFCF3",
      },
    },
  },
  plugins: [],
};
