<script setup lang="ts">
    const activeCategory = ref<BlogCategory>('Articles')

    const featured = computed(
        () =>
            blogPosts.find((post) => post.featured && post.category === activeCategory.value) ??
            blogPosts.find((post) => post.featured) ??
            blogPosts[0]
    )

    const sidebarPosts = computed(() =>
        blogPosts.filter((post) => !post.featured && post.slug !== featured.value?.slug).slice(0, 3)
    )
</script>

<template>
    <section class="relative overflow-hidden bg-[#fdf8ff] py-16">
        <img
            src="/images/blogs/shape-left.png"
            alt=""
            aria-hidden="true"
            class="pointer-events-none absolute -bottom-30 -left-30 size-150 opacity-10"
        />
        <img
            src="/images/blogs/shape-right.png"
            alt=""
            aria-hidden="true"
            class="pointer-events-none absolute -top-60 -right-60 size-200 opacity-10"
        />

        <UContainer class="relative flex flex-col gap-12">
            <!-- Filters -->
            <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div class="flex flex-wrap gap-4">
                    <button
                        v-for="category in blogCategories"
                        :key="category"
                        type="button"
                        class="rounded-full px-6 py-2 text-sm font-semibold tracking-wide transition-colors"
                        :class="
                            activeCategory === category
                                ? 'bg-brand text-white'
                                : 'hover:border-brand hover:text-brand border border-[#c9c4d3] text-[#474551]'
                        "
                        @click="activeCategory = category"
                    >
                        {{ category }}
                    </button>
                </div>

                <NuxtLink
                    to="#"
                    class="hover:border-brand hover:text-brand inline-flex items-center gap-2 self-start rounded-full border border-[#c9c4d3] px-4.25 py-2.25 text-sm font-semibold tracking-wide text-[#474551] transition-colors sm:self-auto"
                >
                    All News
                    <UIcon name="i-lucide-arrow-right" class="size-3" />
                </NuxtLink>
            </div>

            <!-- Content -->
            <div class="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-6">
                <!-- Featured -->
                <article v-if="featured" class="flex flex-col gap-6 lg:col-span-8">
                    <div class="overflow-hidden rounded-xl shadow-sm">
                        <img
                            :src="featured.image"
                            :alt="featured.title"
                            class="h-60 w-full object-cover sm:h-80 lg:h-100"
                        />
                    </div>

                    <div class="flex flex-col gap-4">
                        <h1
                            class="text-2xl font-bold tracking-tight text-[#1c1830] sm:text-[32px] sm:leading-10"
                        >
                            {{ featured.title }}
                        </h1>
                        <p
                            v-if="featured.excerpt"
                            class="max-w-3xl text-base leading-7 text-[#474551] sm:text-lg"
                        >
                            {{ featured.excerpt }}
                        </p>
                        <div class="pt-4">
                            <UButton
                                to="#"
                                label="Learn More"
                                class="rounded-full bg-[#1c1830] px-8 py-3 text-sm font-semibold text-[#fdf8ff] hover:bg-[#2a2440]"
                            />
                        </div>
                    </div>
                </article>

                <!-- Sidebar -->
                <aside class="flex flex-col gap-8 lg:col-span-4">
                    <NuxtLink
                        v-for="post in sidebarPosts"
                        :key="post.slug"
                        to="#"
                        class="group flex gap-4"
                    >
                        <div class="size-30 shrink-0 overflow-hidden rounded-lg shadow-sm">
                            <img
                                :src="post.image"
                                :alt="post.title"
                                class="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                        </div>
                        <div class="flex min-w-0 flex-1 flex-col justify-between py-1">
                            <h2
                                class="group-hover:text-brand line-clamp-3 text-xl font-semibold tracking-wide text-[#1c1830] transition-colors sm:text-2xl sm:leading-8"
                            >
                                {{ post.title }}
                            </h2>
                            <div
                                class="flex items-center justify-between pt-2 text-xs font-bold text-[#787583]"
                            >
                                <span>{{ post.readTime }}</span>
                                <span>{{ post.date }}</span>
                            </div>
                        </div>
                    </NuxtLink>
                </aside>
            </div>
        </UContainer>
    </section>
</template>
