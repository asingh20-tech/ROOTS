module.exports = {
  content: ["./src/**/*.{html,js,ts,jsx,tsx}"],
  corePlugins: {
    preflight: true,
  },
  theme: {
    extend: {
      // ROOTS brand tokens. Values live in CSS variables (tailwind.css for
      // light, theme.css for dark) so one palette drives every page.
      colors: {
        roots: Object.fromEntries(
          ["ink", "muted", "faint", "line", "surface", "canvas", "paper",
            "forest", "forest-deep", "gold", "error"].map((name) => [
            name,
            `rgb(var(--roots-${name}) / <alpha-value>)`,
          ]),
        ),
      },
      fontFamily: {
        display: ["Lora", "Georgia", "serif"],
        body: ["Inter", "Helvetica", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};
