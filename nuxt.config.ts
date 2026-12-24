const siteUrl = process.env.NUXT_PUBLIC_SITE_URL || 'https://domingougas-product.vercel.app'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  telemetry: false,
  devtools: { enabled: false },
  css: [
    '@fontsource-variable/figtree/index.css',
    '@fontsource/young-serif/index.css',
    '~/assets/main.css',
  ],
  runtimeConfig: {
    mongodbUri: '', // NUXT_MONGODB_URI
    public: { siteUrl, correo: process.env.NUXT_PUBLIC_CORREO || '' },
  },
  // Las páginas se sirven como HTML estático; solo /api/contacto se ejecuta en el servidor.
  routeRules: {
    '/': { prerender: true },
    '/privacidad': { prerender: true },
  },
  app: {
    head: {
      htmlAttrs: { lang: 'es' },
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#5b1024' },
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/icono.svg' }],
    },
  },
})
