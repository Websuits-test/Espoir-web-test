/** @type {import('tailwindcss').Config} */
// Palette taken from the ESPOIR logo: deep navy "E" + slate-blue swoosh.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: {
      sky: { 50: '#F5F7FB', 100: '#E8EDF5', 200: '#D3DCEA', 300: '#A9B9D2', 400: '#6B80A3', 500: '#4F6590', 600: '#3B5478', DEFAULT: '#6B80A3' },
      brand: { light: '#E8EDF5', dark: '#1B2F4B', mid: '#3B5478', soft: '#F5F7FB', ink: '#1A2433', muted: '#64748B', sky: '#6B80A3' }
    },
    fontFamily: { sans: ['Manrope', 'system-ui', 'sans-serif'], display: ['Fraunces', 'Georgia', 'serif'] },
    boxShadow: { soft: '0 10px 30px -12px rgba(27,47,75,.16)', lift: '0 18px 40px -14px rgba(27,47,75,.26)' } } },
  plugins: []
};
