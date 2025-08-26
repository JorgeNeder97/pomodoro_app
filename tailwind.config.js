/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./app/**/*.{js,ts,jsx,tsx}",
        "./components/**/*.{js,jsx,ts,tsx}",
    ],
    presets: [require("nativewind/preset")],
    theme: {
        extend: {
            colors: {
                primary: {
                    light: "#FFCDD2",
                    normal: "#F44336",
                    dark: "#D32F2F"
                },
                text: {
                    light: "#FFFFFF",
                    dark: "#212121",
                    gray: "#757575",
                },
                accent: "#448AFF",
            },
            boxShadow: {
                xs: "5px 5px 15px black",
            }
        },
    },
    plugins: [],
};
