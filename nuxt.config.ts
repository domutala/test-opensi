// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    "./src/module",

    "@nuxt/eslint",
    "@nuxt/image",
    "@nuxt/ui",
    "@nuxt/content",
    "@nuxtjs/i18n",
    "nuxt-og-image",
    "nuxt-llms",
    "@nuxtjs/mcp-toolkit",
  ],

  devtools: { enabled: true },

  css: ["~/assets/css/main.css"],

  content: {
    build: {
      markdown: {
        toc: {
          searchDepth: 1,
        },
      },
    },
  },

  experimental: {
    asyncContext: true,
  },

  compatibilityDate: "2024-07-11",

  nitro: {
    prerender: {
      routes: ["/"],
      crawlLinks: true,
      autoSubfolderIndex: false,
    },
  },

  eslint: {
    config: {
      stylistic: {
        commaDangle: "never",
        braceStyle: "1tbs",
      },
    },
  },

  llms: {
    domain: "https://docs-template.nuxt.dev/",
    title: "Nuxt Docs Template",
    description:
      "A template for building documentation with Nuxt UI and Nuxt Content.",
    full: {
      title: "Nuxt Docs Template - Full Documentation",
      description: "This is the full documentation for the Nuxt Docs Template.",
    },
    sections: [
      {
        title: "Getting Started",
        contentCollection: "docs",
        contentFilters: [
          { field: "path", operator: "LIKE", value: "/getting-started%" },
        ],
      },
      {
        title: "Essentials",
        contentCollection: "docs",
        contentFilters: [
          { field: "path", operator: "LIKE", value: "/essentials%" },
        ],
      },
    ],
  },

  mcp: {
    name: "Docs template",
  },

  vite: {
    optimizeDeps: {
      include: [
        "@vueuse/core",
        "lodash", // CJS
      ],
    },
  },

  i18n: {
    defaultLocale: "fr",
    strategy: "prefix",
    experimental: { localeDetector: "localeDetector.ts" },

    locales: [
      { code: "en", name: "English", file: "en.json", dir: "ltr" },
      { code: "fr", name: "Français", file: "fr.json", dir: "ltr" },
      { code: "es", name: "Español", file: "es.json", dir: "ltr" },
    ],
  },
});
