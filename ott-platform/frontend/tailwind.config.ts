import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        netflix: {
          red: '#E50914',
          black: '#141414',
          dark: '#0a0a0a',
          gray: '#808080',
        },
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(to top, #141414 0%, transparent 60%)',
      },
    },
  },
  plugins: [],
};

export default config;
