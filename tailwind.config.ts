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
        bg: 'hsl(240, 10%, 4%)',
        accent: 'hsl(43, 96%, 60%)',
        primary: 'hsl(43, 96%, 50%)',
        surface: 'hsl(240, 10%, 8%)',
        'text-primary': 'hsl(0, 0%, 95%)',
        'text-secondary': 'hsl(0, 0%, 70%)',
      },
      borderRadius: {
        lg: '16px',
        md: '10px',
        sm: '6px',
        full: '9999px',
      },
      boxShadow: {
        card: '0 8px 24px hsla(43, 96%, 50%, 0.12)',
        button: '0 2px 8px hsla(43, 96%, 50%, 0.3)',
      },
      spacing: {
        xs: '4px',
        sm: '8px',
        md: '12px',
        lg: '20px',
        xl: '32px',
      },
    },
  },
  plugins: [],
};

export default config;
