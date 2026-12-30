/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'fifi-teal': '#009D9A',
        'primary': '#006A68',
        'primary-accessible': '#006A68',
        'primary-teal': '#009D9A',
        'teal-bright': '#5CE0DC',
        'deep-petrol': '#003B3B',
        'midnight-teal': '#002B2C',
        'soft-mint': '#DFF5F1',
        'warm-ivory': '#F8F7F3',
        'slate-tint': '#F3F6F6',
        'charcoal': '#172524',
        'charcoal-muted': '#4A5958',
        'on-surface-variant': '#3D4948',
        'border-subtle': '#DCE4E3',
        'outline': '#BCC9C8',
        'outline-variant': '#E3E2DF',
      },
      fontFamily: {
        sans: ['Poppins', 'system-ui', '-apple-system', 'sans-serif'],
        body: ['Poppins', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
