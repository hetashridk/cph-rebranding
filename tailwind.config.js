/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'brand-yellow': '#fada8a',
                'brand-peach': '#faad8c',
                'brand-coral': '#fa8d8c',
                'brand-blue': '#82d4ee',
                'brand-green': '#97d89f',
                'warm-bg': '#fffaf5',
                'warm-gray': '#333333',
                'warm-gray-muted': '#666666',
            },
            borderRadius: {
                'brand': '16px',
            },
            fontFamily: {
                'jakarta': ['"Plus Jakarta Sans"', 'sans-serif'],
            },
            animation: {
                'fade-in': 'fadeIn 1s ease-out forwards',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0', transform: 'translateY(20px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
            },
        },
    },
    plugins: [],
}
