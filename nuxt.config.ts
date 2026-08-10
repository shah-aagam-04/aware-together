// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    compatibilityDate: '2025-07-15',
    devtools: { enabled: true },
    modules: ['@nuxt/ui', '@nuxt/image', '@nuxt/eslint'],
    css: ['./assets/css/main.css'],
    ui: {
        colorMode: false,
    },
    vite: {
        optimizeDeps: {
            include: ['better-auth/client/plugins', 'better-auth/vue', 'zod'],
        },
    },
})
