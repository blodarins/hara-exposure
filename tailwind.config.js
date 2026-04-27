export default {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./index.html",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#0a1f33',
        'bg-soft': '#0c1e2e',
        panel: 'hsl(209, 62%, 10%)',
        'panel-2': '#0e2235',
        line: 'rgba(255, 247, 230, 0.12)',
        'line-strong': 'rgba(255, 247, 230, 0.2)',
        text: '#fff7e6',
        'text-soft': 'rgba(255, 247, 230, 0.68)',
        accent: '#fff7e6',
        'accent-ink': '#0a1b2c',
        success: '#8fd19b',
        warning: '#e7c67b',
        danger: '#e58b8b',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 3s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'flow': 'flow 3s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        flow: {
          '0%': { strokeDashoffset: '1000' },
          '100%': { strokeDashoffset: '0' },
        },
      },
    },
  },
  plugins: [],
}
