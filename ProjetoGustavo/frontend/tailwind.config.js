/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class', // Configurado para suportar o class-based Dark Mode
    theme: {
        extend: {
            colors: {
                logistics: {
                    green: '#39FF14', // Verde Neon para Estoque
                    yellow: '#FFEA00' // Amarelo vibrante para Despachado
                }
            }
        },
    },
    plugins: [],
}
