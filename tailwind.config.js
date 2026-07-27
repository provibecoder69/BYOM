/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
    colors: {
      "on-secondary-fixed": "#001a43",
      "primary-container": "#6d5ef7",
      "on-primary": "#2600a1",
      "error-container": "#93000a",
      "surface-container-low": "#1b1b24",
      "on-error": "#690005",
      secondary: "#afc6ff",
      "on-tertiary-fixed-variant": "#713700",
      "on-secondary": "#002d6c",
      background: "#13121b",
      "surface-container-lowest": "#0e0d16",
      "on-background": "#e5e0ed",
      "on-primary-container": "#fffeff",
      "secondary-fixed-dim": "#afc6ff",
      primary: "#c5c0ff",
      "surface-container": "#201f28",
      "surface-container-highest": "#35343d",
      "tertiary-fixed-dim": "#ffb785",
      "tertiary-container": "#b85d00",
      "primary-fixed": "#e4dfff",
      outline: "#928ea1",
      "on-error-container": "#ffdad6",
      "on-primary-fixed-variant": "#3c23c6",
      "surface-container-high": "#2a2932",
      "surface-bright": "#393842",
      error: "#ffb4ab",
      "primary-fixed-dim": "#c5c0ff",
      "on-surface-variant": "#c8c4d7",
      surface: "#13121b",
      "on-tertiary-fixed": "#301400",
      "inverse-primary": "#5543de",
      "surface-dim": "#13121b",
      "on-secondary-container": "#d5e0ff",
      "inverse-surface": "#e5e0ed",
      "secondary-fixed": "#d9e2ff",
      "surface-tint": "#c5c0ff",
      "on-tertiary": "#502500",
      "on-primary-fixed": "#140067",
      tertiary: "#ffb785",
      "on-tertiary-container": "#fffeff",
      "secondary-container": "#045ecf",
      "on-surface": "#e5e0ed",
      "on-secondary-fixed-variant": "#004398",
      "inverse-on-surface": "#312f39",
      "tertiary-fixed": "#ffdcc6",
      "outline-variant": "#474555",
      "surface-variant": "#35343d"
    },
    borderRadius: {
      DEFAULT: "0.25rem",
      lg: "0.5rem",
      xl: "0.75rem",
      full: "9999px",
      "2xl": "20px"
    },
    spacing: {
      "margin-desktop": "40px",
      "container-max": "1280px",
      gutter: "24px",
      "margin-mobile": "16px",
      unit: "8px"
    },
    fontFamily: {
      "nepali-body": ["Inter"],
      "display-lg-mobile": ["Plus Jakarta Sans"],
      "label-sm": ["Inter"],
      "body-lg": ["Inter"],
      "headline-md": ["Plus Jakarta Sans"],
      "display-lg": ["Plus Jakarta Sans"],
      "body-md": ["Inter"]
    },
    fontSize: {
      "nepali-body": ["18px", {
          lineHeight: "1.8",
          fontWeight: "400"
        }],
      "display-lg-mobile": ["32px", {
          lineHeight: "1.2",
          fontWeight: "700"
        }],
      "label-sm": ["13px", {
          lineHeight: "1",
          letterSpacing: "0.05em",
          fontWeight: "600"
        }],
      "body-lg": ["18px", {
          lineHeight: "1.6",
          fontWeight: "400"
        }],
      "headline-md": ["24px", {
          lineHeight: "1.4",
          fontWeight: "600"
        }],
      "display-lg": ["48px", {
          lineHeight: "1.2",
          letterSpacing: "-0.02em",
          fontWeight: "700"
        }],
      "body-md": ["16px", {
          lineHeight: "1.6",
          fontWeight: "400"
        }]
    }
  }
  },
  plugins: [require("@tailwindcss/forms"), require("@tailwindcss/container-queries")],
};
