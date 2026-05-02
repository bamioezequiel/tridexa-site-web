export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#00BFFF",
        dark: "#05070A",
        card: "#0B0F14",
        border: "#1A222C",
      },
      boxShadow: {
        glow: "0 0 12px rgba(0,191,255,0.5)",
        soft: "0 10px 25px rgba(0,0,0,0.6)",
      },
    },
  },
  plugins: [],
};