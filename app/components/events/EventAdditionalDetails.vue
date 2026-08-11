<script setup lang="ts">
    import type { EventDetail } from '~/utils/events'

    defineProps<{
        event: EventDetail
    }>()
</script>

<template>
    <section class="pb-16">
        <UContainer>
            <div
                class="shadow-soft-md flex w-full flex-col gap-4 rounded-md border border-border/20 bg-white p-8"
            >
                <h2 class="text-brand text-2xl">Additional Details</h2>
                <p class="text-base text-body">{{ event.additionalDetails }}</p>
            </div>
        </UContainer>
    </section>
</template>
