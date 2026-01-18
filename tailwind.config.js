/** @type {import('tailwindcss').Config} */
export default {
    darkMode: 'class',
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                canvas: {
                    app: '#0F0F11', // Deep Charcoal (almost black but softer)
                    card: '#161618',
                    border: '#27272A',
                    DEFAULT: '#0F0F11'
                },
                secondary: '#1A1A1A',
                highlight: {
                    yellow: '#d9f99d', // Neon Yellow/Lime
                    pink: '#f472b6',   // Hot Pink
                    blue: '#60a5fa',   // Electric Blue
                    purple: '#c084fc'  // Bright Purple
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
            backgroundImage: {
                'grid-pattern': "linear-gradient(to right, #27272A 1px, transparent 1px), linear-gradient(to bottom, #27272A 1px, transparent 1px)",
            },
            animation: {
                'float': 'float 6s ease-in-out infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-20px)' },
                }
            }
        },
    },
    plugins: [],
}
