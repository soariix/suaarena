/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx,css}",
    ],
    theme: {
        extend: {
            colors: {
                brand: {
                    // Couro de sela - marrom principal
                    brown: '#8B4513',
                    leather: '#5C2008',
                    // Meia-noite - azul escuro
                    navy: '#0D1B2A',
                    denim: '#1A3A6B',
                    // Ferrugem / laranja queimado
                    orange: '#C0521F',
                    // Vermelho escuro / sangue de boi
                    red: '#8C1515',
                    crimson: '#6B0F0F',
                    // Pergaminho / couro claro
                    cream: '#F0E4C4',
                    light: '#D9B478',
                    sand: '#E8D5A8',
                    // Dourado velho / latão
                    gold: '#9B7B22',
                },
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                display: ['Poppins', 'system-ui', 'sans-serif'],
            },
            backgroundImage: {
                'leather-texture': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='4'%3E%3Crect width='4' height='4' fill='%23000' opacity='0.03'/%3E%3C/svg%3E\")",
            },
            borderRadius: {
                '2xl': '1rem',
                '3xl': '1.5rem',
            },
            keyframes: {
                marquee: {
                    '0%': { transform: 'translateX(0)' },
                    '100%': { transform: 'translateX(-50%)' },
                },
            },
            animation: {
                marquee: 'marquee 28s linear infinite',
            },
        },
    },
    safelist: [
        'hover:bg-brand-leather',
        'hover:bg-brand-navy',
        'hover:text-white',
        'focus:ring-brand-orange',
    ],
    plugins: [],
}
