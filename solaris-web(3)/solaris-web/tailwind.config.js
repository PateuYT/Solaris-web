/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-outfit)', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'monospace'],
      },
      colors: {
        bg: '#07060f',
        s1: '#0e0c1a',
        s2: '#141228',
        s3: '#1c1838',
        border: '#251f45',
        border2: '#3d3470',
        p1: '#b69fff',
        p2: '#9b7ef8',
        p3: '#7c5cdb',
        p4: '#5b3fb5',
        muted: '#6b5f99',
        muted2: '#9088b8',
      },
      boxShadow: {
        glow: '0 0 40px rgba(124,92,219,0.2)',
        'glow-sm': '0 0 20px rgba(124,92,219,0.15)',
      }
    },
  },
  plugins: [],
}
