// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  css: ["~/assets/css/main.css"],
  modules: [
    "@nuxt/icon",
    "@nuxt/fonts",
    "@nuxt/image",
    "@nuxt/ui",
    "@nuxt/content",
  ],
  fonts: {
    families: [
      {
        name: "Inter",
        provider: "google",
      },
    ],
    defaults: {
      weights: ["400 900"],
      subsets: ["cyrillic-ext", "cyrillic", "latin-ext", "latin"],
    },
  },
  image: {
    quality: 80,
    format: ["webp"],
    screens: {
      sm: 640,
      md: 768,
      lg: 1024,
      xl: 1280,
      "2xl": 1536,
    },
    domains: ["unsplash.com"],
  },
});
