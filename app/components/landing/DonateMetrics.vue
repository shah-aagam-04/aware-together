<script setup lang="ts">
    const causes = [
        'Community Education',
        'Fact-Checking Research',
        'Workshops & Events',
        'General Fund',
    ]
    const selectedCause = ref(causes[0])
    const amount = ref('50')

    const metrics = [
        { icon: 'i-lucide-users', value: '10k+', label: 'People Reached' },
        { icon: 'i-lucide-heart-handshake', value: '50+', label: 'Community Events' },
        { icon: 'i-lucide-file-check', value: '100+', label: 'Fact-Checked Articles' },
    ]
</script>

<template>
    <section class="relative z-10 -mt-20 px-4">
        <div
            class="bg-gold mx-auto flex w-full max-w-[1088px] flex-col items-center gap-12 rounded-[40px] p-8 shadow-2xl sm:p-16"
        >
            <div class="flex flex-col items-center gap-4 text-center">
                <h2 class="text-3xl font-bold tracking-tight text-gray-900">
                    Join the Movement for Truth
                </h2>
                <p class="max-w-[768px] text-lg text-gray-900">
                    Your contribution empowers our student team to fight medical misinformation and
                    provide accurate health resources.
                </p>
            </div>

            <div class="grid w-full max-w-[960px] grid-cols-1 gap-8 sm:grid-cols-3">
                <div
                    v-for="metric in metrics"
                    :key="metric.label"
                    class="flex flex-col items-center text-center"
                >
                    <div
                        class="bg-brand/10 mb-4 flex size-16 items-center justify-center rounded-full"
                    >
                        <UIcon :name="metric.icon" class="text-brand size-8" />
                    </div>
                    <span class="text-brand text-3xl font-bold">{{ metric.value }}</span>
                    <span class="mt-1 text-sm font-bold tracking-wide text-gray-900 uppercase">
                        {{ metric.label }}
                    </span>
                </div>
            </div>

            <form
                class="flex w-full max-w-[896px] flex-col items-end gap-4 sm:flex-row"
                @submit.prevent
            >
                <div class="flex w-full flex-col gap-2 sm:flex-1">
                    <label class="text-sm font-bold text-gray-900">Cause</label>
                    <USelectMenu
                        v-model="selectedCause"
                        :items="causes"
                        :search-input="false"
                        class="w-full"
                        size="xl"
                    />
                </div>
                <div class="flex w-full flex-col gap-2 sm:w-44">
                    <label class="text-sm font-bold text-gray-900">Amount</label>
                    <UInput v-model="amount" type="number" size="xl" class="w-full">
                        <template #leading>
                            <span class="text-sm text-gray-500">$</span>
                        </template>
                    </UInput>
                </div>
                <UButton
                    type="submit"
                    label="Donate Now"
                    trailing-icon="i-lucide-heart"
                    size="xl"
                    class="bg-brand hover:bg-brand-dark w-full justify-center rounded-full py-3 text-base font-bold text-white sm:w-[345px]"
                />
            </form>
        </div>
    </section>
</template>
