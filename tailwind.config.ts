import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bgPrimary: "#090b10",
        bgSecondary: "#11161e",
        surface: "#191f28",
        textPrimary: "#f2efe9",
        gold: "#bd9564",
        goldSoft: "#d8bd98",
      },
      fontFamily: {
        head: ["var(--font-head)"],
        body: ["var(--font-body)"],
      },
      backgroundImage: {
        'radial-gradient': 'radial-gradient(circle at 50% 0%, rgba(154, 168, 183, 0.10), transparent 60%)',
      }
    },
  },
  plugins: [],
};
export default config;
