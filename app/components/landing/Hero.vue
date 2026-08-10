<template>
    <section class="relative flex min-h-[600px] items-center overflow-hidden">
        <div class="absolute inset-0">
            <img
                src="/images/landing/hero.png"
                alt=""
                aria-hidden="true"
                class="size-full object-cover"
            />
            <div class="absolute inset-0 bg-gradient-to-r from-black/70 to-black/30" />
        </div>

        <UContainer class="relative w-full">
            <div class="flex max-w-[672px] flex-col gap-6">
                <h1
                    class="text-4xl leading-tight font-extrabold tracking-tight text-white sm:text-5xl"
                >
                    Empowering<br />Communities...
                </h1>
                <p class="text-lg text-gray-200">
                    Your contribution empowers our student team to fight medical misinformation and
                    provide accurate health resources.
                </p>
                <div class="flex flex-wrap gap-4 pt-2">
                    <UButton
                        to="#"
                        label="Aware Together"
                        class="bg-gold hover:bg-gold-dark text-brand rounded-full px-8 py-3 text-base font-bold"
                    />
                    <UButton
                        to="#"
                        trailing-icon="i-lucide-arrow-right"
                        label="Donate Now"
                        variant="outline"
                        class="rounded-full border-2 border-white px-8 py-3 text-base font-bold text-white ring-0 hover:bg-white/10"
                    />
                </div>
            </div>
        </UContainer>
    </section>
</template>
