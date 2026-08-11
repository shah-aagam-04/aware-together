<script setup lang="ts">
    const route = useRoute()
    const isNaviOpen = ref(false)

    const navLinks = [
        { label: 'Home', to: '/' },
        { label: 'Events', to: '/events' },
        { label: 'Get Involved', to: '/get-involved' },
        { label: 'Blog', to: '/blogs' },
        { label: 'Contact', to: '/contact' },
        { label: 'Log in', to: '#' },
    ]

    function navLinkClass(to: string) {
        return route.path === to
            ? 'text-brand font-semibold'
            : 'hover:text-brand text-[#474551]'
    }
</script>

<template>
    <header class="shadow-soft-sm sticky top-0 z-50 w-full bg-white">
        <UContainer class="flex h-20 items-center justify-between gap-4">
            <!-- Hamburger — visible below lg only -->
            <UButton
                icon="i-lucide-menu"
                variant="ghost"
                color="neutral"
                aria-label="Open navigation"
                class="lg:hidden -ml-2 shrink-0"
                @click="isNaviOpen = true"
            />

            <NuxtLink to="/" class="flex shrink-0 items-center gap-2">
                <img
                    src="/images/landing/logo.jpg"
                    alt="Aware Together logo"
                    class="size-12 rounded-full object-cover"
                />
                <span class="text-brand text-xl font-bold">Aware Together</span>
            </NuxtLink>

            <!-- Desktop navigation -->
            <nav
                aria-label="Main navigation"
                class="hidden items-center gap-2 lg:flex"
            >
                <NuxtLink
                    v-for="link in navLinks"
                    :key="link.label"
                    :to="link.to"
                    :class="navLinkClass(link.to)"
                    :aria-current="route.path === link.to ? 'page' : undefined"
                    class="flex items-center gap-1 px-3 py-2 text-sm font-medium transition-colors"
                >
                    {{ link.label }}
                    <UIcon v-if="link.icon" :name="link.icon" class="size-4" />
                </NuxtLink>
            </nav>

            <UButton
                to="#"
                label="Donate Now"
                class="bg-brand hover:bg-brand-dark ml-auto shrink-0 rounded-full px-6 py-2.5 text-sm font-medium text-white"
            />
        </UContainer>

        <!-- Mobile slideover -->
        <USlideover v-model:open="isNaviOpen" title="Navigation" side="right">
            <template #body>
                <nav aria-label="Mobile navigation" class="flex flex-col gap-1">
                    <NuxtLink
                        v-for="link in navLinks"
                        :key="link.label"
                        :to="link.to"
                        :class="navLinkClass(link.to)"
                        :aria-current="route.path === link.to ? 'page' : undefined"
                        class="rounded-md px-4 py-3 text-base font-medium transition-colors hover:bg-[#f4f2fc]"
                        @click="isNaviOpen = false"
                    >
                        {{ link.label }}
                    </NuxtLink>
                </nav>
            </template>
            <template #footer>
                <UButton
                    to="#"
                    label="Donate Now"
                    block
                    class="bg-brand hover:bg-brand-dark rounded-full py-3 text-base font-bold text-white"
                />
            </template>
        </USlideover>
    </header>
</template>
