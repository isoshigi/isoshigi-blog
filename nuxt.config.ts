// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  ssr: true,
  modules: [
    '@nuxt/content',
    '@nuxt/icon',
    '@nuxt/image',
    '@nuxtjs/tailwindcss',
    'nuxt-og-image',
  ],
  css: [
    'destyle.css',
    '~/assets/css/tailwind.css',
  ],
  ogImage: {
    fonts: [
      'Orbitron:700',
      'Share+Tech+Mono:400',
      'Noto+Sans+JP:400',
      'Noto+Sans+JP:700',
    ],
  },
  nitro: {
    preset: 'static',
  },
})