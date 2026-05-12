/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "on-surface-variant": "#494551",
        outline: "#7a7582",
        "outline-variant": "#cbc4d2",
        "on-primary": "#ffffff",
        "on-surface": "#1d1b20",
        primary: "#4f378a",
        surface: "#fdf7ff",
        "surface-container-high": "#ece6ee",
        "surface-container-low": "#f8f2fa",
        "surface-container-highest": "#e6e0e9",
        "ember-orange": "#E85D04",
        "molten-amber": "#FFD60A",
        "warm-concrete": "#ECEAE6",
        "light-steel": "#F4F1ED"
      },
      borderRadius: {
        DEFAULT: "0px",
        lg: "0px",
        xl: "0px",
        full: "9999px"
      },
      spacing: {
        unit: "8px",
        lg: "48px",
        sm: "12px",
        md: "24px",
        xs: "4px",
        xl: "80px"
      },
      fontFamily: {
        "body-md": ["DM Sans", "sans-serif"],
        "heading-lg": ["Barlow Condensed", "sans-serif"],
        "display-xl": ["Bebas Neue", "sans-serif"],
        "label-caps": ["Barlow Condensed", "sans-serif"],
        "heading-md": ["Barlow Condensed", "sans-serif"]
      },
      fontSize: {
        "body-md": ["16px", { lineHeight: "150%", fontWeight: "400" }],
        "heading-lg": ["48px", { lineHeight: "110%", letterSpacing: "-0.01em", fontWeight: "800" }],
        "display-xl": ["120px", { lineHeight: "100%", letterSpacing: "0.02em", fontWeight: "700" }],
        "body-lg": ["18px", { lineHeight: "160%", fontWeight: "400" }],
        "label-caps": ["14px", { lineHeight: "100%", letterSpacing: "0.1em", fontWeight: "700" }],
        "heading-md": ["32px", { lineHeight: "120%", fontWeight: "700" }]
      }
    }
  },
  plugins: []
};
