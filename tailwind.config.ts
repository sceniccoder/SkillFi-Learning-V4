import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // SkillFi Brand Colors
        primary: {
          black: '#0B0B0B',
          red: '#C1121F',
          darkRed: '#8B0000',
        },
        accent: {
          crimson: '#C1121F',
          darkCrimson: '#9B0F18',
          neonBlue: '#3B82F6',
          electricPurple: '#A855F7',
        },
        neutral: {
          offWhite: '#F5F5F5',
          lightGray: '#D1D1D1',
          mediumGray: '#808080',
          darkGray: '#1A1A1A',
        },
        status: {
          high: '#22C55E',
          medium: '#F59E0B',
          low: '#EF4444',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'red-gradient': 'linear-gradient(135deg, #C1121F 0%, #8B0000 100%)',
      },
    },
  },
  plugins: [],
}
export default config
