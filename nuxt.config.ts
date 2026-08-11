// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    compatibilityDate: '2025-07-15',
    devtools: { enabled: true },
    modules: ['@nuxt/ui', '@nuxt/image', '@nuxt/eslint'],
    css: ['./assets/css/main.css'],
    ui: {
        colorMode: false,
    },
    fonts: {
        families: [
            { name: 'Fraunces', weights: [400, 600], styles: ['normal', 'italic'] },
            { name: 'Arima Madurai', weights: [400, 500, 700] },
        ],
    },
    vite: {
        optimizeDeps: {
            include: ['better-auth/client/plugins', 'better-auth/vue', 'zod'],
        },
    },
})
