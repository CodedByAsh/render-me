import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@tremor/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        
        accent: "#D6DB26",
        background: "#EEE9E3",
        offWhite: "#FFFCF3",
      },
    },
  },
  plugins: [],
};
