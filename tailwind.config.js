/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        // tomiwa: Professional FoodInsights color palette
        primary: {
          DEFAULT: '#0FA46B', // Primary green
          dark: '#0A6A45',    // Deep green
        },
        neutral: {
          dark: '#22213A',    // Neutral dark
        },
        soft: {
          bg: '#FBFDF9',      // Soft background
        },
        navy: {
          50: '#f0f4ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81',
        },
      },
      fontFamily: {
        // tomiwa: Professional typography using Inter
        'sans': ['var(--font-inter)', 'system-ui', 'sans-serif'],
        'inter': ['var(--font-inter)', 'sans-serif'],
      },
      spacing: {
        // tomiwa: Custom spacing for 260px sidebar
        '65': '16.25rem', // 260px
      },
    },
  },
  plugins: [],
};
