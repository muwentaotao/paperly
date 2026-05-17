import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        paper: "#f8f5ef",
        ink: "#1f2933",
        cinnabar: "#a84b35",
        jade: "#2f6f63",
      },
    },
  },
  plugins: [],
};

export default config;
