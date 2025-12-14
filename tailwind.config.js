/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}',
    './components/**/*.{vue,js,ts,jsx,tsx}'
  ],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px'
      }
    },
    extend: {
      height: {
        dvh: '100dvh',
        svh: '100svh',
        lvh: '100lvh'
      },
      minHeight: {
        dvh: '100dvh',
        svh: '100svh',
        lvh: '100lvh'
      },
      maxHeight: {
        dvh: '100dvh',
        svh: '100svh',
        lvh: '100lvh'
      },
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))'
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))'
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))'
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))'
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))'
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))'
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))'
        },
        zinc: {
          50: '#fafafa',
          100: '#e9e9e9',
          200: '#e4e4e7',
          300: '#d4d4d8',
          400: '#a1a1aa',
          500: '#71717a',
          600: '#52525b',
          700: '#3f3f46',
          800: '#1e1e2e',
          900: '#18181b',
          950: '#09090b'
        },
        sidebar: {
          DEFAULT: 'hsl(var(--sidebar-background))',
          foreground: 'hsl(var(--sidebar-foreground))',
          primary: 'hsl(var(--sidebar-primary))',
          'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
          accent: 'hsl(var(--sidebar-accent))',
          'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
          border: 'hsl(var(--sidebar-border))',
          ring: 'hsl(var(--sidebar-ring))'
        },
        'add-button': {
          DEFAULT: 'hsl(var(--add-button-bg))',
          text: 'hsl(var(--add-button-text))',
          hover: 'hsl(var(--add-button-bg-hover))'
        },
        'main-orange': '#ed7b47',
        'main-orange-dark': '#d95213',
        'dark-blue': '#04134c',
        'main-blue': '#1b4390',
        'main-secondary': '#3b5bdb',
        'text-grey-light': '#999999',
        'text-grey': '#151414',
        'text-grey-dark': '#333333',
        'baby-blue': '#007bff',
        'baby-blue-hover': '#d2e7ff',
        white: '#fff',
        'light-white': '#f4f4f4',
        black: '#000000',
        warning: {
          DEFAULT: 'hsl(var(--warning))',
          light: 'hsl(var(--warning-light))',
          hover: 'hsl(var(--warning-hover))'
        },
        error: {
          DEFAULT: '#dc3545',
          light: '#ffe9eb'
        },
        success: '#4CAF50',
        processing: '#2196F3',
        info: '#03A9F4'
      },
      backgroundImage: {
        'pickup2-gradient': 'linear-gradient(180deg, #1b358f 0%, #3c61e0 100%)',
        'pickup2-gradient-2': 'linear-gradient(292.87deg, #1b358f 14.83%, #3c61e0 85.17%)',
        'pc2-blue-secondary': 'linear-gradient(135deg, #3b5bdb, #4c6ef5)',
        'pc2-orange-button': 'linear-gradient(90deg, #fa902e 0%, #bf6816 100%)',
        'pc2-blue': 'linear-gradient(30.08deg, #242155 19.76%, #262d60 36.97%, #44c7f1 129.27%)'
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)'
      },
      keyframes: {
        'accordion-down': {
          from: {
            height: 0
          },
          to: {
            height: 'var(--radix-accordion-content-height)'
          }
        },
        'accordion-up': {
          from: {
            height: 'var(--radix-accordion-content-height)'
          },
          to: {
            height: 0
          }
        }
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out'
      }
    }
  },
  plugins: [require('tailwindcss-animate')]
}
