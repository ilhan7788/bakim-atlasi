export default defineNuxtConfig({
  compatibilityDate: '2025-07-01',
  devtools: { enabled: true },
  modules: ['@pinia/nuxt'],
  css: ['~/assets/css/main.css'],
  typescript: { strict: true },
  app: { head: { htmlAttrs: { lang: 'tr' }, titleTemplate: '%s | Bakım Atlası', meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }] }, pageTransition: { name: 'page', mode: 'out-in' } },
  runtimeConfig: {
    public: { apiBase: 'http://127.0.0.1:3001/api', firebaseApiKey: '', firebaseAuthDomain: '', firebaseProjectId: '', firebaseAppId: '', firebaseStorageBucket: '', firebaseMessagingSenderId: '' }
  },
  routeRules: {
    '/': { ssr: true }, '/categories': { ssr: true }, '/category/**': { ssr: true }, '/product/**': { ssr: true }, '/search': { ssr: true }, '/brand/**': { ssr: true }, '/campaigns': { ssr: true },
    '/about': { prerender: true }, '/help': { prerender: true }, '/contact': { prerender: true }, '/privacy': { prerender: true }, '/returns': { prerender: true }, '/terms': { prerender: true },
    '/cart': { ssr: false }, '/checkout/**': { ssr: false }, '/checkout': { ssr: false }, '/account/**': { ssr: false }, '/account': { ssr: false }, '/favorites': { ssr: false }, '/login': { ssr: false }, '/register': { ssr: false }, '/forgot-password': { ssr: false }, '/confirmation': { ssr: false }
  },
  nitro: { prerender: { crawlLinks: process.argv.includes('generate'), failOnError: true, concurrency: 2, retry: 2, retryDelay: 200 } }
})
