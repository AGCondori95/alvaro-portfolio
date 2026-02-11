/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Puedes personalizar colores aquí para que coincidan con tu marca personal
        brand: {
          dark: "#0f172a", // Un azul pizarra muy profundo
          accent: "#6366f1", // Indigo vibrante para botones y links
        },
      },
      fontFamily: {
        // Ideal para un perfil de Software Developer
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
