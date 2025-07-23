/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  safelist: [
    // Hero gradients
    'from-blue-600', 'via-cyan-500', 'to-teal-400',
    
    // Primary button gradients
    'from-purple-500', 'to-pink-400',
    'from-purple-600', 'to-pink-500',
    
    // Secondary button gradients  
    'from-orange-500', 'to-red-400',
    'from-orange-600', 'to-red-500',
    
    // Social highlights gradients
    'from-blue-400', 'to-cyan-500',
    'from-purple-400', 'to-violet-500',
    
    // Navigation card gradients
    'from-amber-500', 'to-orange-500',
    'from-red-500', 'to-pink-500', 
    'from-purple-500', 'to-indigo-500',
    
    // Border colors for navigation cards
    'border-amber-200', 'hover:border-amber-200',
    'border-red-200', 'hover:border-red-200',
    'border-purple-200', 'hover:border-purple-200',
    'border-orange-200', 'hover:border-orange-200',
    
    // Additional gradient directions and hover states
    'bg-gradient-to-r', 'bg-gradient-to-br', 'bg-gradient-to-bl',
    'hover:from-blue-700', 'hover:via-cyan-600', 'hover:to-teal-500',
    'hover:from-amber-600', 'hover:to-orange-600',
    'hover:from-red-600', 'hover:to-pink-600',
    'hover:from-purple-600', 'hover:to-indigo-600',
    
    // Text gradient classes
    'bg-clip-text', 'text-transparent',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
        },
        secondary: {
          50: '#fdf4ff',
          100: '#fae8ff',
          200: '#f5d0fe',
          300: '#f0abfc',
          400: '#e879f9',
          500: '#d946ef',
          600: '#c026d3',
          700: '#a21caf',
          800: '#86198f',
          900: '#701a75',
        },
      },
    },
  },
  plugins: [],
} 