<script setup lang="ts">
    const navLinks = [
        { label: 'Home', to: '/' },
        { label: 'Events', to: '/events' },
        { label: 'Get Involved', to: '/get-involved' },
        { label: 'Blog', to: '/blogs' },
        { label: 'Contact', to: '/contact' },
        { label: 'Log in', to: '#' },
    ]
</script>

<template>
    <header class="shadow-soft-sm sticky top-0 z-50 w-full bg-white">
        <UContainer class="flex h-20 items-center justify-between">
            <NuxtLink to="/" class="flex items-center gap-2">
                <img
                    src="/images/landing/logo.jpg"
                    alt="Aware Together logo"
                    class="size-12 rounded-full object-cover"
                />
                <span class="text-brand text-xl font-bold">Aware Together</span>
            </NuxtLink>

            <nav class="hidden items-center gap-2 lg:flex">
                <NuxtLink
                    v-for="link in navLinks"
                    :key="link.label"
                    :to="link.to"
                    class="hover:text-brand flex items-center gap-1 px-3 py-2 text-sm font-medium text-[#474551] transition-colors"
                >
                    {{ link.label }}
                    <UIcon v-if="link.icon" :name="link.icon" class="size-4" />
                </NuxtLink>
            </nav>

            <UButton
                to="#"
                label="Donate Now"
                class="bg-brand hover:bg-brand-dark rounded-full px-6 py-2.5 text-sm font-medium text-white"
            />
        </UContainer>
    </header>
</template>
