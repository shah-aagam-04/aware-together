<script setup lang="ts">
    import type { EventDetail } from '~/utils/events'

    defineProps<{
        event: EventDetail
    }>()
</script>

<template>
    <section class="relative overflow-hidden px-4 py-16 sm:px-8 lg:px-20">
        <img
            src="/images/events/detail/decor.png"
            alt=""
            aria-hidden="true"
            class="pointer-events-none absolute top-[28%] left-1/2 w-1/2 -translate-x-0 opacity-80"
        />

        <div class="relative mx-auto flex w-full max-w-[1120px] flex-col gap-16">
            <!-- Hero -->
            <div class="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
                <div class="flex flex-col justify-center lg:col-span-7">
                    <div
                        class="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-semibold tracking-wide text-[#474551] uppercase"
                    >
                        <span>{{ event.metaDate }}</span>
                        <span class="size-1 rounded-full bg-[#61578b]" />
                        <span>{{ event.metaTime }}</span>
                        <span class="size-1 rounded-full bg-[#61578b]" />
                        <span class="inline-flex items-center gap-1">
                            <UIcon name="i-lucide-map-pin" class="size-3.5 shrink-0" />
                            {{ event.metaLocation }}
                        </span>
                    </div>

                    <h1 class="text-brand mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl">
                        {{ event.title }}
                    </h1>

                    <p class="mt-6 max-w-2xl text-lg text-[#474551]">
                        {{ event.heroSummary }}
                    </p>

                    <div class="mt-6 flex flex-wrap items-center gap-6">
                        <UButton
                            to="#register"
                            label="Register Now"
                            trailing-icon="i-lucide-arrow-right"
                            class="rounded-full bg-[#342781] px-8 py-4 text-sm font-semibold tracking-wide text-white shadow-sm hover:bg-[#2a1f6a]"
                        />
                        <div class="flex items-center gap-3">
                            <span
                                class="pr-2 text-xs font-bold tracking-wide text-[#787583] uppercase"
                            >
                                Share
                            </span>
                            <button
                                type="button"
                                aria-label="Share"
                                class="flex size-10 items-center justify-center rounded-full border border-[#c9c4d3] text-[#474551] transition-colors hover:bg-white"
                            >
                                <UIcon name="i-lucide-share-2" class="size-4" />
                            </button>
                            <button
                                type="button"
                                aria-label="Email"
                                class="flex size-10 items-center justify-center rounded-full border border-[#c9c4d3] text-[#474551] transition-colors hover:bg-white"
                            >
                                <UIcon name="i-lucide-mail" class="size-4" />
                            </button>
                        </div>
                    </div>
                </div>

                <div
                    class="relative overflow-hidden rounded-[32px] bg-[#f1ebff] shadow-lg lg:col-span-5"
                >
                    <img
                        :src="event.heroImage"
                        :alt="event.title"
                        class="aspect-[4/5] w-full object-cover lg:aspect-auto lg:h-[537px]"
                    />
                    <div
                        v-if="event.freeEntry"
                        class="absolute bottom-6 left-6 flex items-center gap-2 rounded-xl border border-white/20 bg-[#fdf8ff]/90 px-4 py-2 shadow-sm backdrop-blur-sm"
                    >
                        <UIcon name="i-lucide-graduation-cap" class="size-[15px] text-[#365343]" />
                        <span class="text-xs font-bold text-[#365343]">Free Entry</span>
                    </div>
                </div>
            </div>

            <div class="h-px w-full border-t border-[#c9c4d3]/30" />

            <!-- Details + sidebar -->
            <div class="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
                <div class="flex flex-col gap-10 lg:col-span-8">
                    <section class="flex flex-col gap-4">
                        <h2 class="text-2xl font-semibold text-[#1c1830]">
                            {{ event.aboutTitle }}
                        </h2>
                        <p
                            v-for="(paragraph, index) in event.aboutParagraphs"
                            :key="index"
                            class="text-base text-[#474551]"
                        >
                            {{ paragraph }}
                        </p>
                    </section>

                    <section
                        class="flex flex-col gap-6 rounded-2xl border border-[#c9c4d3]/20 bg-white p-8 shadow-sm"
                    >
                        <h3 class="text-brand text-2xl font-semibold">Key Takeaways</h3>
                        <ul class="flex flex-col gap-4">
                            <li
                                v-for="takeaway in event.takeaways"
                                :key="takeaway.title"
                                class="flex gap-3"
                            >
                                <UIcon
                                    name="i-lucide-heart"
                                    class="text-brand mt-0.5 size-5 shrink-0"
                                />
                                <div>
                                    <p class="text-sm font-semibold tracking-wide text-[#1c1830]">
                                        {{ takeaway.title }}
                                    </p>
                                    <p class="text-base text-[#474551]">
                                        {{ takeaway.description }}
                                    </p>
                                </div>
                            </li>
                        </ul>
                    </section>

                    <section class="flex flex-col gap-4">
                        <h2 class="text-2xl font-semibold text-[#1c1830]">Who Should Attend</h2>
                        <p class="text-base text-[#474551]">{{ event.whoShouldAttend }}</p>
                    </section>
                </div>

                <aside class="flex flex-col gap-6 lg:col-span-4">
                    <div
                        class="rounded-2xl border-t-4 border-[#aeceb9] bg-[#f7f1ff] px-6 pt-7 pb-6 shadow-sm"
                    >
                        <h3 class="text-sm font-bold tracking-wide text-[#1c1830] uppercase">
                            Event Details
                        </h3>
                        <ul class="mt-4 flex flex-col gap-4">
                            <li class="flex gap-3">
                                <UIcon
                                    name="i-lucide-calendar"
                                    class="text-brand mt-0.5 size-5 shrink-0"
                                />
                                <div>
                                    <p class="text-xs font-bold text-[#787583]">Date</p>
                                    <p class="text-base text-[#1c1830]">{{ event.detailDate }}</p>
                                </div>
                            </li>
                            <li class="flex gap-3">
                                <UIcon
                                    name="i-lucide-clock"
                                    class="text-brand mt-0.5 size-5 shrink-0"
                                />
                                <div>
                                    <p class="text-xs font-bold text-[#787583]">Time</p>
                                    <p class="text-base text-[#1c1830]">{{ event.detailTime }}</p>
                                </div>
                            </li>
                            <li class="flex gap-3">
                                <UIcon
                                    name="i-lucide-map-pin"
                                    class="text-brand mt-0.5 size-5 shrink-0"
                                />
                                <div>
                                    <p class="text-xs font-bold text-[#787583]">Location</p>
                                    <p
                                        v-for="line in event.detailLocation"
                                        :key="line"
                                        class="text-base text-[#1c1830]"
                                    >
                                        {{ line }}
                                    </p>
                                </div>
                            </li>
                        </ul>
                    </div>

                    <div
                        id="register"
                        class="flex flex-col items-center gap-2 rounded-2xl bg-[#e4dfff] p-6 text-center shadow-sm"
                    >
                        <UIcon name="i-lucide-user-round-check" class="size-7 text-[#342781]" />
                        <h3 class="text-2xl font-semibold text-[#170065]">Reserve Your Seat</h3>
                        <p class="pb-4 text-base text-[#443992]">
                            Space is limited. Secure your spot today.
                        </p>
                        <UButton
                            to="#"
                            :label="event.registerLabel"
                            class="w-full justify-center rounded-full bg-[#342781] py-3 text-sm font-semibold tracking-wide text-white hover:bg-[#2a1f6a]"
                        />
                        <p class="pt-2 text-xs font-bold text-[#443992] opacity-80">
                            {{ event.registrationCloses }}
                        </p>
                    </div>
                </aside>
            </div>
        </div>
    </section>
</template>
