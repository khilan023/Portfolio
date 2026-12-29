/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#16070D',
        burgundy: {
          950: '#1D0810',
          900: '#250D17',
          800: '#3A101F',
          700: '#4A1025',
          600: '#5D132B',
        },
        crimson: {
          DEFAULT: '#8D1838',
          bright: '#A81F44',
          soft: '#7A1631',
        },
        ember: {
          DEFAULT: '#C45A37',
          bright: '#D86E43',
          deep: '#9B3A2A',
        },
        cream: {
          DEFAULT: '#F8F3F0',
          muted: '#C7B8BB',
          subtle: '#A28B91',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      borderColor: {
        rule: 'rgba(248, 243, 240, 0.14)',
        'rule-strong': 'rgba(248, 243, 240, 0.26)',
      },
    },
  },
  plugins: [],
};
