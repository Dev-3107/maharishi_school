import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        pine: "#12372a",
        leaf: "#2d6a4f",
        gold: "#c79a3b",
        cream: "#f7f2e7",
        ink: "#17221d",
      },
      boxShadow: {
        soft: "0 24px 80px rgba(18, 55, 42, 0.12)",
      },
    },
  },
  plugins: [],
} satisfies Config;
