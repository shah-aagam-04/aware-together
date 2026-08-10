<script setup lang="ts">
    const carousel = useTemplateRef('carousel')
    const canScrollPrev = ref(false)
    const canScrollNext = ref(false)

    function updateScrollState() {
        const api = carousel.value?.emblaApi
        canScrollPrev.value = api?.canScrollPrev() ?? false
        canScrollNext.value = api?.canScrollNext() ?? false
    }

    function scrollPrev() {
        carousel.value?.emblaApi?.scrollPrev()
    }

    function scrollNext() {
        carousel.value?.emblaApi?.scrollNext()
    }

    onMounted(() => {
        nextTick(updateScrollState)
    })
</script>

<template>
    <section class="relative overflow-hidden bg-[#f7f1ff]/50 py-20">
        <img
            src="/images/landing/shape-gold.png"
            alt=""
            aria-hidden="true"
            class="pointer-events-none absolute -top-20 right-0 w-150 opacity-60"
        />

        <UContainer class="relative flex flex-col gap-12">
            <div class="flex items-end justify-between gap-4">
                <div class="flex flex-col gap-4">
                    <h2 class="text-3xl font-bold tracking-tight text-gray-900">Past Events</h2>
                    <p class="text-lg text-gray-600">
                        Relive our recent community workshops and truth-seeking missions.
                    </p>
                </div>
                <div class="flex shrink-0 gap-4">
                    <button
                        type="button"
                        aria-label="Previous"
                        :disabled="!canScrollPrev"
                        class="border-brand text-brand hover:bg-brand flex size-12 items-center justify-center rounded-full border-2 transition-colors hover:text-white disabled:pointer-events-none disabled:opacity-40"
                        @click="scrollPrev"
                    >
                        <UIcon name="i-lucide-chevron-left" class="size-6" />
                    </button>
                    <button
                        type="button"
                        aria-label="Next"
                        :disabled="!canScrollNext"
                        class="bg-brand hover:bg-brand-dark flex size-12 items-center justify-center rounded-full text-white transition-colors disabled:pointer-events-none disabled:opacity-40"
                        @click="scrollNext"
                    >
                        <UIcon name="i-lucide-chevron-right" class="size-6" />
                    </button>
                </div>
            </div>

            <ClientOnly>
                <UCarousel
                    ref="carousel"
                    v-slot="{ item }"
                    loop
                    :autoplay="{ delay: 4000, stopOnInteraction: false, stopOnMouseEnter: true }"
                    :items="instagramPosts"
                    :ui="{
                        item: 'basis-full ps-6 sm:basis-1/2 lg:basis-1/3',
                        container: '-ms-6 items-stretch',
                    }"
                    @select="updateScrollState"
                >
                    <LandingInstagramEmbed :url="String(item)" />
                </UCarousel>

                <template #fallback>
                    <div class="flex gap-6">
                        <div
                            v-for="n in 3"
                            :key="n"
                            class="aspect-4/5 flex-1 animate-pulse rounded-xl border border-gray-100 bg-white shadow-lg"
                        />
                    </div>
                </template>
            </ClientOnly>
        </UContainer>
    </section>
</template>
