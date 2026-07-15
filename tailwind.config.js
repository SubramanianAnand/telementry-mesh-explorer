/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0B0E14',
        panel: '#121826',
        panelLine: '#232C3D',
        mist: '#8792A2',
        offwhite: '#EDF0F5',
        cyan: '#4FD1C5',
        amber: '#F5A623',
        violet: '#8B7FD6',
        rose: '#E8697D',
        moss: '#6FCF97',
        slate: '#5D6B85'
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace']
      }
    }
  },
  plugins: []
}
