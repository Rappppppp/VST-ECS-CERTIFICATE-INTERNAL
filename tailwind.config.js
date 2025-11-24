/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./**/*.{js,jsx}"],
    theme: {
        extend: {
            colors: {
                orange: {
                    DEFAULT: "#f1562a",
                },
                blue: {
                    DEFAULT: "#00406c",
                },
                "orange-primary": { DEFAULT: "#FF6B35" },
                "navy-primary": { DEFAULT: "#1F3A52" },
                "navy-dark": { DEFAULT: "#0F1F2E" },
            },
        },
    },
    plugins: [],
};
