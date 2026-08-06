import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/pages/**/*.{js,ts,jsx,tsx,mdx}', './src/components/**/*.{js,ts,jsx,tsx,mdx}', './src/app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        slate: { 50: '#f8f9fa', 100: '#e9ecef', 200: '#dee2e6', 300: '#ced4da', 400: '#adb5bd', 500: '#6c757d', 600: '#495057', 700: '#343a40', 800: '#262D37', 900: '#1E232A', 950: '#15191f' },
        graphite: { 50: '#f6f7f8', 100: '#eceef0', 200: '#d4d8dc', 300: '#aeb5bc', 400: '#818c96', 500: '#5a6570', 600: '#3d4650', 700: '#262D37', 800: '#1E232A', 900: '#15191f', 950: '#0d1014' },
        amber: { 50: '#fff8e6', 100: '#ffefc2', 200: '#ffe08a', 300: '#ffce4d', 400: '#fbbb1c', 500: '#f2a900', 600: '#cc8e00', 700: '#a67300', 800: '#805800', 900: '#5c4000' },
        orange: { 50: '#fff3e6', 100: '#ffe0bf', 200: '#ffcc99', 300: '#ffb266', 400: '#ff9933', 500: '#FF6B00', 600: '#cc5500', 700: '#994000', 800: '#662b00', 900: '#331500' },
      },
      fontFamily: { sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'], display: ['Space Grotesk', 'Inter', 'sans-serif'], mono: ['JetBrains Mono', 'monospace'] },
      animation: { 'fade-in': 'fadeIn 0.6s ease-out forwards', 'slide-up': 'slideUp 0.6s ease-out forwards', 'bounce-slow': 'bounce 2s infinite' },
      keyframes: { fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } }, slideUp: { '0%': { opacity: '0', transform: 'translateY(40px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } } },
    },
  },
  plugins: [],
}

export default config