const config = {
  theme: {
    extend: {
      colors: {
        sidebar: "#0F172A",
        "sidebar-active": "#1E293B",
        "page-bg": "#F8FAFC",
        "card-bg": "#FFFFFF",
        border: "#E2E8F0",
        "text-primary": "#0F172A",
        "text-muted": "#64748B",
        "primary-blue": "#1E3A8A",
        "secondary-orange": "#D97706",
        "success-green": "#059669",
        "danger-red": "#DC2626",
      },
      fontFamily: {
        sans: ["var(--font-ibm-plex-sans)", "sans-serif"],
        display: ["var(--font-plus-jakarta-sans)", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        md: "6px",
        lg: "8px",
        xl: "8px",
        "2xl": "8px",
        "3xl": "8px",
        "4xl": "8px",
      },
    },
  },
};

export default config;
