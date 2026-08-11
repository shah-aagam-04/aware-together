<script setup lang="ts">
    import type { EventDetail } from '~/utils/events'

    defineProps<{
        event: EventDetail
    }>()
</script>

<template>
    <section class="pb-16">
        <UContainer class="flex flex-col gap-10">
            <div class="flex flex-col items-center gap-4 text-center">
                <span
                    class="inline-flex items-center gap-2 rounded-full bg-mint px-4 py-1 text-xs font-bold tracking-wide text-mint-dark uppercase"
                >
                    <UIcon name="i-lucide-users" class="size-4" />
                    Featured Panel
                </span>
                <h2 class="text-brand text-3xl tracking-tight">Meet Your Speakers</h2>
            </div>

            <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                <article
                    v-for="speaker in event.speakers"
                    :key="speaker.name"
                    class="shadow-soft-md overflow-hidden rounded-lg border border-border/20 bg-surface"
                >
                    <div class="aspect-square w-full overflow-hidden">
                        <img
                            :src="speaker.image"
                            :alt="speaker.name"
                            class="size-full object-cover"
                        />
                    </div>
                    <div class="flex flex-col p-6">
                        <h3 class="text-2xl text-ink">{{ speaker.name }}</h3>
                        <p class="mt-1 text-sm font-medium tracking-wide text-muted">
                            {{ speaker.role }}
                        </p>
                        <p class="mt-3 text-base leading-relaxed text-body">
                            {{ speaker.bio }}
                        </p>
                        <NuxtLink
                            to="#"
                            class="mt-4 inline-flex items-center gap-1 text-sm font-medium tracking-wide text-brand hover:underline"
                        >
                            View Profile
                            <UIcon name="i-lucide-arrow-right" class="size-3" />
                        </NuxtLink>
                    </div>
                </article>
            </div>
        </UContainer>
    </section>
</template>
