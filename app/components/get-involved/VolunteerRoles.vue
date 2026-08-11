<script setup lang="ts">
    const roles = [
        {
            title: 'Content Researcher',
            description:
                'Investigate medical claims, gather peer-reviewed data, and help create accurate, easy-to-understand resources for the community.',
            tag: 'Research',
            icon: 'i-lucide-search',
            accentClass: 'border-t-mint',
            tagClass: 'bg-mint text-mint-dark',
        },
        {
            title: 'Community Outreach',
            description:
                'Engage with local communities, organize workshops, and distribute informational materials to ensure everyone has access to vital health info.',
            tag: 'Engagement',
            icon: 'i-lucide-users',
            accentClass: 'border-t-border',
            tagClass: 'bg-surface-alt text-muted',
        },
        {
            title: 'Social Media Advocate',
            description:
                'Amplify our message online, manage social media campaigns, and foster a supportive digital community dedicated to health literacy.',
            tag: 'Digital',
            icon: 'i-lucide-megaphone',
            accentClass: 'border-t-mint',
            tagClass: 'bg-mint text-mint-dark',
        },
    ]
</script>

<template>
    <section class="bg-background pb-16">
        <UContainer class="flex flex-col gap-16">
            <div class="flex flex-col items-center gap-2 text-center">
                <h2 class="text-3xl tracking-tight text-brand sm:text-4xl">
                    Find Your Role
                </h2>
                <p class="text-base text-body">
                    Discover how you can contribute your unique skills to our cause.
                </p>
            </div>

            <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                <article
                    v-for="role in roles"
                    :key="role.title"
                    class="shadow-soft-md flex flex-col gap-2 rounded-md border-t-4 bg-white px-6 pt-7 pb-6"
                    :class="role.accentClass"
                >
                    <div class="flex size-12 items-center justify-center rounded-full bg-surface-alt">
                        <UIcon :name="role.icon" class="size-[18px] text-brand" />
                    </div>

                    <h3 class="pt-2 text-2xl text-ink">{{ role.title }}</h3>

                    <p class="pb-5 text-base text-body">{{ role.description }}</p>

                    <span
                        class="w-fit rounded-full px-2 py-1 text-xs font-bold"
                        :class="role.tagClass"
                    >
                        {{ role.tag }}
                    </span>
                </article>
            </div>
        </UContainer>
    </section>
</template>
