<script setup lang="ts">
    const events = [
        {
            image: '/images/events/past-1.jpg',
            title: 'Volunteer Orientation',
            description: 'Join our first session to learn about community outreach.',
            date: 'June 2nd, 2024',
            buttonVariant: 'outline' as const,
        },
        {
            image: '/images/events/past-2.jpg',
            title: 'Health Policy Town Hall',
            description: 'Discussing local impacts of recent health policy changes.',
            date: 'May 15th, 2024',
            buttonVariant: 'solid' as const,
        },
        {
            image: '/images/events/past-3.jpg',
            title: 'Spring Charity Run',
            description: 'Annual 5k to raise awareness for accessible healthcare.',
            date: 'April 10th, 2024',
            buttonVariant: 'outline' as const,
        },
    ]
</script>

<template>
    <section class="relative overflow-hidden bg-[#fdf8ff] py-16">
        <img
            src="/images/events/past-bg.png"
            alt=""
            aria-hidden="true"
            class="pointer-events-none absolute top-10 -left-32 size-[640px] opacity-10"
        />

        <UContainer class="relative flex flex-col gap-10">
            <div class="flex flex-col items-center text-center">
                <p class="pb-2 text-xs font-bold tracking-[1.2px] text-[#342781] uppercase">
                    Our Impact
                </p>
                <div class="relative">
                    <h2 class="text-brand text-4xl font-extrabold tracking-tight sm:text-5xl">
                        Past Events
                    </h2>
                    <div
                        class="bg-brand/20 absolute -bottom-2 left-1/2 h-1 w-12 -translate-x-1/2 rounded-full"
                    />
                </div>
            </div>

            <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                <article
                    v-for="event in events"
                    :key="event.title"
                    class="flex flex-col justify-between rounded-3xl border border-[#ddd6f7] bg-white p-6 shadow-sm"
                >
                    <div>
                        <div class="mb-4 h-40 overflow-hidden rounded-2xl">
                            <img
                                :src="event.image"
                                :alt="event.title"
                                class="size-full object-cover opacity-80 grayscale"
                            />
                        </div>
                        <div class="flex flex-col gap-2">
                            <h3 class="text-xl text-[#1c1830]">{{ event.title }}</h3>
                            <p class="text-sm text-[#474551]">{{ event.description }}</p>
                            <p
                                class="flex items-center gap-2 pt-2 text-xs font-bold text-[#474551]"
                            >
                                <UIcon name="i-lucide-calendar" class="size-3 shrink-0" />
                                {{ event.date }}
                            </p>
                        </div>
                    </div>

                    <UButton
                        v-if="event.buttonVariant === 'solid'"
                        to="#"
                        label="Learn More"
                        class="bg-mint mt-6 w-full justify-center rounded-full py-2 text-sm font-bold tracking-wide text-[#1f3c2d] hover:bg-[#b5d9c2]"
                    />
                    <UButton
                        v-else
                        to="#"
                        label="Learn More"
                        variant="outline"
                        class="border-brand text-brand hover:bg-brand mt-6 w-full justify-center rounded-full border-2 py-2.5 text-sm font-semibold tracking-wide hover:text-white"
                    />
                </article>
            </div>
        </UContainer>
    </section>
</template>
