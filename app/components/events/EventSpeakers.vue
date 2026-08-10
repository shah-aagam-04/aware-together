<script setup lang="ts">
    import type { EventDetail } from '~/utils/events'

    defineProps<{
        event: EventDetail
    }>()
</script>

<template>
    <section class="px-4 pb-16 sm:px-8 lg:px-20">
        <div class="mx-auto flex w-full max-w-[1120px] flex-col gap-10">
            <div class="flex flex-col items-center gap-4 text-center">
                <span
                    class="inline-flex items-center gap-2 rounded-full bg-[#c9ead4] px-4 py-1 text-xs font-bold tracking-wide text-[#304d3d] uppercase"
                >
                    <UIcon name="i-lucide-users" class="size-4" />
                    Featured Panel
                </span>
                <h2 class="text-brand text-3xl font-bold tracking-tight">Meet Your Speakers</h2>
            </div>

            <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                <article
                    v-for="speaker in event.speakers"
                    :key="speaker.name"
                    class="overflow-hidden rounded-[32px] border border-[#c9c4d3]/20 bg-[#f7f1ff] shadow-sm"
                >
                    <div class="aspect-square w-full overflow-hidden">
                        <img
                            :src="speaker.image"
                            :alt="speaker.name"
                            class="size-full object-cover"
                        />
                    </div>
                    <div class="flex flex-col p-6">
                        <h3 class="text-2xl font-semibold text-[#1c1830]">{{ speaker.name }}</h3>
                        <p class="mt-1 text-sm font-semibold tracking-wide text-[#61578b]">
                            {{ speaker.role }}
                        </p>
                        <p class="mt-3 text-base leading-relaxed text-[#474551]">
                            {{ speaker.bio }}
                        </p>
                        <NuxtLink
                            to="#"
                            class="mt-4 inline-flex items-center gap-1 text-sm font-semibold tracking-wide text-[#342781] hover:underline"
                        >
                            View Profile
                            <UIcon name="i-lucide-arrow-right" class="size-3" />
                        </NuxtLink>
                    </div>
                </article>
            </div>
        </div>
    </section>
</template>
