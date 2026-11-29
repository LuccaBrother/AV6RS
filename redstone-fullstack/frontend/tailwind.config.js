/** Paleta e fontes idênticas às do site original. */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        amarelo: { DEFAULT: "#fff2a9", 2: "#ffe978" },
        vermelho: { DEFAULT: "#aa0f01", 2: "#7a0a00" },
        texto: "#2b2b2b", branco: "#fffdf2", bege: "#f3e6b0", cinza: "#3a3a3a",
      },
      fontFamily: {
        pixel: ["var(--font-pixel)", "Courier New", "monospace"],
        body: ["var(--font-nunito)", "system-ui", "sans-serif"],
      },
      boxShadow: { bloco: "6px 6px 0 #7a0a00" },
    },
  },
  plugins: [],
};
