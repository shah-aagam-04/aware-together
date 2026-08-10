<script setup lang="ts">
    const upcomingEvents = events
</script>

<template>
    <section class="bg-lilac relative overflow-hidden py-16">
        <!-- Decorative shapes -->
        <img
            src="/images/events/decor-1.png"
            alt=""
            aria-hidden="true"
            class="pointer-events-none absolute -top-24 -left-20 size-64 -rotate-12 opacity-10"
        />
        <img
            src="/images/events/decor-2.png"
            alt=""
            aria-hidden="true"
            class="pointer-events-none absolute -right-32 -bottom-8 size-80 rotate-45 opacity-10"
        />
        <img
            src="/images/events/decor-3.png"
            alt=""
            aria-hidden="true"
            class="pointer-events-none absolute top-[410px] left-80 size-40 opacity-10"
        />
        <div
            class="bg-brand pointer-events-none absolute top-20 right-20 size-64 rounded-full opacity-30 mix-blend-multiply blur-[32px]"
        />
        <div
            class="pointer-events-none absolute bottom-10 left-10 size-48 rounded-full bg-[#365343] opacity-30 mix-blend-multiply blur-[20px]"
        />

        <UContainer class="relative flex flex-col gap-10">
            <div class="flex flex-col items-center text-center">
                <p class="pb-2 text-xs font-bold tracking-[1.2px] text-[#342781] uppercase">
                    Join Our Journey
                </p>
                <div class="relative">
                    <h1 class="text-brand text-4xl font-extrabold tracking-tight sm:text-5xl">
                        Upcoming Events
                    </h1>
                    <div
                        class="absolute -bottom-2 left-1/2 h-1 w-12 -translate-x-1/2 rounded-full bg-[#c9ead4]"
                    />
                </div>
            </div>

            <div class="grid grid-cols-1 gap-8 lg:grid-cols-3">
                <article
                    v-for="event in upcomingEvents"
                    :key="event.slug"
                    class="flex flex-col rounded-3xl border-t-4 bg-[#fdf8ff] p-6 shadow-sm"
                    :class="event.accentClass"
                >
                    <div class="relative mb-6 h-48 overflow-hidden rounded-2xl">
                        <img :src="event.image" :alt="event.title" class="size-full object-cover" />
                        <span
                            class="absolute top-4 right-4 rounded-full px-3 py-1 text-xs font-bold"
                            :class="event.badgeClass"
                        >
                            {{ event.badge }}
                        </span>
                    </div>

                    <div class="mb-6 flex flex-1 flex-col gap-2">
                        <h2 class="text-2xl font-semibold text-[#1c1830]">{{ event.title }}</h2>
                        <p class="text-base text-[#474551]">{{ event.description }}</p>
                        <ul class="mt-2 flex flex-col gap-2">
                            <li
                                class="flex items-center gap-2 text-sm font-semibold tracking-wide text-[#474551]"
                            >
                                <UIcon name="i-lucide-calendar" class="size-[17px] shrink-0" />
                                {{ event.date }}
                            </li>
                            <li
                                class="flex items-center gap-2 text-sm font-semibold tracking-wide text-[#474551]"
                            >
                                <UIcon name="i-lucide-clock" class="size-[17px] shrink-0" />
                                {{ event.time }}
                            </li>
                            <li
                                class="flex items-center gap-2 text-sm font-semibold tracking-wide text-[#474551]"
                            >
                                <UIcon name="i-lucide-map-pin" class="size-[17px] shrink-0" />
                                {{ event.location }}
                            </li>
                        </ul>
                    </div>

                    <UButton
                        :to="eventPath(event.slug)"
                        label="RSVP"
                        trailing-icon="i-lucide-arrow-right"
                        class="bg-brand hover:bg-brand-dark w-full justify-center rounded-full py-3 text-sm font-semibold tracking-wide text-white"
                    />
                </article>
            </div>
        </UContainer>
    </section>
</template>
