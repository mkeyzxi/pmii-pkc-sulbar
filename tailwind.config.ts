import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1d376a',
        secondary: '#eecf1f',
        'primary-dark': '#152554',
        'primary-light': '#2a4a8a',
      },
    },
  },
  plugins: [],
};

export default config;
