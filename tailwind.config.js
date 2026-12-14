/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Lora"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        // Primary Noel Crimson Red (#B91C16) + Warm Cream (#DFCEB9)
        teal: {
          50: '#FCF5F4',
          100: '#F8E4E2',
          200: '#F0C5C1',
          300: '#E29892',
          400: '#D05B54',
          500: '#B91C16',
          600: '#A31712',
          700: '#88130F',
          800: '#71120E',
          900: '#5C110E',
          950: '#350806',
        },
        // Secondary Pine Forest Olive (#535033)
        indigo: {
          50: '#F6F6F0',
          100: '#EAEAD9',
          200: '#D5D4B6',
          300: '#B8B68B',
          400: '#979464',
          500: '#77744B',
          600: '#5E5B3A',
          700: '#535033',
          800: '#424029',
          900: '#353322',
          950: '#201D11',
        },
        // Warm Gingerbread Gold (#B28459) & Cream (#DFCEB9)
        amber: {
          50: '#FAF6F0',
          100: '#F2E8DB',
          200: '#DFCEB9',
          300: '#CEB08E',
          400: '#BC936A',
          500: '#B28459',
          600: '#996D45',
          700: '#7E5736',
          800: '#65462D',
          900: '#4F3724',
          950: '#2B1D12',
        },
        // Supporting Pine / Winter Teal
        sky: {
          50: '#F4F6F1',
          100: '#E4EAD9',
          200: '#C9D5B5',
          300: '#A7BA8B',
          400: '#839B65',
          500: '#647C48',
          600: '#535033',
          700: '#414028',
          800: '#333220',
          900: '#272619',
          950: '#1A1910',
        },
        noel: {
          cream: '#DFCEB9',
          red: '#B91C16',
          gold: '#B28459',
          pine: '#535033',
          espresso: '#201D11',
        },
      },
    },
  },
  plugins: [],
};
