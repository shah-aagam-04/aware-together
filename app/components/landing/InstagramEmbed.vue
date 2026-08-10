<script setup lang="ts">
    declare global {
        interface Window {
            instgrm?: { Embeds: { process: () => void } }
        }
    }

    defineProps<{
        url: string
    }>()

    let loader: Promise<void> | null = null

    function loadEmbedScript() {
        if (window.instgrm) return Promise.resolve()
        if (loader) return loader
        loader = new Promise<void>((resolve) => {
            const script = document.createElement('script')
            script.async = true
            script.src = 'https://www.instagram.com/embed.js'
            script.onload = () => resolve()
            document.body.appendChild(script)
        })
        return loader
    }

    onMounted(async () => {
        await loadEmbedScript()
        window.instgrm?.Embeds.process()
    })
</script>

<template>
    <blockquote
        class="instagram-media w-full min-w-0 max-w-135"
        :data-instgrm-permalink="url"
        data-instgrm-version="14"
    >
        <a
            :href="url"
            target="_blank"
            rel="noopener noreferrer"
            class="flex flex-col gap-4 rounded-xl border border-gray-100 bg-white p-6 shadow-lg transition-shadow hover:shadow-xl"
        >
            <div class="flex items-center gap-3">
                <div class="bg-brand flex size-9 items-center justify-center rounded-full">
                    <UIcon name="i-lucide-instagram" class="size-5 text-white" />
                </div>
                <span class="text-sm font-bold text-gray-900">View this post on Instagram</span>
            </div>
            <div
                class="flex aspect-square w-full items-center justify-center rounded-lg bg-[#f7f1ff]"
            >
                <UIcon name="i-lucide-instagram" class="size-12 text-gray-300" />
            </div>
            <span class="text-brand text-sm font-semibold">Open on Instagram &rarr;</span>
        </a>
    </blockquote>
</template>
