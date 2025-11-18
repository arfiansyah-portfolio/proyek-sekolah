// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/supabase'],
  supabase: {
    // Your Supabase URL and Key might be here or in .env
    url: process.env.SUPABASE_URL,
    key: process.env.SUPABASE_KEY,

    // --> ADD THIS SECTION <--
    redirectOptions: {
      login: '/admin/login', // Specify your actual login page
      callback: '/confirm',  // Default, usually okay
      exclude: ['/', '/arsip-berita', '/berita/*', '/ppdb'], // Pages anyone can see
    }
    // ----------------------
  },
})
