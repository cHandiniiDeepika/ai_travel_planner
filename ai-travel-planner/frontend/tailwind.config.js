export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        saffron: '#D5A64A',
        indigo: '#123C46',
        cream: '#F3F5F2',
        moss: '#197B78',
        terracotta: '#C97855',
      },
      boxShadow: {
        soft: '0 18px 45px rgba(14, 49, 55, 0.12)',
      },
      fontFamily: {
        sans: ['Manrope', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
