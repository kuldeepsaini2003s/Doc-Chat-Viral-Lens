import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        panel: "#181818",
        surface: "#212121",
        raised: "#2f2f2f",
        line: "#373737",
        muted: "#9a9a9a",
      },
    },
  },
  plugins: [],
};

export default config;
