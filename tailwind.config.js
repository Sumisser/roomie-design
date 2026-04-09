/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#1677ff",
          hover: "#4096ff",
          active: "#0958d9",
        },
      },
    },
  },
  plugins: [],
};
