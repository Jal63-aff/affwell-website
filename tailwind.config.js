/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                bg: '#FFFFFF',
                section: '#F3EFE7',
                accent: '#9BC5A1',
                highlight: '#FFBE7A',
                'text-main': '#333333',
                'text-light': '#666666',
                border: '#E5E5E5',
            },
            fontFamily: {
                heading: ['"Playfair Display"', 'serif'],
                body: ['"Inter"', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
