<script setup lang="ts">
    useHead({
        title: 'Contact — Aware Together',
        meta: [
            {
                name: 'description',
                content:
                    "Get in touch with Aware Together. Whether you want to support our mission, ask about programs, or say hello — we'd love to hear from you.",
            },
        ],
    })
</script>

<template>
    <div class="bg-[#fdf8ff] px-4 py-16 sm:px-8 lg:px-20">
        <div class="mx-auto flex w-full max-w-[1120px] flex-col gap-16">
            <ContactHero />
            <ContactForm />
        </div>
    </div>
</template>
