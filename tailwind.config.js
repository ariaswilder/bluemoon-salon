/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{vue,js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'gold': {
                    DEFAULT: '#D4AF37',
                    light: '#F4CF57',
                    dark: '#AA8C2C',
                },
                'dark': {
                    DEFAULT: '#121212', // Slightly darker for more premium feel
                    lighter: '#1E1E1E',
                    card: '#252525'
                },
                'cream': {
                    DEFAULT: '#F5F5DC',
                    light: '#FAF9F6' // Off-white
                },
            },
            fontFamily: {
                serif: ['"Playfair Display"', 'serif'],
                sans: ['Lato', 'sans-serif'],
            },
            backgroundImage: {
                'luxury-gradient': 'linear-gradient(to right, #121212, #1E1E1E)',
            }
        },
    },
    plugins: [],
}
