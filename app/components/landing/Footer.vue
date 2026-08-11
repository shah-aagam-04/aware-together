<script setup lang="ts">
    const year = new Date().getFullYear()

    const columns = [
        {
            heading: 'Aware Together',
            text: 'A 501(c)(3) nonprofit fighting medical misinformation through community education and fact-checking research.',
        },
        {
            heading: 'Quick Links',
            links: [
                { label: 'Home', to: '/' },
                { label: 'Events', to: '/events' },
                { label: 'Get Involved', to: '/get-involved' },
                { label: 'Blog', to: '/blogs' },
            ],
        },
        {
            heading: 'Contact',
            links: [
                { label: 'Contact Us', to: '/contact' },
                { label: 'Email Us', to: 'mailto:awaretogether22@gmail.com' },
                { label: 'Donate', to: '/' },
            ],
        },
    ]

    const socials = [
        { icon: 'i-lucide-instagram', label: 'Instagram' },
        { icon: 'i-lucide-facebook', label: 'Facebook' },
        { icon: 'i-lucide-twitter', label: 'Twitter' },
    ]
</script>

<template>
    <footer class="bg-ink py-12 text-muted">
        <UContainer class="flex flex-col gap-12">
            <div class="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                <div v-for="col in columns" :key="col.heading" class="flex flex-col gap-4">
                    <h4 class="text-mint text-lg font-medium">{{ col.heading }}</h4>
                    <p v-if="col.text" class="text-sm text-muted">{{ col.text }}</p>
                    <ul v-if="col.links" class="flex flex-col gap-2">
                        <li v-for="link in col.links" :key="link.label">
                            <NuxtLink
                                :to="link.to"
                                class="text-sm text-muted transition-colors hover:text-white"
                            >
                                {{ link.label }}
                            </NuxtLink>
                        </li>
                    </ul>
                </div>

                <div class="flex flex-col gap-4">
                    <h4 class="text-mint text-lg font-medium">Follow</h4>
                    <div class="flex items-center gap-4">
                        <NuxtLink
                            v-for="social in socials"
                            :key="social.label"
                            to="#"
                            :aria-label="social.label"
                            class="text-muted transition-colors hover:text-white"
                        >
                            <UIcon :name="social.icon" class="size-6" />
                        </NuxtLink>
                    </div>
                </div>
            </div>

            <div class="flex flex-col items-center gap-2 border-t border-white/10 pt-8 text-center">
                <p class="text-sm text-muted">
                    &copy; {{ year }} Aware Together. All rights reserved.
                </p>
                <p class="text-xs text-muted">
                    Aware Together is a 501(c)(3) nonprofit organization.
                </p>
                <NuxtLink
                    to="#"
                    class="text-xs text-muted transition-colors hover:text-white"
                >
                    Privacy Policy
                </NuxtLink>
            </div>
        </UContainer>
    </footer>
</template>
