<script setup lang="ts">
    useHead({
        title: 'Events — Aware Together',
        meta: [
            {
                name: 'description',
                content:
                    'Explore upcoming Aware Together workshops, seminars, and meetups, and revisit our past community events.',
            },
        ],
    })
</script>

<template>
    <EventsUpcomingEvents />
    <EventsPastEvents />
</template>
