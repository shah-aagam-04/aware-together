<script setup lang="ts">
const metrics = [
    { icon: 'i-lucide-users', value: 'Education', label: 'Community Workshops' },
    { icon: 'i-lucide-heart-handshake', value: 'Outreach', label: 'Health Literacy Events' },
    { icon: 'i-lucide-file-check', value: 'Research', label: 'Fact-Checked Resources' },
]
</script>

<template>
    <section class="relative z-10 -mt-20">
        <UContainer>
            <div
                class="bg-gold shadow-soft-lg mx-auto flex w-full flex-col items-center gap-12 rounded-xl p-8 sm:p-16"
            >
                <div class="flex flex-col items-center gap-4 text-center">
                    <h2 class="text-3xl tracking-tight text-ink">
                        Join the Movement for Truth
                    </h2>
                </div>

                <div class="grid w-full grid-cols-1 gap-8 sm:grid-cols-3">
                    <div
                        v-for="metric in metrics"
                        :key="metric.label"
                        class="flex flex-col items-center text-center"
                    >
                        <div
                            class="bg-brand/10 mb-4 flex size-16 items-center justify-center rounded-full"
                        >
                            <UIcon :name="metric.icon" class="text-brand size-8" />
                        </div>
                        <span class="text-brand text-3xl font-bold">{{ metric.value }}</span>
                        <span class="mt-1 text-sm font-bold tracking-wide text-ink uppercase">
                            {{ metric.label }}
                        </span>
                    </div>
                </div>

                <!-- Donation buttons -->
                <div class="flex w-full flex-col items-center gap-4 sm:flex-row sm:justify-center">
                    <a
                        href="https://venmo.com/u/awaretogether"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="bg-brand hover:bg-brand-dark inline-flex w-full items-center justify-center gap-2.5 rounded-full px-8 py-4 text-base font-bold text-white transition-all hover:shadow-soft-lg sm:w-auto motion-safe:hover:-translate-y-0.5"
                    >
                        <UIcon name="i-lucide-heart" class="size-5" />
                        Donate via Venmo
                    </a>
                    <a
                        href="http://my.cheddarup.com/c/donation-53642"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="bg-brand hover:bg-brand-dark inline-flex w-full items-center justify-center gap-2.5 rounded-full px-8 py-4 text-base font-bold text-white transition-all hover:shadow-soft-lg sm:w-auto motion-safe:hover:-translate-y-0.5"
                    >
                        <UIcon name="i-lucide-heart-handshake" class="size-5" />
                        Donate via Cheddar Up
                    </a>
                </div>
                <p class="text-muted text-sm">
                    You'll be redirected to complete your donation securely.
                </p>
            </div>
        </UContainer>
    </section>
</template>
