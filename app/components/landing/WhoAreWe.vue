<template>
    <section class="relative overflow-hidden pt-24">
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

        <div class="relative grid grid-cols-1 lg:grid-cols-2">
            <!-- Left: text -->
            <div class="bg-lilac/80 flex flex-col justify-center p-10 backdrop-blur-sm lg:p-20">
                <h2 class="mb-6 text-3xl font-bold tracking-tight text-gray-900">Who Are We?</h2>
                <p class="max-w-[480px] text-lg leading-relaxed text-gray-900">
                    Aware Together is our amazing student team dedicated to fighting medical
                    misinformation and providing accurate health resources. Our contribution
                    connects directly with communities, creating a shield of medical truth through
                    workshops, unraveling complexities, and promoting preparedness.
                </p>
            </div>

            <!-- Right: social -->
            <div
                class="flex flex-col items-center justify-center bg-white/80 p-10 backdrop-blur-sm lg:p-20"
            >
                <h3 class="mb-8 text-2xl font-semibold text-gray-900">Join Our Community</h3>

                <!-- Instagram post -->
                <div
                    class="w-full max-w-[384px] overflow-hidden rounded-xl border border-gray-100 bg-white shadow-lg"
                >
                    <div class="flex items-center justify-between p-3">
                        <div class="flex items-center gap-3">
                            <div
                                class="bg-brand flex size-8 items-center justify-center rounded-full"
                            >
                                <img
                                    src="/images/landing/logo.jpg"
                                    alt=""
                                    class="size-6 rounded-full object-cover"
                                />
                            </div>
                            <div class="leading-tight">
                                <p class="text-sm font-bold text-gray-900">Aware Together</p>
                                <p class="text-xs text-gray-500">Global</p>
                            </div>
                        </div>
                        <UIcon name="i-lucide-more-horizontal" class="size-5 text-gray-600" />
                    </div>

                    <div class="aspect-square w-full">
                        <img
                            src="/images/landing/student-team.png"
                            alt="Student team working together"
                            class="size-full object-cover"
                        />
                    </div>

                    <div class="flex flex-col gap-1 p-3">
                        <div class="flex items-center justify-between">
                            <div class="flex items-center gap-4">
                                <UIcon name="i-lucide-heart" class="size-6 text-gray-800" />
                                <UIcon
                                    name="i-lucide-message-circle"
                                    class="size-6 text-gray-800"
                                />
                                <UIcon name="i-lucide-send" class="size-6 text-gray-800" />
                            </div>
                            <UIcon name="i-lucide-bookmark" class="size-6 text-gray-800" />
                        </div>
                        <p class="pt-1 text-sm font-bold text-gray-900">
                            Liked by health_advocate and 1,240 others
                        </p>
                        <p class="text-sm text-gray-700">
                            <span class="font-bold text-gray-900">Aware Together</span>
                            Our student team is out in the community today, debunking myths and
                            sharing the truth about medical wellness. Join the movement! 🛡️✨
                        </p>
                        <p class="pt-1 text-[10px] tracking-tight text-gray-400 uppercase">
                            2 hours ago
                        </p>
                    </div>
                </div>

                <UButton
                    to="#"
                    label="Follow us on Instagram"
                    leading-icon="i-lucide-instagram"
                    class="mt-8 rounded-full px-8 py-3 text-base font-bold text-white hover:opacity-90"
                    :style="{
                        backgroundImage:
                            'linear-gradient(10deg, #facc15 0%, #ef4444 50%, #a855f7 100%)',
                    }"
                />
            </div>
        </div>
    </section>
</template>
