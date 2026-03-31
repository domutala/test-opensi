export default defineAppConfig({
  ui: {
    colors: {
      primary: "blue",
      neutral: "neutral",
    },
    footer: {
      slots: {
        root: "border-t border-default",
        left: "text-sm text-muted",
        top: "lg:py-2 py-2",
      },
    },
  },
  seo: {
    siteName: "Nuxt Docs Template",
  },
  header: {
    title: "",
    to: "/docs/introduction",
    logo: {
      alt: "",
      light: "",
      dark: "",
    },
    search: true,

    links: [
      {
        icon: "i-simple-icons-github",
        to: "https://github.com/domutala/test-opensi",
        target: "_blank",
        "aria-label": "GitHub",
      },
    ],
  },
  footer: {
    credits: `© ${new Date().getFullYear()} - by [domutala](https://github.com/domutala)`,
    colorMode: true,
    links: [
      {
        icon: "i-simple-icons-linkedin",
        to: "https://www.linkedin.com/in/domutala",
        target: "_blank",
        "aria-label": "Worcable on LinkedIN",
      },

      {
        icon: "i-simple-icons-github",
        to: "https://github.com/domutala/test-opensi",
        target: "_blank",
        "aria-label": "Worcable on GitHub",
      },
    ],
  },
  toc: {
    title: "Table of Contents",
    bottom: {
      title: "Community",
      edit: "https://github.com/domutala/test-opensi/docs/main/content",
      links: [
        {
          icon: "i-lucide-star",
          label: "Star on GitHub",
          to: "https://github.com/domutala/test-opensi",
          target: "_blank",
        },
      ],
    },
  },
});
