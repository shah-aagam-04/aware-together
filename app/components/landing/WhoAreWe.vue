<script setup lang="ts">
    import { instagramPosts } from '~/utils/instagram'
</script>

<template>
    <section class="relative overflow-hidden pt-24 lg:h-dvh lg:pt-0">
        <!-- Decorative blobs -->
        <img
            src="/images/landing/shape-lilac.png"
            alt=""
            aria-hidden="true"
            class="pointer-events-none absolute top-1/3 -left-40 w-[600px] opacity-70"
        />
        <img
            src="/images/landing/shape-purple.png"
            alt=""
            aria-hidden="true"
            class="pointer-events-none absolute -right-20 bottom-0 w-[400px] opacity-70"
        />

        <div class="relative grid grid-cols-1 lg:h-full lg:grid-cols-2">
            <!-- Left: text -->
            <div class="bg-lilac/80 flex flex-col justify-center p-10 backdrop-blur-sm lg:p-12">
                <h2 class="mb-6 text-3xl tracking-tight text-gray-900">Who Are We?</h2>
                <p class="max-w-lg text-lg leading-relaxed text-gray-900">
                    Aware Together is our amazing student team dedicated to fighting medical
                    misinformation and providing accurate health resources. Our contribution
                    connects directly with communities, creating a shield of medical truth through
                    workshops, unraveling complexities, and promoting preparedness.
                </p>
            </div>

            <!-- Right: social -->
            <div
                class="flex flex-col items-center justify-center bg-white/80 p-10 backdrop-blur-sm lg:p-12"
            >
                <h3 class="mb-6 text-2xl text-gray-900">Join Our Community</h3>

                <div class="w-full max-w-72">
                    <LandingInstagramEmbed :url="String(instagramPosts[0])" />
                </div>

                <UButton
                    to="https://www.instagram.com/aware.together/"
                    label="Follow us on Instagram"
                    leading-icon="i-lucide-instagram"
                    class="bg-brand hover:bg-brand-dark mt-6 rounded-full px-8 py-3 text-base font-bold text-white"
                />
            </div>
        </div>
    </section>
</template>
