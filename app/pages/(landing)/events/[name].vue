<script setup lang="ts">
    const route = useRoute()
    const event = getEventBySlug(String(route.params.name))

    if (!event) {
        throw createError({
            statusCode: 404,
            statusMessage: 'Event not found',
        })
    }

    useHead({
        title: `${event.title} — Aware Together`,
        meta: [
            {
                name: 'description',
                content: event.heroSummary,
            },
        ],
    })
</script>

<template>
    <div class="bg-background">
        <EventsEventDetail :event="event" />
        <EventsEventAdditionalDetails :event="event" />
        <EventsEventSpeakers :event="event" />
    </div>
</template>
