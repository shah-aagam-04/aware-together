<script setup lang="ts">
    const columns = [
        {
            heading: 'About Us',
            text: 'Aware Together Team Fighting Medical Misinformation.',
        },
        {
            heading: 'Home',
            links: [
                { label: 'About Us', to: '#' },
                { label: 'Contact', to: '/contact' },
                { label: 'Blog', to: '/blogs' },
            ],
        },
        {
            heading: 'Contact',
            links: [
                { label: 'Blog', to: '/blogs' },
                { label: 'Contact', to: '/contact' },
                { label: 'Contact Us', to: '/contact' },
            ],
        },
    ]

    const socials = [
        { icon: 'i-lucide-facebook', label: 'Facebook' },
        { icon: 'i-lucide-twitter', label: 'Twitter' },
        { icon: 'i-lucide-instagram', label: 'Instagram' },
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

            <div class="border-t border-white/10 pt-8 text-center">
                <p class="text-sm text-muted">© 2023 Aware Together. All rights reserved.</p>
            </div>
        </UContainer>
    </footer>
</template>
