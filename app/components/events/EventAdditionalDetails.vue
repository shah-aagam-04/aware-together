<script setup lang="ts">
    import type { EventDetail } from '~/utils/events'

    defineProps<{
        event: EventDetail
    }>()
</script>

<template>
    <section class="px-4 pb-16 sm:px-8 lg:px-20">
        <div
            class="mx-auto flex w-full max-w-[994px] flex-col gap-4 rounded-2xl border border-[#c9c4d3]/20 bg-white p-8 shadow-sm"
        >
            <h2 class="text-brand text-2xl font-semibold">Additional Details</h2>
            <p class="text-base text-[#474551]">{{ event.additionalDetails }}</p>
        </div>
    </section>
</template>
