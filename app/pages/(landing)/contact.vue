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
    <div class="bg-background py-16">
        <UContainer class="flex flex-col gap-16">
            <ContactHero />
            <ContactForm />
        </UContainer>
    </div>
</template>
