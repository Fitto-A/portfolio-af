/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: ['class'],
    content: ['./pages/**/*.{js,jsx}', './components/**/*.{js,jsx}', './app/**/*.{js,jsx}', './src/**/*.{js,jsx}'],
    prefix: '',
    theme: {
        container: {
            screens: {
                sm: '640px',
                // => @media (min-width: 640px) { ... }

                md: '768px',
                // => @media (min-width: 768px) { ... }

                lg: '1024px',
                // => @media (min-width: 1024px) { ... }

                xl: '1900px',
                // => @media (min-width: 1280px) { ... }

                '2xl': '2100px',
                // => @media (min-width: 1536px) { ... }
            },
        },
        extend: {
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
            },
            colors: {
                blue: {
                    DEFAULT: '#434d66',
                },
                black: {
                    100: '#C0C5D8',
                    200: '#434d66',
                    250: '#55638B',
                    300: '#363F59',
                    400: '#2F364C',
                    450: '#272D3F',
                    500: '#191d29',
                    DEFAULT: '#191d29',
                    550: '#1D2435',
                    600: '#141924',
                },
                green: {
                    500: '#38aba3',
                    DEFAULT: '#38aba3',
                    700: '#236C67',
                },
                orange: {
                    200: '#FCD0A1',
                    300: '#F79F79',
                    DEFAULT: '#ee6c4d',
                },
                purple: {
                    300: '#A690A4',
                    DEFAULT: '#886D86',
                },
                yellow: {
                    200: '#F1FEC6',
                    DEFAULT: '#F7D08A',
                },
                rose: {
                    DEFAULT: '#B5446E',
                },
            },
            borderRadius: {
                lg: 'var(--radius)',
                md: 'calc(var(--radius) - 2px)',
                sm: 'calc(var(--radius) - 4px)',
            },
            keyframes: {
                'accordion-down': {
                    from: { height: '0' },
                    to: { height: 'var(--radix-accordion-content-height)' },
                },
                'accordion-up': {
                    from: { height: 'var(--radix-accordion-content-height)' },
                    to: { height: '0' },
                },
                rotate: {
                    '0%': { transform: 'rotate(0deg) scale(10)' },
                    '100%': { transform: 'rotate(-360deg) scale(10)' },
                },
            },
            animation: {
                'accordion-down': 'accordion-down 0.2s ease-out',
                'accordion-up': 'accordion-up 0.2s ease-out',
                'ping-slow': 'ping 2s cubic-bezier(0, 0, 0.2, 1) infinite',
                rotate: 'rotate 10s linear infinite',
            },
        },
    },
    plugins: [require('tailwindcss-animate')],
};
