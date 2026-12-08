export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { ink: "#09090F", panel: "#11111D", line: "#2a2542" },
    fontFamily: { display: ["Sora", "sans-serif"], sans: ["Inter", "system-ui", "sans-serif"] },
    keyframes: { float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-10px)" } } },
    animation: { float: "float 6s ease-in-out infinite" },
  } },
};
