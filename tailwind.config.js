/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Be Vietnam Pro"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        // Primary Dusty Rose (#D98B99) & Sakura Pink (#F2BDCB)
        teal: {
          50: '#FDF6F8',
          100: '#FAE8EE',
          200: '#F2BDCB',
          300: '#E7A3B4',
          400: '#DF95A5',
          500: '#D98B99',
          600: '#C87384',
          700: '#AE5B6C',
          800: '#8D4655',
          900: '#6D3440',
          950: '#3D1B23',
        },
        // Secondary Dusty Slate Blue (#8AA6BF)
        indigo: {
          50: '#F4F7FA',
          100: '#E6EEF5',
          200: '#CBD9E6',
          300: '#ACC2D6',
          400: '#98B3CA',
          500: '#8AA6BF',
          600: '#6F8FA9',
          700: '#57758F',
          800: '#425B70',
          900: '#314454',
          950: '#1C2833',
        },
        // Tertiary Sky Aqua (#79C7D9)
        sky: {
          50: '#F2FAFC',
          100: '#DEF3F8',
          200: '#BCE5EF',
          300: '#97D5E4',
          400: '#79C7D9',
          500: '#5BB4C8',
          600: '#4397AA',
          700: '#347A8A',
          800: '#2A616E',
          900: '#224E59',
          950: '#15343C',
        },
        // Warm Peach (#F2C4B3) accents
        peach: {
          50: '#FEF7F4',
          100: '#FCECE5',
          200: '#F7D7CA',
          300: '#F2C4B3',
          400: '#E7A68F',
          500: '#D8886E',
        },
      },
    },
  },
  plugins: [],
};
